## Commands

Prepare

- `pnpm clean`: Delete installed files
- `pnpm install`: Install dependencies
- `pnpm up --latest --interactive`: Update dependencies
- `pnpm approve-builds`: Approve post-install scripts

Format & Check

- `pnpm format`: Run formatter
- `pnpm lint`: Run linter
- `pnpm typecheck`: Run type checker
- `pnpm build`: Build app

Start

- `pnpm dev`: Run in dev mode
- `pnpm preview`: Run in preview mode

---

## Dependencies

- "@react-pdf/renderer"
- "react" | "react-dom" | "@types/react" | "@types/react-dom"
- "react-i18next" | "i18next" | "i18next-browser-languagedetector"
- "shadcn" | "cn" | "class-variance-authority" | "tw-animate-css" | "@base-ui/react" | "@fontsource-variable/geist" | "lucide-react"
  - "next-themes"
- "tailwindcss" | "@tailwindcss/vite"
- "babel-plugin-react-compiler" | "@babel/core" | "@rolldown/plugin-babel" | "@types/babel\_\_core"
- "eslint" | "@eslint/js" | "globals" | "typescript-eslint" | "typescript"
  - "eslint-config-prettier"
  - "eslint-plugin-check-file"
  - "eslint-plugin-react-hooks"
  - "eslint-plugin-react-refresh"
- "prettier"
  - "prettier-plugin-tailwindcss"
- "typescript" | "@types/node"
- "vite" | "@vitejs/plugin-react"

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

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
