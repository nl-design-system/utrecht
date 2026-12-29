---
"@utrecht/unordered-list-css": minor
"@utrecht/ordered-list-css": minor
"@utrecht/html-content-css": minor
"@utrecht/design-tokens": minor
---

A list inside a list item uses new design tokens for its margin: `--utrecht-unordered-list-nested-margin-block-start` and `--utrecht-unordered-list-nested-margin-block-end`, and the same for ordered list. Without a value they are `0`, so a nested list no longer gets the margin of a list between paragraphs. This also applies to lists inside `.utrecht-html`.

Existing nested lists get less space around them. To keep more space, give the new tokens a value in your theme.
