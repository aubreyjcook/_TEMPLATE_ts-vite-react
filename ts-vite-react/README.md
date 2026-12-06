# React + TypeScript + Vite + Tailwind CSS

This template provides a minimal setup to get React working in Vite with HMR, Tailwind CSS, and some Oxlint rules.

## Tailwind CSS

Styling is done with [Tailwind CSS](https://tailwindcss.com/) v4 through the official [`@tailwindcss/vite`](https://tailwindcss.com/docs/installation/using-vite) plugin, so no PostCSS config is needed. Fonts are defined under `@theme` in [`src/index.css`](src/index.css), and utility classes are used directly in the components. Dark mode follows the system preference via Tailwind's `dark:` variant.

## Layout skeleton

The app ships with a minimalist website shell you can build on:

- [`src/components/Header.tsx`](src/components/Header.tsx) — sticky header with a responsive nav that collapses to a toggle menu on small screens
- [`src/components/Footer.tsx`](src/components/Footer.tsx) — footer with placeholder links
- [`src/App.tsx`](src/App.tsx) — page sections (hero, features, about, contact) assembled with Tailwind utilities

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
