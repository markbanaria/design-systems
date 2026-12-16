"use client";

import { PrincipleSlide } from "@/components/principle-slide";
import { BLUE, Box, QUIET, Text, UiButton, YELLOW } from "./parts";

const fields = ["Name", "Email", "Password"];

const X = 340;
const WIDTH = 520;
const FIELD = 72;
const BUTTON = 76;
// Cap heights, so gaps are measured from the visible edge of the letters.
const TITLE_CAP = 43;
const LABEL_CAP = 22;

type Gaps = { label: number; link: number; field: number; title: number; pad: number };

const even = (gap: number): Gaps => ({ label: gap, link: gap, field: gap, title: gap, pad: gap });

// Each step is the previous one times 1.618, rounded.
const golden: Gaps = { label: 16, link: 26, field: 42, title: 68, pad: 68 };

function layout(gaps: Gaps) {
  const marks: { y: number; h: number }[] = [];
  let y = gaps.pad;
  const gap = (h: number) => {
    marks.push({ y, h });
    y += h;
  };

  y += TITLE_CAP;
  const title = y;
  const rows = fields.map((_, i) => {
    gap(i === 0 ? gaps.title : gaps.field);
    y += LABEL_CAP;
    const label = y;
    gap(gaps.label);
    const field = y;
    y += FIELD;
    return { label, field };
  });
  gap(gaps.title);
  const button = y;
  y += BUTTON;
  gap(gaps.link);
  y += LABEL_CAP;
  const link = y;
  const height = y + gaps.pad;
  return { title, rows, button, link, height, marks, pad: gaps.pad, top: (900 - height) / 2 };
}

const layouts = [layout(even(8)), layout(even(36)), layout(golden)];

export function WhiteSpaceSlide() {
  return (
    <PrincipleSlide
      title="White space shows what belongs together"
      quote="It is really the white that makes the black sing."
      page={72}
      states={["Cramped", "Even", "Golden"]}
      demoLabel="A sign-up form with three fields. In the golden version the gaps measure 16, 26, 42 and 68."
      demo={(applied, state) => {
        const s = layouts[state];
        return (
          <>
            <Box x={X - s.pad} y={s.top} w={WIDTH + s.pad * 2} h={s.height} />
            {s.marks.map(({ y, h }, i) => (
              <g key={i} style={{ opacity: applied ? 1 : 0 }}>
                <Box x={X} y={s.top + y} w={WIDTH} h={h} fill={YELLOW} style={{ opacity: 0.45 }} />
                <Text x={X + WIDTH + s.pad + 24} y={s.top + y + h / 2 + 11} size={30} weight={700}>{h}</Text>
              </g>
            ))}
            <Text x={X} y={s.top + s.title} size={60} weight={700}>Create account</Text>
            {fields.map((label, i) => (
              <g key={label}>
                <Text x={X} y={s.top + s.rows[i].label} size={30}>{label}</Text>
                <Box x={X} y={s.top + s.rows[i].field} w={WIDTH} h={FIELD} stroke="#767676" />
              </g>
            ))}
            <UiButton x={X} y={s.top + s.button} w={WIDTH} h={BUTTON} fill={BLUE}>Sign up</UiButton>
            <Text x={X} y={s.top + s.link} size={30} fill={QUIET}>Have an account? Sign in</Text>
          </>
        );
      }}
    >
      <p>
        Only the gaps change. Even spacing makes one long list. On a golden
        scale, each step is 1.618 times the last: small gaps join a label to
        its field, larger ones separate the fields, and the big title gets the
        most room.
      </p>
    </PrincipleSlide>
  );
}
