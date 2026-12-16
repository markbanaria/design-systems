import type { ReactElement } from "react";
import { topics } from "@/content/workshop";
import { StickySlide } from "./motion/sticky";
import { TransitionsSlide } from "./motion/transitions";
import { ColorSlide } from "./principles/color";
import { GoldenRatioSlide } from "./principles/golden-ratio";
import { GridSlide } from "./principles/grid";
import { HierarchySlide } from "./principles/hierarchy";
import { TypographySlide } from "./principles/typography";
import { WhiteSpaceSlide } from "./principles/white-space";
import { BacklogSlide } from "./product/backlog";
import { BigJourneysSlide } from "./product/big-journeys";
import { TargetJourneySlide, UserJourneySlide } from "./product/journeys";
import { PersonaSlide } from "./product/persona";
import { ResearchSlide } from "./product/research";
import { SitemapSlide } from "./product/sitemap";
import { UserStoriesSlide } from "./product/user-stories";
import { ValuePropositionSlide } from "./product/value-proposition";
import { DrawSlide } from "./svg/draw";
import { FollowPathSlide } from "./svg/follow-path";
import { IconsSlide } from "./svg/icons";
import { LoadersSlide } from "./svg/loaders";
import { TransformSlide } from "./svg/transform";
import { BuildYoursSlide } from "./system/build-yours";
import { ButtonsSlide } from "./system/buttons";
import { ColorsSlide } from "./system/colors";
import { FontsSlide } from "./system/fonts";
import { ImagesSlide } from "./system/images";
import { InputTypesSlide } from "./system/input-types";
import { InputsSlide } from "./system/inputs";
import { LayoutsSlide } from "./system/layouts";
import { LogoSlide } from "./system/logo";
import { NavigationSlide } from "./system/navigation";
import { ShadcnSlide } from "./system/shadcn";
import { StatesSlide } from "./system/states";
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
  "design-systems-with-ai/fonts": <FontsSlide />,
  "design-systems-with-ai/surfaces": <SurfacesSlide />,
  "design-systems-with-ai/buttons": <ButtonsSlide />,
  "design-systems-with-ai/inputs": <InputsSlide />,
  "design-systems-with-ai/input-types": <InputTypesSlide />,
  "design-systems-with-ai/states": <StatesSlide />,
  "design-systems-with-ai/logo": <LogoSlide />,
  "design-systems-with-ai/images": <ImagesSlide />,
  "design-systems-with-ai/layouts": <LayoutsSlide />,
  "design-systems-with-ai/navigation": <NavigationSlide />,
  "design-systems-with-ai/build-yours": <BuildYoursSlide />,
  "design-systems-with-ai/shadcn": <ShadcnSlide />,
  "animation/transitions": <TransitionsSlide />,
  "animation/sticky": <StickySlide />,
  "svg-animation/draw": <DrawSlide />,
  "svg-animation/transform": <TransformSlide />,
  "svg-animation/icons": <IconsSlide />,
  "svg-animation/follow-a-path": <FollowPathSlide />,
  "svg-animation/loaders": <LoadersSlide />,
  "product-design/research": <ResearchSlide />,
  "product-design/personas": <PersonaSlide />,
  "product-design/user-journeys": <UserJourneySlide />,
  "product-design/target-journey": <TargetJourneySlide />,
  "product-design/value-proposition": <ValuePropositionSlide />,
  "product-design/big-journeys": <BigJourneysSlide />,
  "product-design/sitemap": <SitemapSlide />,
  "product-design/user-stories": <UserStoriesSlide />,
  "product-design/backlog": <BacklogSlide />,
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
