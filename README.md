# Smart Picking System

Web application for warehouse picking/inventory flow management with role-based access (`admin`, `employee`).

## Web App

- Public demo: https://devhattrick.github.io/smart-picking/

By default the app runs in demo mode, even if `VITE_API_BASE_URL` is set. Run `npm ci` and `npm run dev`, then choose the admin or employee demo role. No backend or credentials are required. Inventory and history changes reset on reload; the selected role stays active in that tab until logout.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- React Router
- Tailwind CSS
- Recharts
- XLSX (Excel export)

## Connecting to a Backend (Optional)

### 1. Prerequisites

- Node.js `20.19+` (recommended: latest LTS)
- npm `10+`

### 2. Install dependencies

```bash
npm install
```

### 3. Start backend API

From `STDProject/picking-system-api`:

```bash
npm install
npm run dev
```

Backend default URL: `http://localhost:3001`

### 4. Configure frontend API URL

Create `.env` from `.env.example` if you need a different backend URL.

```bash
VITE_PICKING_MODE=api
VITE_API_BASE_URL=http://localhost:3001/api
```

### 5. Run in development

```bash
npm run dev
```

Then open the local URL shown in terminal (usually `http://localhost:5173`).

### 6. Build for production

```bash
npm run build
```

### 7. Preview production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - start dev server
- `npm run build` - build app to `dist/`
- `npm run preview` - preview production build
- `npm run typecheck` - run TypeScript check
- `npm run lint` - run ESLint
