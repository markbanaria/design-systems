import tempfile
import unittest
from pathlib import Path

import jira_story_sync as j

STORY = """# User Story: 01 - Demo story

**As a** user,
**I want** a thing,

## Acceptance Criteria

- AC one with `code` and **bold**
  - nested point
- AC two

| ID | AC |
|----|----|
| TS-01 | AC-1 |

## Implementation Plan

**Phase 1: Data Contract**
Depends on: None

**1. Data Contract — SDK (ipf-client):**
- [x] Define model
- [ ] Write test

**2. Data Contract — MSTA API:**
- [ ] Add field

- **Exit gate:** `x` -> ok
"""


class FakeJira:
    site = "https://example.atlassian.net"

    def __init__(self):
        self.issues = {}
        self.n = 100
        self.attached = []
        self.moves = []

    def create_issue(self, fields):
        self.n += 1
        key = f"APPS-{self.n}"
        parent = fields.get("parent", {}).get("key")
        self.issues[key] = {"key": key, "fields": {
            "summary": fields["summary"], "labels": fields.get("labels", []), "description": fields.get("description"),
            "status": {"name": "To Do" if fields["issuetype"]["name"] == "Sub-task" else "Open"},
            "issuetype": {"name": fields["issuetype"]["name"]}, "parent": parent}}
        return key

    def get_issue(self, key, fields):
        return self.issues[key]

    def update_issue(self, key, fields=None, update=None):
        issue = self.issues[key]["fields"]
        issue.update(fields or {})
        for change in (update or {}).get("labels", []):
            if "add" in change and change["add"] not in issue["labels"]:
                issue["labels"] = issue["labels"] + [change["add"]]

    def search(self, jql, fields):
        parent = jql.split("parent = ")[1].split()[0]
        return [i for i in self.issues.values() if i["fields"].get("parent") == parent]

    def attach(self, key, path):
        self.attached.append((key, path.name))

    def transitions(self, key):
        st = self.issues[key]["fields"]["status"]["name"]
        graph = {"Open": ["In Progress"], "In Progress": ["Review"], "To Do": ["In Progress"]}
        return [{"id": t, "name": t, "to": {"name": t}} for t in graph.get(st, [])]

    def do_transition(self, key, tid):
        self.issues[key]["fields"]["status"]["name"] = tid
        self.moves.append((key, tid))


class SyncTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / "docs" / "stories").mkdir(parents=True)
        (self.root / "docs" / "brd.md").write_text("# My BRD\n")
        self.file = self.root / "docs" / "stories" / "01-demo-story.md"
        self.file.write_text(STORY)
        self.jira = FakeJira()

    def tearDown(self):
        self.tmp.cleanup()

    def ctx(self, apply=True):
        cfg = j.load_config(self.root)
        cfg["bodyAttachment"] = "docs/brd.md"
        return j.Ctx(self.root, cfg, self.jira, j.State(self.root / "docs/stories" / j.STATE_NAME), apply)

    def test_parse_story_and_tasks(self):
        s = j.parse_story(self.file)
        self.assertEqual((s.number, s.title, s.key), ("01", "Demo story", None))
        self.assertEqual([(t.number, len(t.items)) for t in s.tasks], [(1, 2), (2, 1)])
        self.assertTrue(s.tasks[0].items[0][0])

    def test_markdown_adf_roundtrip_is_stable(self):
        md = j.adf_to_md(j.md_to_adf(j.parse_story(self.file).body))
        self.assertEqual(j.norm(j.adf_to_md(j.md_to_adf(md))), j.norm(md))
        self.assertIn("- [x] Define model", md)
        self.assertIn("| TS-01 | AC-1 |", md)

    def test_label_rules(self):
        cfg = j.load_config(self.root)
        titles = [("Data Contract — SDK (ipf-client)", "Data Contract"), ("Data Contract — MSTA API", "Data Contract"),
                  ("retrieveDetailsByID Operation", "SDK — CustomerOrderTracking Operation"),
                  ("HomePriorityService", "MSTA API — Priority Determination"),
                  ("Integration Testing", "API Integration")]
        got = [j.label_for(cfg, j.Task(1, t, "1", p, [])) for t, p in titles]
        self.assertEqual(got, ["sdk", "api", "sdk", "api", "api"])

    def test_new_mode_creates_epic_stories_subtasks_and_writes_key(self):
        c = self.ctx()
        a = type("A", (), {"stories": None, "attach": None, "epic_summary": None, "epic_description": None})()
        self.assertEqual(j.cmd_new(c, a), 0)
        epic = next(k for k, v in self.jira.issues.items() if v["fields"]["issuetype"]["name"] == "Epic")
        self.assertEqual(self.jira.issues[epic]["fields"]["summary"], "My BRD")
        self.assertEqual(self.jira.attached, [(epic, "brd.md")])
        s = j.parse_story(self.file)
        self.assertEqual(self.jira.issues[s.key]["fields"]["parent"], epic)
        subs = {v["fields"]["summary"]: v["fields"]["labels"] for v in self.jira.issues.values()
                if v["fields"]["issuetype"]["name"] == "Sub-task"}
        self.assertEqual(subs, {"[SDK] Data Contract — SDK (ipf-client)": ["aisdlc", "sdk"],
                                "[API] Data Contract — MSTA API": ["aisdlc", "api"]})
        self.assertEqual(self.jira.issues[s.key]["fields"]["labels"], ["aisdlc"])
        self.assertEqual(self.jira.issues[epic]["fields"]["labels"], ["aisdlc"])
        # the checked item started task 1 and the story; story not all checked so stays In Progress
        self.assertIn((s.key, "In Progress"), self.jira.moves)
        self.assertNotIn((s.key, "Review"), self.jira.moves)

    def test_all_checked_moves_story_to_review_and_second_run_is_noop(self):
        self.file.write_text(STORY.replace("- [ ]", "- [x]"))
        c = self.ctx()
        a = type("A", (), {"stories": None, "attach": None, "epic_summary": "E", "epic_description": None})()
        j.cmd_new(c, a)
        s = j.parse_story(self.file)
        self.assertEqual(self.jira.issues[s.key]["fields"]["status"]["name"], "Review")
        c2 = self.ctx(apply=False)
        j.sync_story(c2, s)
        self.assertEqual(c2.actions, [])

    def test_conflict_and_pull(self):
        c = self.ctx()
        a = type("A", (), {"stories": None, "attach": None, "epic_summary": "E", "epic_description": None})()
        j.cmd_new(c, a)
        s = j.parse_story(self.file)
        self.jira.issues[s.key]["fields"]["description"] = j.md_to_adf("Changed in Jira")
        c2 = self.ctx()
        j.sync_story(c2, s)  # jira-only change => pull
        self.assertIn("Changed in Jira", self.file.read_text())
        s = j.parse_story(self.file)
        self.file.write_text(self.file.read_text() + "\nlocal edit\n")
        self.jira.issues[s.key]["fields"]["description"] = j.md_to_adf("Changed again")
        c3 = self.ctx()
        j.sync_story(c3, j.parse_story(self.file))
        self.assertNotIn("Changed again", self.file.read_text())  # conflict: nothing overwritten

    def test_link_adds_aisdlc_label_to_existing_story_and_subtasks_keeping_others(self):
        story = self.jira.create_issue({"summary": "Existing", "issuetype": {"name": "Story"}, "labels": ["team-x"]})
        sub = self.jira.create_issue({"summary": "[SDK] Data Contract — SDK (ipf-client)", "labels": ["sdk"],
                                      "issuetype": {"name": "Sub-task"}, "parent": {"key": story}})
        a = type("A", (), {"map": [f"01={story}"], "relink": False, "prefer": None, "sync_summary": False})()
        c = self.ctx(apply=False)
        j.cmd_link(c, a)
        self.assertEqual(self.jira.issues[story]["fields"]["labels"], ["team-x"])  # dry run changes nothing
        self.assertTrue(any("add label aisdlc" in x for x in c.actions))
        j.cmd_link(self.ctx(), a)
        self.assertEqual(self.jira.issues[story]["fields"]["labels"], ["team-x", "aisdlc"])
        self.assertEqual(self.jira.issues[sub]["fields"]["labels"], ["sdk", "aisdlc"])
        created = [v["fields"]["labels"] for k, v in self.jira.issues.items()
                   if v["fields"]["parent"] == story and k != sub]
        self.assertEqual(created, [["aisdlc", "api"]])
        c3 = self.ctx(apply=False)  # second run adds nothing
        j.sync_story(c3, j.parse_story(self.file))
        self.assertFalse(any("label" in x for x in c3.actions))

    def test_always_labels_can_be_overridden_by_config(self):
        (self.root / "docs" / "stories" / j.CONFIG_NAME).write_text('{"alwaysLabels": []}')
        self.assertEqual(j.labels_for(j.load_config(self.root), j.Task(1, "MSTA API", "1", "", [])), ["api"])

    def test_new_refuses_linked_stories(self):
        j.write_story(j.parse_story(self.file), "APPS-1", j.parse_story(self.file).body, "https://x")
        a = type("A", (), {"stories": None, "attach": None, "epic_summary": "E", "epic_description": None})()
        self.assertEqual(j.cmd_new(self.ctx(), a), 2)

    def test_env_file_overrides_shell_and_prefers_jira_token(self):
        import os
        from unittest import mock

        (self.root / ".env").write_text(
            'ATLASSIAN_URL="https://file.atlassian.net"\n'
            'ATLASSIAN_EMAIL=file@example.com\n'
            'JIRA_TOKEN=file-token\n'
        )
        stale = {
            "ATLASSIAN_TOKEN": "stale-shell-token",
            "JIRA_TOKEN": "stale-jira-token",
            "ATLASSIAN_EMAIL": "stale@example.com",
            "ATLASSIAN_URL": "https://stale.atlassian.net",
        }
        with mock.patch.dict(os.environ, stale, clear=False):
            cfg = j.load_config(self.root)
            client = j.make_jira(self.root, cfg)
            self.assertEqual(client.site, "https://file.atlassian.net")
            import base64
            expected = "Basic " + base64.b64encode(b"file@example.com:file-token").decode()
            self.assertEqual(client.auth, expected)


if __name__ == "__main__":
    unittest.main()
