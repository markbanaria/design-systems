import type { ReactElement } from "react";
import { topics } from "@/content/workshop";
import { ColorSlide } from "./principles/color";
import { GoldenRatioSlide } from "./principles/golden-ratio";
import { GridSlide } from "./principles/grid";
import { HierarchySlide } from "./principles/hierarchy";
import { TypographySlide } from "./principles/typography";
import { WhiteSpaceSlide } from "./principles/white-space";
import { BuildYoursSlide } from "./system/build-yours";
import { ButtonsSlide } from "./system/buttons";
import { ColorsSlide } from "./system/colors";
import { InputsSlide } from "./system/inputs";
import { LayoutsSlide } from "./system/layouts";
import { NavigationSlide } from "./system/navigation";
import { SurfacesSlide } from "./system/surfaces";
import { TypeSlide } from "./system/type";

/** Keyed by "topic-slug/lesson-slug" from src/content/workshop.ts. */
const slides: Record<string, ReactElement> = {
  "design-principles/color": <ColorSlide />,
  "design-principles/typography": <TypographySlide />,
  "design-principles/white-space": <WhiteSpaceSlide />,
  "design-principles/hierarchy": <HierarchySlide />,
  "design-principles/grid": <GridSlide />,
  "design-principles/golden-ratio": <GoldenRatioSlide />,
  "design-systems-with-ai/colors": <ColorsSlide />,
  "design-systems-with-ai/typography": <TypeSlide />,
  "design-systems-with-ai/surfaces": <SurfacesSlide />,
  "design-systems-with-ai/buttons": <ButtonsSlide />,
  "design-systems-with-ai/inputs": <InputsSlide />,
  "design-systems-with-ai/layouts": <LayoutsSlide />,
  "design-systems-with-ai/navigation": <NavigationSlide />,
  "design-systems-with-ai/build-yours": <BuildYoursSlide />,
};

export function getSlide(topic: string, lesson: string) {
  return Object.hasOwn(slides, `${topic}/${lesson}`)
    ? slides[`${topic}/${lesson}`]
    : undefined;
}

/** Lessons that have a slide, in outline order. */
export const readyLessons = topics.flatMap((topic) =>
  topic.lessons
    .filter((lesson) => getSlide(topic.slug, lesson.slug))
    .map((lesson) => ({ topic, lesson }))
);
