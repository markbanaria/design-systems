export type Lesson = { slug: string; title: string };
export type Topic = { slug: string; title: string; lessons: Lesson[] };

/**
 * The workshop outline. A lesson becomes a link once a slide is registered
 * for it in src/slides/index.tsx.
 */
export const topics: Topic[] = [
  {
    slug: "design-principles",
    title: "Design Principles",
    lessons: [
      { slug: "color", title: "Color" },
      { slug: "typography", title: "Typography" },
      { slug: "white-space", title: "White space" },
      { slug: "hierarchy", title: "Hierarchy" },
      { slug: "grid", title: "Grid" },
      { slug: "golden-ratio", title: "Golden ratio" },
    ],
  },
  {
    slug: "design-systems-with-ai",
    title: "Design Systems with AI",
    lessons: [
      { slug: "colors", title: "Colors" },
      { slug: "typography", title: "Typography" },
      { slug: "fonts", title: "Fonts" },
      { slug: "surfaces", title: "Cards and surfaces" },
      { slug: "buttons", title: "Buttons" },
      { slug: "inputs", title: "Inputs" },
      { slug: "input-types", title: "Input types" },
      { slug: "states", title: "States" },
      { slug: "logo", title: "Logo" },
      { slug: "images", title: "Images" },
      { slug: "layouts", title: "Layouts" },
      { slug: "navigation", title: "Navigation" },
      { slug: "build-yours", title: "Build your design system" },
      { slug: "shadcn", title: "Advanced: shadcn/ui" },
    ],
  },
  {
    slug: "animation",
    title: "Animation",
    lessons: [
      { slug: "transitions", title: "Transitions" },
      { slug: "sticky", title: "Sticky" },
    ],
  },
  {
    slug: "svg-animation",
    title: "SVG Animation",
    lessons: [
      { slug: "draw", title: "Draw a line" },
      { slug: "transform", title: "Turn a part" },
      { slug: "icons", title: "Change an icon" },
      { slug: "follow-a-path", title: "Follow a path" },
      { slug: "loaders", title: "Loaders" },
    ],
  },
  {
    slug: "product-design",
    title: "Product Design",
    lessons: [
      { slug: "research", title: "User and market research" },
      { slug: "personas", title: "Persona" },
      { slug: "user-journeys", title: "User journey and pain points" },
      { slug: "target-journey", title: "Target journey" },
      { slug: "value-proposition", title: "Value proposition" },
      { slug: "big-journeys", title: "Big journeys" },
      { slug: "sitemap", title: "Information architecture: sitemap" },
      { slug: "user-stories", title: "User stories" },
      { slug: "backlog", title: "Backlog" },
    ],
  },
];
