# noir-ui — AI Agent Design & Component Contract

When building or updating UI in any product that consumes `noir-ui` (e.g. **NoirStash**, **Discipline Trader**):

1. **Single Visual Source of Truth**:
   - Never hardcode one-off hex colors or custom button/input/modal/table styles inside product apps.
   - Always use `--noir-*` semantic tokens (`--noir-bg-canvas`, `--noir-bg-surface`, `--noir-bg-elevated`, `--noir-bg-inset`, `--noir-border`, `--noir-border-strong`, `--noir-text`, `--noir-text-secondary`, `--noir-text-muted`, `--noir-accent`, `--noir-danger`, `--noir-warn`, `--noir-info`).
2. **Reuse Primitives First**:
   - Use components from `@noir-ui/svelte` (Svelte 5 apps) or `@noir-ui/react` (React 19 apps) — or `.n-*` classes from `@noir-ui/css` in standalone HTML tools.
   - If a reusable primitive or visual refinement is needed across products, add/update it in `D:\projects\noir-ui\packages\css\components.css` and the thin wrappers, not ad-hoc inside an app.
3. **Keep Domain Widgets in Product Apps**:
   - Do NOT put product-specific features (e.g., trading charts, knowledge graphs, file explorers, media players) into `noir-ui`.
   - Product-specific art direction belongs ONLY in the product's theme token override block (`--noir-*`), not in forked component internals.
4. **SaaS Craft Standards**:
   - Tabular numerals (`font-variant-numeric: tabular-nums`) for all financial values, sizes, timestamps, and counters.
   - 1px hairline borders define hierarchy; shadows are reserved strictly for floating layers (dialogs, popovers, menus, toasts).
   - Every interactive control must retain clear `:focus-visible` ring, disabled state, and keyboard accessibility (Escape to close overlays, Enter/Space activation).
   - Never use pure `#000000` canvas, neon rainbow gradients, or decorative animations without functional meaning.
