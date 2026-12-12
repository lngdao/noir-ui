# noir-ui

Framework-agnostic Noir design system & UI component library for **Svelte 5**, **React 19**, and **pure CSS**.

## Unified Exports (`@lngdao/noir-ui`)

One package, one version, tree-shakeable subpath exports:

```ts
// Svelte 5
import '@lngdao/noir-ui/tokens.css';
import '@lngdao/noir-ui/components.css';
import { Button, Sidebar, Tabs, DatePicker, CommandPalette } from '@lngdao/noir-ui/svelte';
```

```css
/* React 19 + Tailwind CSS v4 */
@import "tailwindcss";
@import "@lngdao/noir-ui/tokens.css";
@import "@lngdao/noir-ui/tailwind.css";
@import "@lngdao/noir-ui/components.css";
```

```tsx
import { Button, Sidebar, Tabs, DatePicker, HighlightText } from '@lngdao/noir-ui/react';
```

## Customization Axes

1. **Noir City Presets (`data-noir-theme`)**: `paris` (default) · `kyoto` · `zurich` · `tokyo` · `vienna` · `oslo` (light) — or define your own `--noir-*` override block per product.
2. **Radius Profile (`data-noir-radius`)**: `soft` · `refined` · `sharp`.
3. **Density (`data-noir-density`)**: `comfortable` · `compact`.

## 26 Primitives

`Badge` · `Breadcrumb` · `Button` · `ButtonGroup` · `Card` · `Checkbox` · `Collapsible` · `CommandPalette` · `DatePicker` · `Dialog` · `Dropdown` · `EmptyState` · `HighlightText` · `Input` · `Kbd` · `Pagination` · `Popover` · `Select` · `Sidebar` · `Skeleton` · `StatCard` · `Switch` · `Table` · `Tabs` · `TagInput` · `Toast` · `Toolbar` · `Tooltip`

## Local Gallery & Vercel Deploy

```sh
npm install
npm run dev    # http://127.0.0.1:5180
npm run check
npm run build  # outputs playground/dist (configured in vercel.json)
```
