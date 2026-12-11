# @utrecht/design-tokens

## 8.3.0

### Minor Changes

- 687a9e2: Add tokens for forms of Open Forms:
  
  - `of.form-field-container.gap` (`12px`) for the space between the form fields. Without it, Open Forms uses its default gap of `24px`.
  - `of.tooltip.font-size` (`14px`), so the tooltip text is smaller than the label. Without it, the tooltip inherits the font size of the label (`16px`).

### Patch Changes

- b776c6e: Remove the empty `utrecht.search-bar.input.border-bottom-width` token from the theme.

## 8.2.0

### Minor Changes

- 2974be7: Form labels and table headers use the semibold font weight (600) instead of bold (700): `utrecht.form-label.font-weight`, `utrecht.table.header.font-weight` and `utrecht.table.header-cell.font-weight` are now `utrecht.typography.weight-scale.semibold.font-weight`. Before, `utrecht.table.header-cell.font-weight` had no value, so header cells used the `bold` fallback of the Table component.

## 8.1.0

### Minor Changes

- e03d69c: Form controls have a 2px border on all sides. `utrecht.form-control.border-width` is now `utrecht.border-width.md` (2px) instead of `utrecht.border-width.sm` (1px), and the 3px `utrecht.textbox.border-bottom-width`, `utrecht.textarea.border-bottom-width`, `utrecht.textarea.border-block-end-width` and `utrecht.select.border-block-end-width` values are removed, so the bottom border has the same width as the other sides.
- 3d63010: Add design tokens for the Open Forms formio-renderer: `of.tooltip`, `of.upload-input`, `of.file-upload`, `of.floating-widget`, `of.utrecht-form-field` and `of.utrecht-form-fieldset`. Add the `utrecht.open-forms-container` tokens for the icon size, calendar button font weight, form navigation spacing and error message spacing.

## 8.0.0

### Major Changes

- 7908b7a: Removed `utrecht.unordered-list.nested.padding-inline-start` token. The `nested` token of the UnorderedList became redundant after refactoring the component. The nested lists now have the correct spacing without using the token.

## 7.0.0

### Major Changes

- 07ba0e8: Add the Contact Card component, with `heading`, `subtitle` and `sections` support, a responsive grid layout based on `@utrecht/grid-css`, and design tokens for background, padding, separator, subtitle, phone number and grid spacing.

### Minor Changes

- dbf713c: Wire the existing `utrecht.accordion.button.border-radius` token. The token was declared in the Accordion schema (`figma-implementation: true`) but had no value and was never applied, so the accordion button's radius was locked to the global `--utrecht-button-border-radius` with no way to set it separately. In themes with a non-zero button radius, that rounding showed on the subtle button's hover and focus background across the full-width row. The token now controls the button radius and defaults to the button radius, so the default appearance is unchanged while themes can give the accordion button its own radius.
- d2d0613: Add `utrecht.accordion.button.font-family`, `font-size`, `font-weight` and `line-height` design tokens and apply them on the Accordion button. This lets the button text be themed independently, for example to align it with Heading styling, as requested in #2719. The tokens default to the Button typography, so the default appearance is unchanged.
- 1cd7ee3: Add design tokens for `utrecht.note`.

### Patch Changes

- 9101272: Add `utrecht.checkbox.checked.hover`, `utrecht.checkbox.checked.active`, `utrecht.checkbox.indeterminate.hover` and `utrecht.checkbox.indeterminate.active` design tokens (each with `background-color`, `border-color`, `border-width` and `color`) and apply them on the custom checkbox, so the checked and indeterminate states can be themed for hover and active interaction, as requested in #2716. The tokens are empty by default and fall back to the existing checked and indeterminate tokens, so the default appearance is unchanged. Disabled checkboxes keep precedence over hover and active.

  Each new state also gets a matching modifier class (`utrecht-checkbox--checked-hover`, `utrecht-checkbox--checked-active`, `utrecht-checkbox--indeterminate-hover` and `utrecht-checkbox--indeterminate-active`), to be combined with `utrecht-checkbox--checked` or `utrecht-checkbox--indeterminate`, so the checked and indeterminate hover and active states can also be rendered without user interaction.

- 19157c9: Add `utrecht.textarea.hover.background-color`, `utrecht.textarea.hover.border-color` and `utrecht.textarea.hover.color` design tokens and apply them on the Textarea `:hover` state, as requested in #2716 for all form controls. The tokens are empty by default and fall back to the existing Textarea and Form Control tokens, so the default appearance is unchanged. Disabled and read-only states keep precedence over hover.
- ba68e91: Add `utrecht.textbox.hover.background-color`, `utrecht.textbox.hover.border-color` and `utrecht.textbox.hover.color` design tokens and apply them on the Textbox `:hover` state, as requested in #2716 for all form controls. The tokens are empty by default and fall back to the existing Textbox and Form Control tokens, so the default appearance is unchanged. Disabled and read-only states keep precedence over hover.

## 6.2.1

### Patch Changes

- 0f759fc: Ensure package is published with provenance

## 6.2.0

### Minor Changes

- 4140e7c: Specify Nav Bar background color.

## 6.1.1

### Patch Changes

- 57dee78: Specify background color for Navigation Bar to support sticky positioning.

## 6.1.0

### Minor Changes

- ef2fc90: Added ability to change markers of nested unordered lists. Refactored spacing on unordered lists (including nested).

## 6.0.0

### Major Changes

- eabbf23: Publish `tokens.json` in DTCG format: `$value` instead of `value`, standard `$type`, etcetera.

## 5.1.1

### Patch Changes

- 7e89444: Switch from `hsla()` and `rgba()` to modern syntax to include alpha in `hsl()` and `rgb()`.

## 5.1.0

### Minor Changes

- cd0d8e6: Add design tokens for Root component, copied from Body component.

## 5.0.3

### Patch Changes

- e89c1d2: Use `font-size-adjust: 0.54` for Root.

## 5.0.2

### Patch Changes

- 157d561: Corrected the typography token values and the heading token values to make the headings visually distinctive.

## 5.0.1

### Patch Changes

- 341a0b7: Aligned the `margin-block-start` of flo-decision widget with the Figame design

## 5.0.0

### Major Changes

- edac79f: - badge-status is no longer styled through common badge tokens but has its own set of tokens
  - badge-status has been renamed to status-badge, use @utrecht/status-badge-css instead of @utrecht/badge-status-css

### Patch Changes

- 0fcdfbf: Fix the mixins for link focus and focus-visible states in the navigation component to correctly reference the design tokens for background colors and text decorations.

## 4.2.0

### Minor Changes

- f02b554: Corrected several spacing token values and metadata in the Breadcrumb Navigation and Rich Text components.
- 55988ac: Add hover, focus, and active state tokens for Utrecht navigation toggle button

## 4.1.1

### Patch Changes

- e7b59b3: Color changed hr
- 951bb2c: Align the flo-legal style with Figma
- fd2db7b: Update the button `font-weight` from 700 to 600 (semibold)

## 4.1.0

### Minor Changes

- 3a99ec0: Add **Grid** component (CSS and React) to NL Design Systeem.

  - Introduced `@utrecht/grid-css` with responsive grid SCSS mixins and tokens
  - Added `@utrecht/grid-react` with `<Grid>` and `<GridCell>` components
  - Added grid-related design tokens for breakpoints, spacing, and columns
  - Integrated grid styles into `@utrecht/component-library-css`
  - Added Storybook stories demonstrating responsive layouts, spacing, and alignment

## 4.0.0

### Major Changes

- cce8496: Major update to typography:

  - Replace font family with Noto Sans Variable
  - Add font-weight: 600 (semi-bold) variant
  - Update design token documentation

### Patch Changes

- 9b3cb1e: Release with npm provenance.

## 3.4.1

### Patch Changes

- 4783080: Changed the background-color of the `link-social` component from `utrecht.color.red.40` to `utrecht.color.blue.35`

## 3.4.0

### Minor Changes

- f7e5550: Add Navigation-css component with mobile drawer support

## 3.3.0

### Minor Changes

- f877f78: Initial version of the Tooltip component.

## 3.2.0

### Minor Changes

- cbb98e9: Add `utrecht.breadcrumb-nav.item.first.padding-inline-start` token.

  Use this token to align the content of the first link with the other content, by setting it to `0`.

## 3.1.0

### Minor Changes

- c7fa442: Add the card design tokens

## 3.0.0

### Major Changes

- 5902c57: Remove deprecated `utrecht-accordion__button--utrecht` class. It has been fully removed in this release.

### Minor Changes

- 7a3b28b: Add the new Accordion style design tokens

## 2.5.1

### Patch Changes

- 965bf7d: Update Backdrop background-color value

## 2.5.0

### Minor Changes

- 882e10d: Add design tokens for `body`, `nav-bar`, `page-body`, `page-footer`, `page-header` and `root`.
- 3bc0dd6: Add some design tokens for the Signalen application.

## 2.4.0

### Minor Changes

- 6ce885b: Add design tokens for NL Design System Candidate components:

  - `nl-code-block…`
  - `nl-data-badge`
  - `nl-heading`
  - `nl-mark`
  - `nl-number-badge`
  - `nl-paragraph`
  - `nl-skip-link`

## 2.3.0

### Minor Changes

- b2cb0fa: Add `list.mjs` and `list.d.mts` to the design tokens package.

## 2.2.0

### Minor Changes

- fb0a096: Add `utrecht-theme--viewport-scale` class name to `dist/index.css` for responsive scales.

## 2.1.1

### Patch Changes

- 7fc1efc: Fix `propery.css` output. (The file was empty.)
- 7fc1efc: No longer include `::backdrop` selectors, those are no longer needed in evergreen browsers.'
- 3185cc0: Convert all `px` `font-size` design tokens to `rem`.

## 2.1.0

### Minor Changes

- 7b8ebea: Add design tokens with styling for the new `ok` and `error` variants of the Spotlight Section component.

## 2.0.0

### Major Changes

- ecf877a: Refactor the Alert component for more consistent token names and use flex instead of grid layout. Adding support for content and message sections.

  - Rename `utrecht.alert.icon.gap` to `utrecht.alert.column-gap`
  - Add `utrecht.alert.message.row-gap` token
  - Add `utrecht.alert.content.row-gap` token
  - Add `utrecht.alert.icon.size` token
  - Add `utrecht.alert.icon.inset-block-start` token
  - Add `utrecht-alert__content` class
  - Change implementation of layout from grid to flex

## 1.1.0

### Minor Changes

- 5889d80: Add CSS theme file that works with Prince XML: `dist/theme-prince-xml.css`. In the future this file will be removed when we can exclude the `::backdrop` selector from the theme selector.'

## 1.0.0

### Major Changes

- 14c8559: Replace `utrecht.link-list.item.margin-block-start` design token with `utrecht.link-list.row-gap`.
- bd0514c: Rename tokens in the Link list component, because they should be on `link` instead of on `item`. "Item" currently only exists in CSS, but is not necessary to build the Link list in Figma.

  - Rename `utrecht.link-list.item.font-weight` to `utrecht.link-list.link.font-weight`.
  - Rename `utrecht.link-list.item.column-gap` to `utrecht.link-list.link.column-gap`.

### Minor Changes

- e2b188d: Add design token to Link list component: `utrecht.link-list.link.text-decoration`, so you can enable or disable the underline. By default the links have no underline.
