# Library E-Commerce — Unified FES Project (Modules 3–6)

One cohesive project for the FES **Library** bookstore. The latest version (Module 6 React app) lives right at the root, so opening this folder in VS Code shows every essential file. The earlier vanilla HTML/CSS/JS stages are kept in Git history and can be viewed anytime (see below).

## Open & run

1. Open this folder in **VS Code** (`File → Open Folder…`).
2. If VS Code suggests the recommended extensions, click **Install** (Prettier, ESLint, ES7+ React snippets, Auto Rename Tag, Path Intellisense, Live Server).
3. In the terminal:

```bash
npm install
npm run dev        # Vite dev server → http://localhost:5173
```

Other scripts: `npm run build` (production build into `dist/`), `npm run preview` (serve the build), `npm run lint` (oxlint).

## What's built in

- **Module 3 — Static responsive HTML & CSS storefront:** navbar with mobile menu, Hero/Landing, Highlights, Featured & Latest Books, Explore More Books, Footer; wave dividers, center-out nav underlines, responsive desktop/tablet/phone layout. Its styles and assets carry forward into the React app.
- **Module 4:** pure JavaScript Mastery — the curriculum has no E-Commerce build in Module 4.
- **Module 5 — Dynamic JavaScript books catalog:** `/books` page rendering the catalog from data, full/half star ratings, sale prices, loading state, and sorting (Price Low→High, Price High→Low, Rating).
- **Module 6 — React (Vite + React 19 + react-router-dom v6):** routes `/`, `/books`, `/books/:id`, `/cart`; nav with live cart count badge and mobile drawer; book detail with Add to Cart → Checkout and 4 Recommended books; cart with live quantity, Remove, Subtotal / 10% Tax / Total and empty-cart state; image loading skeletons.

## View the earlier stages

```bash
git checkout module-3-html-css          # Module 3 static HTML/CSS storefront
git checkout module-5-js-dynamic-books  # Module 5 dynamic JS books & sorting
git checkout main                       # back to the Module 6 React app
```

On the vanilla stages, open `index.html` with VS Code **Live Server**. (Tags `module-3`, `module-5`, and `module-6` mark each stage too.)
