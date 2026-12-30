---

name: shadcn
description: Add a UI component that @lanzark/nimbus-ui does not have. Use when building UI that needs a piece not in the nimbus-ui README.
---

1. First use `@lanzark/nimbus-ui`: its README (`node_modules/@lanzark/nimbus-ui/README.md`) lists every
   component. Buttons, fields, selects, tables, dialogs, menus, tabs and the page frame are there.
2. Only for what it does not have, find the component: https://ui.shadcn.com/docs/components
3. Install it: `npx shadcn@latest add <name>`. Never write it by hand. It takes the app's theme.
4. Import it: `import { Calendar } from "@/components/ui/calendar"`
