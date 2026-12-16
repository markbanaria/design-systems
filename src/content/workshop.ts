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
      { slug: "surfaces", title: "Cards and surfaces" },
      { slug: "buttons", title: "Buttons" },
      { slug: "inputs", title: "Inputs" },
      { slug: "layouts", title: "Layouts" },
      { slug: "navigation", title: "Navigation" },
      { slug: "build-yours", title: "Build your design system" },
    ],
  },
  {
    slug: "product-design",
    title: "Product Design",
    lessons: [
      { slug: "personas", title: "Personas" },
      { slug: "user-journeys", title: "User journeys" },
      { slug: "information-architecture", title: "Information architecture" },
      { slug: "user-stories", title: "User stories" },
      { slug: "backlog", title: "Backlog" },
    ],
  },
];
