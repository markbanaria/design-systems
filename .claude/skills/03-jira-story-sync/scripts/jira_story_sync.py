#!/usr/bin/env python3
"""Sync docs/stories/NN-slug.md files with Jira (Python 3.9+, standard library only).

Modes (every write command is a dry run unless --apply is given):
  new   all stories are new: create a parent Epic, attach the BRD, create one Story per file
  link  link workspace stories to existing Jira issues and push their content
  sync  pull/push the latest changes for linked stories (optionally pull new child stories)
  doctor / statuses  check credentials and print the workflow status names

The whole story file (acceptance criteria and implementation plan) is the Jira description.
Each implementation-plan task becomes a sub-task labelled with its component (sdk / api ...).

Environment (or the nearest .env up to the repo root; .env values override shell variables):
  JIRA_TOKEN        Jira API token (ATLASSIAN_TOKEN also accepted)
  ATLASSIAN_EMAIL   account email (JIRA_EMAIL also accepted; default: git config user.email)
  ATLASSIAN_URL     https://<site>.atlassian.net (JIRA_URL also accepted; default: "site" in docs/stories/.jira-sync.json)
"""
from __future__ import annotations

import argparse
import base64
import hashlib
import json
import mimetypes
import os
import re
import subprocess
import sys
import tempfile
import urllib.error
import urllib.request
import uuid
from dataclasses import dataclass, field
from pathlib import Path

DEFAULT_CONFIG = {
    "site": "https://singtel-jira.atlassian.net",
    "project": "APPS",
    "storiesDir": "docs/stories",
    "bodyAttachment": "docs/business_requirements_document.md",
    "epicType": "Epic",
    "storyType": "Story",
    "subtaskType": "Sub-task",
    "labelRules": [
        {"label": "sdk", "match": ["SDK", "ipf-client"]},
        {"label": "api", "match": ["API", "MSTA"]},
    ],
    "alwaysLabels": ["aisdlc"],
    "storyStatusOrder": ["Open", "In Progress", "Review", "Verify", "Testing", "Ready", "Done"],
    "subtaskStatusOrder": ["To Do", "In Progress", "Done"],
    "storyStartedStatus": "In Progress",
    "storyAllCheckedStatus": "Review",
    "subtaskStartedStatus": "In Progress",
    "attachImplementationPlan": False,
    "maxDescriptionChars": 32000,
}
CONFIG_NAME = ".jira-sync.json"
STATE_NAME = ".jira-sync-state.json"
JIRA_LINE = re.compile(r"^\*\*Jira:\*\*\s*\[?([A-Z][A-Z0-9]+-\d+)\]?.*$", re.M)
KEY_RE = re.compile(r"^[A-Z][A-Z0-9]+-\d+$")


class JiraError(RuntimeError):
    pass


# --------------------------------------------------------------------------- hashing / text
def norm(md: str) -> str:
    lines = [ln.rstrip() for ln in md.replace("\r\n", "\n").split("\n")]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lines).strip())


def h(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:16]


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:60] or "story"


# --------------------------------------------------------------------------- markdown <-> ADF
def _text(text: str, marks: list) -> dict:
    node = {"type": "text", "text": text}
    if marks:
        node["marks"] = marks
    return node


_INLINE = [
    ("code", re.compile(r"`([^`]+)`")),
    ("link", re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")),
    ("strong", re.compile(r"\*\*(.+?)\*\*")),
    ("em", re.compile(r"(?<![\*\w])\*([^*\s][^*]*?)\*(?!\*)")),
]


def inline(text: str, marks=None) -> list:
    marks = marks or []
    nodes: list = []
    pos = 0
    while pos < len(text):
        best = None
        for kind, rx in _INLINE:
            m = rx.search(text, pos)
            if m and (best is None or m.start() < best[1].start()):
                best = (kind, m)
        if best is None:
            nodes.append(_text(text[pos:], marks))
            break
        kind, m = best
        if m.start() > pos:
            nodes.append(_text(text[pos:m.start()], marks))
        if kind == "code":
            # ADF allows `code` only with `link`; inside bold/italic the code mark is dropped
            if any(x["type"] in ("strong", "em") for x in marks):
                nodes.append(_text(m.group(1), marks))
            else:
                nodes.append(_text(m.group(1), marks + [{"type": "code"}]))
        elif kind == "link":
            nodes += inline(m.group(1), marks + [{"type": "link", "attrs": {"href": m.group(2)}}])
        elif kind == "strong":
            nodes += inline(m.group(1), marks + [{"type": "strong"}])
        else:
            nodes += inline(m.group(1), marks + [{"type": "em"}])
        pos = m.end()
    return [n for n in nodes if n.get("text")]


def _para_nodes(lines: list) -> list:
    out: list = []
    for i, ln in enumerate(lines):
        if i:
            out.append({"type": "hardBreak"})
        out += inline(ln.strip())
    return out


_LIST_ITEM = re.compile(r"^(\s*)([-*]|\d+\.)\s+(.*)$")
_CHECK = re.compile(r"^\[([ xX])\]\s+(.*)$")


def _uid(seed: str) -> str:
    return str(uuid.uuid5(uuid.NAMESPACE_URL, seed))


def _parse_list(lines: list, i: int, indent: int, seed: str):
    ordered = bool(re.match(r"^\s*\d+\.", lines[i]))
    items = []  # (text, continuation, nested)
    while i < len(lines):
        m = _LIST_ITEM.match(lines[i])
        if not m or len(m.group(1)) != indent:
            break
        text, cont, nested = m.group(3), [], []
        i += 1
        while i < len(lines) and lines[i].strip():
            nm = _LIST_ITEM.match(lines[i])
            if nm and len(nm.group(1)) > indent:
                sub, i = _parse_list(lines, i, len(nm.group(1)), f"{seed}/{len(items)}")
                nested.append(sub)
            elif nm:
                break
            elif len(lines[i]) - len(lines[i].lstrip()) > indent:
                cont.append(lines[i])
                i += 1
            else:
                break
        items.append((text, cont, nested))
    checks = [_CHECK.match(t) for t, _, _ in items]
    if not ordered and all(checks) and not any(n for _, _, n in items):
        return {
            "type": "taskList",
            "attrs": {"localId": _uid(seed)},
            "content": [
                {
                    "type": "taskItem",
                    "attrs": {"localId": _uid(f"{seed}/{k}"), "state": "DONE" if c.group(1) in "xX" else "TODO"},
                    "content": _para_nodes([c.group(2)] + it[1]),
                }
                for k, (c, it) in enumerate(zip(checks, items))
            ],
        }, i
    return {
        "type": "orderedList" if ordered else "bulletList",
        "content": [
            {"type": "listItem", "content": [{"type": "paragraph", "content": _para_nodes([t] + c)}] + n}
            for t, c, n in items
        ],
    }, i


def _split_row(line: str) -> list:
    parts = re.split(r"(?<!\\)\|", line.strip())
    if parts and parts[0].strip() == "":
        parts = parts[1:]
    if parts and parts[-1].strip() == "":
        parts = parts[:-1]
    return [p.strip().replace("\\|", "|") for p in parts]


def md_to_adf(md: str) -> dict:
    lines = md.replace("\r\n", "\n").split("\n")
    content: list = []
    i = 0
    n_list = 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1
            continue
        if ln.startswith("```"):
            lang, buf = ln[3:].strip(), []
            i += 1
            while i < len(lines) and not lines[i].startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            node: dict = {"type": "codeBlock", "content": [{"type": "text", "text": "\n".join(buf)}] if buf else []}
            if lang:
                node["attrs"] = {"language": lang}
            content.append(node)
            continue
        m = re.match(r"^(#{1,6})\s+(.*)$", ln)
        if m:
            content.append({"type": "heading", "attrs": {"level": len(m.group(1))}, "content": inline(m.group(2).strip())})
            i += 1
            continue
        if re.match(r"^-{3,}\s*$", ln):
            content.append({"type": "rule"})
            i += 1
            continue
        lm = _LIST_ITEM.match(ln)
        if lm:
            n_list += 1
            node, i = _parse_list(lines, i, len(lm.group(1)), f"list{n_list}:{h(ln)}")
            content.append(node)
            continue
        if ln.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(_split_row(lines[i]))
                i += 1
            rows = [r for r in rows if not all(re.fullmatch(r":?-{2,}:?", c) for c in r)]
            trs = []
            for ri, r in enumerate(rows):
                cell = "tableHeader" if ri == 0 else "tableCell"
                trs.append(
                    {
                        "type": "tableRow",
                        "content": [
                            {"type": cell, "attrs": {}, "content": [{"type": "paragraph", "content": inline(c)}]}
                            for c in r
                        ],
                    }
                )
            content.append({"type": "table", "attrs": {"isNumberColumnEnabled": False, "layout": "default"}, "content": trs})
            continue
        if ln.startswith(">"):
            buf = []
            while i < len(lines) and lines[i].startswith(">"):
                buf.append(re.sub(r"^>\s?", "", lines[i]))
                i += 1
            inner = md_to_adf("\n".join(buf))["content"] or [{"type": "paragraph", "content": []}]
            content.append({"type": "blockquote", "content": inner})
            continue
        buf = []
        while (
            i < len(lines)
            and lines[i].strip()
            and not lines[i].startswith(("```", "|", ">"))
            and not re.match(r"^#{1,6}\s", lines[i])
            and not _LIST_ITEM.match(lines[i])
        ):
            buf.append(lines[i])
            i += 1
        content.append({"type": "paragraph", "content": _para_nodes(buf)})
    return {"type": "doc", "version": 1, "content": content}


def _inline_md(nodes: list) -> str:
    out = ""
    for n in nodes or []:
        t = n.get("type")
        if t == "text":
            s = n.get("text", "")
            marks = {m["type"]: m for m in n.get("marks", [])}
            if "code" in marks:
                s = f"`{s}`"
            if "em" in marks:
                s = f"*{s}*"
            if "strong" in marks:
                s = f"**{s}**"
            if "link" in marks:
                s = f"[{s}]({marks['link']['attrs']['href']})"
            out += s
        elif t == "hardBreak":
            out += "\n"
        elif t == "inlineCard":
            out += n.get("attrs", {}).get("url", "")
        elif t in ("mention", "emoji", "status"):
            out += n.get("attrs", {}).get("text") or n.get("attrs", {}).get("shortName", "")
        else:
            out += _inline_md(n.get("content", []))
    return out


def _block_md(node: dict, indent: int = 0) -> str:
    t = node.get("type")
    pad = " " * indent
    if t == "paragraph":
        return pad + _inline_md(node.get("content", [])).replace("\n", "\n" + pad)
    if t == "heading":
        return "#" * node.get("attrs", {}).get("level", 1) + " " + _inline_md(node.get("content", []))
    if t == "codeBlock":
        lang = node.get("attrs", {}).get("language", "")
        body = "".join(c.get("text", "") for c in node.get("content", []))
        return f"```{lang}\n{body}\n```"
    if t == "rule":
        return "---"
    if t == "blockquote":
        inner = "\n\n".join(_block_md(c) for c in node.get("content", []))
        return "\n".join("> " + ln if ln else ">" for ln in inner.split("\n"))
    if t in ("bulletList", "orderedList"):
        lines = []
        for k, item in enumerate(node.get("content", []), 1):
            marker = f"{k}." if t == "orderedList" else "-"
            parts = item.get("content", [])
            first = _inline_md(parts[0].get("content", [])) if parts else ""
            lines.append(f"{pad}{marker} {first}")
            for rest in parts[1:]:
                lines.append(_block_md(rest, indent + 2))
        return "\n".join(lines)
    if t == "taskList":
        return "\n".join(
            f"{pad}- [{'x' if i.get('attrs', {}).get('state') == 'DONE' else ' '}] {_inline_md(i.get('content', []))}"
            for i in node.get("content", [])
        )
    if t == "table":
        rows = []
        for r in node.get("content", []):
            cells = [
                " ".join(_inline_md(p.get("content", [])) for p in c.get("content", [])).replace("|", "\\|")
                for c in r.get("content", [])
            ]
            rows.append("| " + " | ".join(cells) + " |")
        if rows:
            width = len(node["content"][0].get("content", []))
            rows.insert(1, "|" + "|".join(["---"] * width) + "|")
        return "\n".join(rows)
    inner_parts = [_block_md(c, indent) for c in node.get("content", [])]
    return "\n\n".join(x for x in inner_parts if x)


def adf_to_md(doc) -> str:
    if not doc:
        return ""
    return "\n\n".join(x for x in (_block_md(n) for n in doc.get("content", [])) if x).strip()


def roundtrip_hash(md: str) -> str:
    return h(norm(adf_to_md(md_to_adf(md))))


# --------------------------------------------------------------------------- story files
@dataclass
class Task:
    number: int
    title: str
    phase_no: str
    phase: str
    items: list  # (checked, text)


@dataclass
class Story:
    path: Path
    number: str
    title: str
    key: object
    body: str
    tasks: list = field(default_factory=list)


def parse_tasks(body: str) -> list:
    tasks: list = []
    phase = ("", "")
    cur = None
    for ln in body.split("\n"):
        m = re.match(r"^\*\*Phase (\d+): (.+)\*\*$", ln)
        if m:
            phase, cur = (m.group(1), m.group(2)), None
            continue
        m = re.match(r"^\*\*(\d+)\. (.+?):\*\*$", ln)
        if m:
            cur = Task(int(m.group(1)), m.group(2).replace("`", ""), phase[0], phase[1], [])
            tasks.append(cur)
            continue
        if ln.startswith("- **Exit gate") or ln.startswith("#"):
            cur = None
        m = re.match(r"^- \[([ xX])\] (.*)$", ln)
        if cur and m:
            cur.items.append((m.group(1) in "xX", m.group(2)))
    return [t for t in tasks if t.items]


def parse_story(path: Path) -> Story:
    text = path.read_text(encoding="utf-8")
    lines = text.split("\n")
    idx = next((i for i, ln in enumerate(lines) if ln.startswith("# ")), 0)
    m = re.match(r"^#\s+(?:User Story:\s*)?(?:(\d+)\s*-\s*)?(.+?)\s*$", lines[idx])
    fn = re.match(r"^(\d+)", path.name)
    number = (m.group(1) if m and m.group(1) else None) or (fn.group(1) if fn else path.stem)
    title = m.group(2) if m else path.stem
    rest = "\n".join(lines[idx + 1:])
    jm = JIRA_LINE.search(rest)
    key = jm.group(1) if jm else None
    if jm:
        rest = rest[:jm.start()] + rest[jm.end():]
    body = rest.strip()
    return Story(path, number, title, key, body, parse_tasks(body))


def write_story(story: Story, key, body: str, site: str) -> None:
    lines = story.path.read_text(encoding="utf-8").split("\n")
    idx = next((i for i, ln in enumerate(lines) if ln.startswith("# ")), 0)
    head = "\n".join(lines[: idx + 1])
    jira = f"\n\n**Jira:** [{key}]({site}/browse/{key})" if key else ""
    story.path.write_text(f"{head}{jira}\n\n{body.strip()}\n", encoding="utf-8")


def label_for(cfg: dict, task: Task):
    for source in (task.title, task.phase):
        for rule in cfg["labelRules"]:
            for word in rule["match"]:
                if re.search(rf"(?<![A-Za-z0-9]){re.escape(word)}(?![A-Za-z0-9])", source, re.I):
                    return rule["label"]
    return None


def labels_for(cfg: dict, task: Task) -> list:
    """The always-on labels plus the component label (if any), without duplicates."""
    labels = list(cfg.get("alwaysLabels", []))
    component = label_for(cfg, task)
    if component and component not in labels:
        labels.append(component)
    return labels


def ensure_labels(ctx, key: str, wanted: list) -> None:
    """Add any of the wanted labels the issue lacks; existing labels are never removed."""
    if not wanted:
        return
    current = ctx.jira.get_issue(key, ["labels"])["fields"].get("labels", [])
    missing = [lb for lb in wanted if lb not in current]
    if missing:
        ctx.act(f"{key}: add label {', '.join(missing)}")
        if ctx.apply:
            ctx.jira.update_issue(key, update={"labels": [{"add": lb} for lb in missing]})


def subtask_summary(cfg: dict, task: Task) -> str:
    label = label_for(cfg, task)
    return f"[{label.upper()}] {task.title}" if label else task.title


def task_hash(task: Task) -> str:
    return h(json.dumps([task.title, task.phase_no, task.phase, task.items]))


def task_adf(story: Story, task: Task) -> dict:
    seed = f"{story.key or story.number}/{task.number}"
    intro = f"Phase {task.phase_no}: {task.phase} — Story {story.number} implementation plan, task {task.number}"
    return {
        "type": "doc",
        "version": 1,
        "content": [
            {"type": "paragraph", "content": [_text(intro, [])]},
            {
                "type": "taskList",
                "attrs": {"localId": _uid(seed)},
                "content": [
                    {
                        "type": "taskItem",
                        "attrs": {"localId": _uid(f"{seed}/{k}"), "state": "DONE" if done else "TODO"},
                        "content": inline(text),
                    }
                    for k, (done, text) in enumerate(task.items)
                ],
            },
        ],
    }


# --------------------------------------------------------------------------- config / env / state
def find_root(start: Path) -> Path:
    for p in [start, *start.parents]:
        if (p / "docs" / "stories").is_dir():
            return p
    return start


def load_env(root: Path) -> dict:
    """Load ATLASSIAN_*/JIRA_* from shell and nearest .env; .env values win over shell exports."""
    env: dict = {k: v for k, v in os.environ.items() if k.startswith(("ATLASSIAN_", "JIRA_"))}
    for p in [root, *root.parents]:
        f = p / ".env"
        if f.is_file():
            for ln in f.read_text(encoding="utf-8").splitlines():
                ln = ln.strip()
                if not ln or ln.startswith("#") or "=" not in ln:
                    continue
                k, v = ln.split("=", 1)
                k = re.sub(r"^export\s+", "", k.strip())
                v = v.strip()
                if len(v) >= 2 and v[0] == v[-1] and v[0] in "'\"":
                    v = v[1:-1]
                if k and v:
                    env[k] = v
            break
    return env


def load_config(root: Path) -> dict:
    cfg = json.loads(json.dumps(DEFAULT_CONFIG))
    f = root / DEFAULT_CONFIG["storiesDir"] / CONFIG_NAME
    if f.is_file():
        cfg.update(json.loads(f.read_text()))
    return cfg


class State:
    def __init__(self, path: Path):
        self.path = path
        self.data = json.loads(path.read_text()) if path.is_file() else {"stories": {}}

    def entry(self, key: str) -> dict:
        return self.data["stories"].setdefault(key, {})

    def save(self) -> None:
        self.path.write_text(json.dumps(self.data, indent=2, sort_keys=True) + "\n")


# --------------------------------------------------------------------------- Jira client
class Jira:
    def __init__(self, site: str, email: str, token: str):
        self.site = site.rstrip("/")
        self.auth = "Basic " + base64.b64encode(f"{email}:{token}".encode()).decode()

    def request(self, method: str, path: str, body=None, headers=None, data=None):
        url = f"{self.site}/rest/api/3{path}"
        hdrs = {"Authorization": self.auth, "Accept": "application/json"}
        if body is not None:
            data = json.dumps(body).encode()
            hdrs["Content-Type"] = "application/json"
        hdrs.update(headers or {})
        req = urllib.request.Request(url, data=data, headers=hdrs, method=method)
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                raw = r.read()
        except urllib.error.HTTPError as e:
            raise JiraError(f"{method} {path} -> {e.code}: {e.read().decode()[:600]}") from None
        return json.loads(raw) if raw else None

    def myself(self):
        return self.request("GET", "/myself")

    def get_issue(self, key: str, fields: list) -> dict:
        return self.request("GET", f"/issue/{key}?fields={','.join(fields)}")

    def create_issue(self, fields: dict) -> str:
        return self.request("POST", "/issue", {"fields": fields})["key"]

    def update_issue(self, key: str, fields=None, update=None) -> None:
        body = {}
        if fields:
            body["fields"] = fields
        if update:
            body["update"] = update
        self.request("PUT", f"/issue/{key}", body)

    def transitions(self, key: str) -> list:
        return self.request("GET", f"/issue/{key}/transitions")["transitions"]

    def do_transition(self, key: str, tid: str) -> None:
        self.request("POST", f"/issue/{key}/transitions", {"transition": {"id": tid}})

    def attach(self, key: str, path: Path) -> None:
        boundary = uuid.uuid4().hex
        ctype = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        head = (
            f'--{boundary}\r\nContent-Disposition: form-data; name="file"; filename="{path.name}"\r\n'
            f"Content-Type: {ctype}\r\n\r\n"
        ).encode()
        data = head + path.read_bytes() + f"\r\n--{boundary}--\r\n".encode()
        self.request(
            "POST", f"/issue/{key}/attachments", data=data,
            headers={"X-Atlassian-Token": "no-check", "Content-Type": f"multipart/form-data; boundary={boundary}"},
        )

    def search(self, jql: str, fields: list) -> list:
        out, token = [], None
        while True:
            body = {"jql": jql, "fields": fields, "maxResults": 100}
            if token:
                body["nextPageToken"] = token
            res = self.request("POST", "/search/jql", body)
            out += res.get("issues", [])
            token = res.get("nextPageToken")
            if not token:
                return out

    def project_statuses(self, project: str) -> list:
        return self.request("GET", f"/project/{project}/statuses")


# --------------------------------------------------------------------------- sync engine
class Ctx:
    def __init__(self, root: Path, cfg: dict, jira, state: State, apply: bool):
        self.root, self.cfg, self.jira, self.state, self.apply = root, cfg, jira, state, apply
        self.actions: list = []

    def act(self, msg: str) -> None:
        self.actions.append(("DONE   " if self.apply else "WOULD  ") + msg)
        print(self.actions[-1])

    def note(self, msg: str) -> None:
        print("NOTE   " + msg)

    @property
    def site(self) -> str:
        return self.cfg["site"].rstrip("/")


def description_adf(ctx: Ctx, md: str) -> dict:
    doc = md_to_adf(md)
    size = len(norm(md))
    if size > ctx.cfg["maxDescriptionChars"]:
        raise JiraError(
            f"description is {size} characters, over maxDescriptionChars "
            f"({ctx.cfg['maxDescriptionChars']}; Jira's text limit is 32,767). Trim the story or its plan."
        )
    return doc


PLAN_HEADING_RE = re.compile(r"^##\s+Implementation Plan\b.*$", re.M)


def story_description_parts(ctx: Ctx, story: Story) -> tuple:
    if not ctx.cfg.get("attachImplementationPlan"):
        return story.body, None, ""
    m = PLAN_HEADING_RE.search(story.body)
    if not m:
        return story.body, None, ""
    before = story.body[:m.start()].rstrip()
    plan_section = story.body[m.start():].strip()
    filename = f"{story.path.stem}-implementation-plan.md"
    plan_md = f"# {story.title}\n\n{plan_section}\n"
    short_desc = (
        f"{before}\n\n## Implementation Plan\n\n"
        f"See attached `{filename}` for the full implementation plan, and the sub-tasks below for task breakdown."
    )
    return short_desc, plan_md, filename


def attach_plan_md(ctx: Ctx, key: str, filename: str, plan_md: str) -> None:
    ctx.act(f"{key}: attach {filename}")
    if ctx.apply:
        with tempfile.TemporaryDirectory() as td:
            p = Path(td) / filename
            p.write_text(plan_md, encoding="utf-8")
            ctx.jira.attach(key, p)


def advance(ctx: Ctx, key: str, current: str, target: str, order: list) -> None:
    low = [o.lower() for o in order]
    if current.lower() not in low:
        ctx.note(f"{key}: status '{current}' is not in the configured order {order}; left unchanged")
        return
    if target.lower() not in low:
        ctx.note(f"{key}: target status '{target}' is not in the configured order; skipped")
        return
    cur, tgt = low.index(current.lower()), low.index(target.lower())
    if cur >= tgt:
        return
    if not ctx.apply:
        ctx.act(f"{key}: move {current} -> {target}")
        return
    while cur < tgt:
        options = [
            (low.index(t["to"]["name"].lower()), t)
            for t in ctx.jira.transitions(key)
            if t["to"]["name"].lower() in low and cur < low.index(t["to"]["name"].lower()) <= tgt
        ]
        if not options:
            ctx.note(f"{key}: no workflow transition from '{order[cur]}' towards '{target}'; left at '{order[cur]}'")
            return
        cur, tr = max(options, key=lambda o: o[0])
        ctx.jira.do_transition(key, tr["id"])
        ctx.act(f"{key}: moved to {tr['to']['name']}")


def sync_body(ctx: Ctx, story: Story, entry: dict, prefer, sync_summary: bool) -> Story:
    f = ctx.jira.get_issue(story.key, ["summary", "description", "status"])["fields"]
    jira_md = adf_to_md(f.get("description"))
    desc_md, plan_md, plan_filename = story_description_parts(ctx, story)
    jira_hash, local_hash = h(norm(jira_md)), h(norm(desc_md))
    base, jbase = entry.get("localHash"), entry.get("jiraHash")
    if base is None:
        direction = "pull" if prefer == "jira" and jira_md.strip() else "push"
    else:
        lc, jc = local_hash != base, jira_hash != jbase
        if lc and jc:
            direction = {"local": "push", "jira": "pull"}.get(prefer or "", "conflict")
        else:
            direction = "push" if lc else "pull" if jc else "none"
    if direction == "conflict":
        ctx.note(f"{story.key}: CONFLICT - story file and Jira description both changed; rerun with --prefer local|jira")
    elif direction == "push":
        if jira_hash == roundtrip_hash(desc_md):
            entry.update(localHash=local_hash, jiraHash=jira_hash)
        else:
            overwrite = " (overwrites existing Jira description)" if base is None and jira_md.strip() else ""
            doc = description_adf(ctx, desc_md)
            label = "story summary" if plan_md else "story + implementation plan"
            ctx.act(f"{story.key}: push {label} to description{overwrite}")
            if ctx.apply:
                ctx.jira.update_issue(story.key, fields={"description": doc})
            entry.update(localHash=local_hash, jiraHash=roundtrip_hash(desc_md))
    elif direction == "pull":
        ctx.act(f"{story.key}: pull description into {story.path.name}")
        if ctx.apply:
            pulled_body = jira_md
            if plan_md is not None:
                m_local = PLAN_HEADING_RE.search(story.body)
                if m_local:
                    m_jira = PLAN_HEADING_RE.search(jira_md)
                    jira_head = jira_md[:m_jira.start()].rstrip() if m_jira else jira_md.rstrip()
                    pulled_body = jira_head + "\n\n" + story.body[m_local.start():]
            write_story(story, story.key, pulled_body, ctx.site)
            story = parse_story(story.path)
        entry.update(localHash=h(norm(jira_md)), jiraHash=jira_hash)
    if plan_md is not None and entry.get("planHash") != h(norm(plan_md)):
        attach_plan_md(ctx, story.key, plan_filename, plan_md)
        entry["planHash"] = h(norm(plan_md))
    if sync_summary and f.get("summary") != story.title:
        ctx.act(f"{story.key}: set summary to '{story.title}'")
        if ctx.apply:
            ctx.jira.update_issue(story.key, fields={"summary": story.title})
    return story


def sync_plan(ctx: Ctx, story: Story, entry: dict) -> None:
    if not story.tasks:
        return
    cfg = ctx.cfg
    issue = ctx.jira.get_issue(story.key, ["status"])["fields"]
    children = {c["key"]: c for c in ctx.jira.search(f"parent = {story.key}", ["summary", "status", "labels"])}
    by_summary = {c["fields"]["summary"].strip().lower(): k for k, c in children.items()}
    subs = entry.setdefault("subtasks", {})
    hashes = entry.setdefault("taskHashes", {})
    matched: set = set()
    for task in story.tasks:
        n = str(task.number)
        summary = subtask_summary(cfg, task)
        label = label_for(cfg, task)
        if label is None:
            ctx.note(f"{story.key}: task {n} '{task.title}' matches no labelRules; no label set")
        key = subs.get(n) if subs.get(n) in children else by_summary.get(summary.lower())
        any_checked = any(c for c, _ in task.items)
        status = "To Do"
        if key is None:
            fields = {
                "project": {"key": cfg["project"]},
                "parent": {"key": story.key},
                "issuetype": {"name": cfg["subtaskType"]},
                "summary": summary,
                "description": task_adf(story, task),
            }
            labels = labels_for(cfg, task)
            if labels:
                fields["labels"] = labels
            ctx.act(f"{story.key}: create sub-task '{summary}'" + (f" [labels {', '.join(labels)}]" if labels else ""))
            if ctx.apply:
                key = ctx.jira.create_issue(fields)
                ctx.act(f"  -> {key}")
            else:
                key = f"(new-{n})"
            hashes[n] = task_hash(task)
        else:
            matched.add(key)
            child = children[key]
            status = child["fields"]["status"]["name"]
            if hashes.get(n) != task_hash(task):
                ctx.act(f"{key}: update sub-task description/progress for task {n}")
                if ctx.apply:
                    ctx.jira.update_issue(key, fields={"description": task_adf(story, task)})
                hashes[n] = task_hash(task)
            missing = [lb for lb in labels_for(cfg, task) if lb not in child["fields"].get("labels", [])]
            if missing:
                ctx.act(f"{key}: add label {', '.join(missing)}")
                if ctx.apply:
                    ctx.jira.update_issue(key, update={"labels": [{"add": lb} for lb in missing]})
            if status.lower() == "done" and not all(c for c, _ in task.items):
                ctx.note(f"{key} is Done in Jira but task {n} has unchecked items in {story.path.name}")
        subs[n] = key
        if any_checked:
            if key.startswith("("):
                ctx.act(f"{key}: move To Do -> {cfg['subtaskStartedStatus']}")
            else:
                advance(ctx, key, status, cfg["subtaskStartedStatus"], cfg["subtaskStatusOrder"])
    for key, c in children.items():
        if key not in matched:
            ctx.note(f"Jira sub-task {key} '{c['fields']['summary']}' has no matching task in {story.path.name}")
    all_checked = all(c for t in story.tasks for c, _ in t.items)
    started = any(c for t in story.tasks for c, _ in t.items)
    target = cfg["storyAllCheckedStatus"] if all_checked else cfg["storyStartedStatus"] if started else None
    if target:
        advance(ctx, story.key, issue["status"]["name"], target, cfg["storyStatusOrder"])


def sync_story(ctx: Ctx, story: Story, prefer=None, sync_summary: bool = False) -> None:
    entry = ctx.state.entry(story.key)
    entry["file"] = story.path.name
    story = sync_body(ctx, story, entry, prefer, sync_summary)
    ensure_labels(ctx, story.key, ctx.cfg.get("alwaysLabels", []))
    sync_plan(ctx, story, entry)
    if ctx.apply:
        ctx.state.save()


def load_stories(ctx: Ctx) -> list:
    d = ctx.root / ctx.cfg["storiesDir"]
    return [parse_story(p) for p in sorted(d.glob("[0-9]*.md"))]


def select(stories: list, wanted) -> list:
    if not wanted:
        return stories
    ids = {w.strip() for w in wanted.split(",")}
    return [s for s in stories if s.number in ids or s.number.lstrip("0") in ids or s.key in ids]


# --------------------------------------------------------------------------- commands
def cmd_new(ctx: Ctx, a) -> int:
    stories = select(load_stories(ctx), a.stories)
    linked = [s for s in stories if s.key]
    if linked:
        print("ERROR  already linked to Jira: " + ", ".join(f"{s.number}={s.key}" for s in linked)
              + ". Use 'link' or 'sync' for those, or pass --stories to choose only new ones.")
        return 2
    if not stories:
        print("ERROR  no story files selected")
        return 2
    attach = ctx.root / (a.attach or ctx.cfg["bodyAttachment"])
    summary = a.epic_summary
    if not summary and attach.suffix == ".md" and attach.is_file():
        m = re.search(r"^#\s+(.+)$", attach.read_text(encoding="utf-8"), re.M)
        summary = m.group(1).strip() if m else None
    if not summary:
        print("ERROR  pass --epic-summary")
        return 2
    desc = a.epic_description or f"Parent for {len(stories)} stories. The Business Requirements Document is attached."
    for s in stories:
        desc_md, _, _ = story_description_parts(ctx, s)
        description_adf(ctx, desc_md)
    ctx.act(f"create {ctx.cfg['epicType']} '{summary}' in {ctx.cfg['project']}")
    epic = "(new-epic)"
    if ctx.apply:
        epic = ctx.jira.create_issue({
            "project": {"key": ctx.cfg["project"]}, "issuetype": {"name": ctx.cfg["epicType"]},
            "summary": summary, "description": md_to_adf(desc), "labels": list(ctx.cfg.get("alwaysLabels", [])),
        })
        ctx.act(f"  -> {epic}")
    if attach.is_file():
        ctx.act(f"{epic}: attach {attach.relative_to(ctx.root)}")
        if ctx.apply:
            ctx.jira.attach(epic, attach)
    else:
        ctx.note(f"attachment {attach} not found; skipped")
    for s in stories:
        desc_md, plan_md, plan_filename = story_description_parts(ctx, s)
        ctx.act(f"create {ctx.cfg['storyType']} '{s.title}' under {epic} (from {s.path.name})")
        if not ctx.apply:
            if plan_md is not None:
                attach_plan_md(ctx, f"(new-story-{s.number})", plan_filename, plan_md)
            continue
        key = ctx.jira.create_issue({
            "project": {"key": ctx.cfg["project"]}, "issuetype": {"name": ctx.cfg["storyType"]},
            "parent": {"key": epic}, "summary": s.title, "description": description_adf(ctx, desc_md),
            "labels": list(ctx.cfg.get("alwaysLabels", [])),
        })
        ctx.act(f"  -> {key}; written to {s.path.name}")
        if plan_md is not None:
            attach_plan_md(ctx, key, plan_filename, plan_md)
        write_story(s, key, s.body, ctx.site)
        s2 = parse_story(s.path)
        entry = ctx.state.entry(key)
        entry.update(file=s2.path.name, localHash=h(norm(desc_md)), jiraHash=roundtrip_hash(desc_md), epic=epic)
        if plan_md is not None:
            entry["planHash"] = h(norm(plan_md))
        ctx.state.save()
        sync_plan(ctx, s2, entry)
        ctx.state.save()
    return 0


def cmd_link(ctx: Ctx, a) -> int:
    stories = load_stories(ctx)
    for pair in a.map:
        num, _, key = pair.partition("=")
        if not KEY_RE.match(key):
            print(f"ERROR  bad mapping '{pair}', expected NN=PROJ-123")
            return 2
        found = select(stories, num)
        if len(found) != 1:
            print(f"ERROR  story '{num}' not found in {ctx.cfg['storiesDir']}")
            return 2
        story = found[0]
        if story.key and story.key != key and not a.relink:
            print(f"ERROR  {story.path.name} is already linked to {story.key}; pass --relink to change it")
            return 2
        issue = ctx.jira.get_issue(key, ["summary", "issuetype", "status"])["fields"]
        if issue["issuetype"]["name"] in (ctx.cfg["epicType"], ctx.cfg["subtaskType"]):
            print(f"ERROR  {key} is a {issue['issuetype']['name']}; link a Story")
            return 2
        ctx.act(f"link {story.path.name} <-> {key} '{issue['summary']}'")
        if ctx.apply:
            write_story(story, key, story.body, ctx.site)
            story = parse_story(story.path)
        else:
            story.key = key
        sync_story(ctx, story, prefer=a.prefer, sync_summary=a.sync_summary)
    return 0


def cmd_sync(ctx: Ctx, a) -> int:
    stories = select(load_stories(ctx), a.stories)
    for s in [s for s in stories if s.key]:
        print(f"--- {s.path.name} ({s.key})")
        sync_story(ctx, s, prefer=a.prefer)
    for s in [s for s in stories if not s.key]:
        ctx.note(f"{s.path.name} is not linked to Jira (use 'new' or 'link')")
    if a.epic:
        every = load_stories(ctx)
        known = {s.key for s in every if s.key}
        nxt = max([int(s.number) for s in every if s.number.isdigit()], default=0)
        jql = f'parent = {a.epic} AND issuetype = "{ctx.cfg["storyType"]}" ORDER BY created ASC'
        for issue in ctx.jira.search(jql, ["summary", "description"]):
            if issue["key"] in known:
                continue
            nxt += 1
            name = f"{nxt:02d}-{slugify(issue['fields']['summary'])}.md"
            ctx.act(f"pull new story {issue['key']} -> {ctx.cfg['storiesDir']}/{name}")
            if ctx.apply:
                path = ctx.root / ctx.cfg["storiesDir"] / name
                body = adf_to_md(issue["fields"].get("description"))
                path.write_text(f"# User Story: {nxt:02d} - {issue['fields']['summary']}\n", encoding="utf-8")
                write_story(parse_story(path), issue["key"], body, ctx.site)
                entry = ctx.state.entry(issue["key"])
                entry.update(file=name, localHash=h(norm(body)), jiraHash=h(norm(body)), epic=a.epic)
                ctx.state.save()
    return 0


def cmd_statuses(ctx: Ctx, a) -> int:
    for t in ctx.jira.project_statuses(ctx.cfg["project"]):
        print(f"{t['name']}: {', '.join(s['name'] for s in t['statuses'])}")
    return 0


def cmd_doctor(ctx: Ctx, a) -> int:
    me = ctx.jira.myself()
    print(f"OK  authenticated as {me.get('displayName')} on {ctx.site}")
    return cmd_statuses(ctx, a)


def make_jira(root: Path, cfg: dict) -> Jira:
    env = load_env(root)
    token = env.get("JIRA_TOKEN") or env.get("ATLASSIAN_TOKEN")
    email = env.get("ATLASSIAN_EMAIL") or env.get("JIRA_EMAIL")
    if not email:
        email = subprocess.run(["git", "config", "user.email"], capture_output=True, text=True, cwd=root).stdout.strip()
    site = env.get("ATLASSIAN_URL") or env.get("JIRA_URL")
    if site:
        cfg["site"] = site
    if not token or not email:
        raise SystemExit("Missing credentials: put JIRA_TOKEN (or ATLASSIAN_TOKEN) and ATLASSIAN_EMAIL in a git-ignored .env")
    return Jira(cfg["site"], email, token)


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--root", help="repo root (default: nearest parent with docs/stories)")
    sub = p.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("new", help="mode 1: new Epic + BRD attachment + Stories")
    n.add_argument("--epic-summary")
    n.add_argument("--epic-description")
    n.add_argument("--attach", help="file to attach to the Epic (default: the BRD)")
    n.add_argument("--stories", help="comma list of story numbers (default: all)")
    lk = sub.add_parser("link", help="mode 2: link stories to existing Jira issues and push")
    lk.add_argument("--map", action="append", required=True, metavar="NN=KEY")
    lk.add_argument("--relink", action="store_true")
    lk.add_argument("--prefer", choices=["local", "jira"])
    lk.add_argument("--sync-summary", action="store_true", help="also overwrite the Jira summary with the story title")
    sy = sub.add_parser("sync", help="mode 3: pull/push latest changes for linked stories")
    sy.add_argument("--stories")
    sy.add_argument("--epic", help="also pull new child stories of this Epic into docs/stories")
    sy.add_argument("--prefer", choices=["local", "jira"], help="resolve conflicts")
    for x in (n, lk, sy):
        x.add_argument("--apply", action="store_true", help="perform the changes (default is a dry run)")
    sub.add_parser("statuses")
    sub.add_parser("doctor")
    a = p.parse_args(argv)
    root = Path(a.root).resolve() if a.root else find_root(Path.cwd())
    cfg = load_config(root)
    jira = make_jira(root, cfg)
    ctx = Ctx(root, cfg, jira, State(root / cfg["storiesDir"] / STATE_NAME), getattr(a, "apply", False))
    handlers = {"new": cmd_new, "link": cmd_link, "sync": cmd_sync, "statuses": cmd_statuses, "doctor": cmd_doctor}
    try:
        rc = handlers[a.cmd](ctx, a)
    except JiraError as e:
        print(f"ERROR  {e}")
        return 1
    if not ctx.apply and a.cmd in ("new", "link", "sync"):
        print("\nDry run only. Re-run with --apply to perform these changes.")
    return rc


if __name__ == "__main__":
    sys.exit(main())
