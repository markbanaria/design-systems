---
name: design-system-interview
description: Interviews the user about their product, fonts, colors and logo, then writes a ready-to-use design-system.html with rules first and a visual showcase second. Use when the user wants to create, set up, customize or rebrand a design system or style guide, or asks to choose fonts and colors for a product.
---

# Design system interview

Interview the user, then turn `template.html` (in this skill's folder) into
their `design-system.html`. The template already holds the layout, type sizes,
component rules and showcase. The interview only decides the product details,
the fonts, the colors and the logo.

## 1. Interview

Ask one question at a time and wait for each answer. Use the
question tool if you have one (AskUserQuestion in Claude Code); otherwise ask
in chat. Skip anything the user has already told you. If they have no
preference, pick the recommended option and say so.

1. **Product.** What is it called, what does it do, and who uses it? This is an
   open question, so ask it in chat.
2. **Body font.** Which typeface do you want for body text? Offer:
   - Helvetica: neutral, no download (recommended)
   - The device's own system font: familiar, no download
   - Inter: designed for screens, loads from Google Fonts
   - Their own: ask for the name and a stylesheet URL with weights 400 and 700.
     If there is no URL, use the name alone and warn that it only shows on
     devices with the font installed.
3. **Accent and mono fonts.** Do you want an accent font for large headers?
   Recommend none to start with. If they want one, suggest two or three from
   Google Fonts that clearly contrast with the body font, such as a serif with a
   sans. Google Fonts are free for commercial use. Keep the template's mono font
   unless they ask for another.
4. **Action color.** Which color should buttons and links use? Ask for a brand
   color or hex code first. If they have none, suggest three hex codes that
   suit the product, with a few words on each.
5. **Neutrals.** Keep black text, `#FAFAFA` gray boxes and `#DCDCDC` borders, or
   change them? Recommend keeping them. Ask for specific values only if they
   want a change. The background is always white.
6. **Logo.** Do you have a logo icon as an SVG file? If not, keep the placeholder
   square and remind them to replace it.

Do not ask about anything else. In particular, button hover is fixed: the
background gets darker and nothing else changes.

## 2. Check the colors

Calculate WCAG contrast ratios with a short script. Do not estimate them.

| Pair | Minimum |
|---|---|
| `--color-on-action` on `--color-action` (solid buttons) | 4.5:1 |
| `--color-on-action` on `--color-action` darkened 20% with black (solid hover) | 4.5:1 |
| `--color-action` on `--color-background` (outline buttons) | 4.5:1 |
| `--color-action` on `--color-background` darkened 8% with black (outline hover) | 4.5:1 |
| `--color-text` on `--color-background` and on `--color-gray-box` | 7:1 |
| `--color-disabled-text` on `--color-gray-box` | 4.5:1 |

For each candidate action color, set `--color-on-action` to white or black,
whichever has more contrast, then check every row.

If the color fails, say which use fails and show the ratio, for example "too
pale for outline button text, 2.8:1". Offer the nearest shade that passes every
row: mix the color with black in 1% steps until it does. Let the user decide. If
they keep the failing color, use it and mention it in your summary.

## 3. Write the file

Copy `template.html` to `design-system.html` in the user's current folder. If
that file already exists, ask before replacing it. Then edit the copy:

- Replace every `[bracketed]` placeholder: the page title, the heading and the
  description line. In the "FOR PEOPLE" comment, remove the mention of brackets.
- Change values only in the `<style id="tokens">` block. The rules and showcase
  read from it, so never write a hex code or font name anywhere else, except in
  the font link below.
- For `--font`, put the chosen font first and end with `sans-serif` or `serif`.
  For the system font use `system-ui, sans-serif`.
- Set `--font-accent` only if they chose an accent font; otherwise leave it as
  `var(--font)`. If the accent font has no bold, load weight 400 only and set
  `font-weight: 400` on the five `.banner-*` and `.header-*` classes.
- For a logo icon, replace the contents and `viewBox` of `<symbol
  id="logo-mark">`. Remove scripts, styles, ids and fixed fills so it takes one
  color. If the artwork needs several colors to be recognizable, tell the user
  that the black and reverse versions need a one-color drawing.
- For a hosted font, add its stylesheet link just before `<style id="tokens">`,
  with weights 400 and 700 only. For Google Fonts:
  `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap">`
- If the neutrals changed, update any rule or showcase text that names a color
  in words, such as "gray text" or "always black".

Leave the type sizes, spacing, components and all other rules as they are. Keep
the sample content in the showcase too, such as "Maya Okafor": it only
demonstrates the components. Tell the user this is deliberate.

## 4. Verify and hand over

- None of these remain: `[Product name]`, `[What the product does]`,
  `[the people who use it]`.
- The token block holds the agreed values, and `--color-on-action` is readable.
- The hover, focus and disabled rules and styles are still there.

Tell the user where the file is, list the chosen fonts and colors with their
contrast ratios, and note anything they should revisit. Suggest opening the
file in a browser, then giving it to an agent with: "Read design-system.html,
follow its rules, and build a [page]."
