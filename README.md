# Design Workshop

Next.js and shadcn/ui app for presenting a design workshop.

    npm run dev    # http://localhost:3100

- `src/content/workshop.ts`: topics and lessons, in order
- `src/slides/`: one file per slide, registered in `index.tsx`
- `src/components/slide-frame.tsx`: the text-and-demo layout with its switch
- `public/design-system.html`: the template participants download, edit and give to an agent. It is standalone, so a change to the style guide must be made both here and in `src/design-system/`
- `.claude/skills/design-system-interview/`: a skill that asks for product, fonts, colors and logo, then writes a finished `design-system.html`. After changing it or the template, run `npm run skill` to refresh its template copy and the download
- `src/design-system/`: the workshop style guide as components; its colors are the `--ds-*` values in `src/app/globals.css`

To add a slide, list the lesson in `workshop.ts`, create its component, and
register it as `"topic-slug/lesson-slug"`. Lessons without a slide show as
"Content to come" on the home page.

Left and right arrows, or a presentation clicker, move between slides.
