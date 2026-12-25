# Smart Picking Demo

Run the React/Vite demo locally:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No backend, environment variables, or credentials are required.

- Choose **ทดลองเป็นแอดมิน** to manage products and try inbound, outbound, dashboard, and history.
- Choose **ทดลองเป็นพนักงาน** to try the same warehouse workflows without product management. Use the logout button to switch roles.

The demo starts with synthetic inventory and history. Changes stay in the current tab and are reset on reload. The selected role survives reload in that tab until logout.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

### **VScode & Extension**
