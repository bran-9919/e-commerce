# Library E-Commerce — Unified FES Project (Modules 3–6)

One cohesive project for the FES **Library** bookstore. The latest version (Module 6 React app, aligned with the FES Module 6 standards) lives right at the root, so opening this folder in VS Code shows every essential file. The earlier vanilla HTML/CSS/JS stages are kept in Git history and can be viewed anytime (see below).

## Open & run

1. Open this folder in **VS Code** (`File → Open Folder…`).
2. If VS Code suggests the recommended extensions, click **Install** (Prettier, ESLint, ES7+ React snippets, Auto Rename Tag, Path Intellisense, Live Server).
3. In the terminal:

```bash
npm install
npm run dev        # Vite dev server → http://localhost:5173
```

Other scripts: `npm run build` (production build into `dist/`), `npm run preview` (serve the build), `npm run lint` (oxlint).

## Project structure (Module 6)

```
├── index.html
├── package.json
├── vite.config.js
├── vercel.json              # SPA rewrite so direct URLs like /books/1 or /cart work on Vercel
├── public/favicon.svg
└── src/
    ├── main.jsx             # entry; registers Font Awesome icons with library.add(...)
    ├── App.jsx              # BrowserRouter as Router, Routes, cart state (addToCart, changeQuantity, removeItem, numberOfItems)
    ├── data.js              # book catalog
    ├── index.css
    ├── assets/              # logo, hero illustration, book covers, empty cart image
    ├── pages/
    │   ├── Home.jsx
    │   ├── Books.jsx
    │   ├── BookInfo.jsx
    │   └── Cart.jsx
    └── components/
        ├── Nav.jsx
        ├── Landing.jsx
        ├── Highlights.jsx
        ├── Featured.jsx
        ├── Discounted.jsx
        ├── Explore.jsx
        ├── Footer.jsx
        ├── ScrollToTop.jsx
        └── ui/
            ├── Book.jsx     # cover loading skeleton (new Image() + useEffect + mountedRef)
            ├── Highlight.jsx
            ├── Price.jsx
            └── Rating.jsx
```

## What's built in

- **Module 3 — Static responsive HTML & CSS storefront:** navbar with mobile menu, Hero/Landing, Highlights, Featured & Latest Books, Explore More Books, Footer; wave dividers, center-out nav underlines, responsive desktop/tablet/phone layout. Its styles carry forward into the React app.
- **Module 4:** pure JavaScript Mastery — the curriculum has no E-Commerce build in Module 4.
- **Module 5 — Dynamic JavaScript books catalog:** `/books` page rendering the catalog from data, full/half star ratings, sale prices, loading state, and sorting (Price Low→High, Price High→Low, Rating).
- **Module 6 — React (Vite + React 19 + react-router-dom v6 + Font Awesome React):** routes `/`, `/books`, `/books/:id`, `/cart`; nav with live cart count badge and mobile drawer (`menu--open`); book detail with Add to cart → Checkout and 4 Recommended books; cart with live quantity, Remove, Subtotal / 10% Tax / Total and empty-cart state; image loading skeletons.

## Deploy (GitHub Pages)

The production build is served at [https://bran-9919.github.io/e-commerce/](https://bran-9919.github.io/e-commerce/). Vite `base` is `/e-commerce/` for `npm run build` and `npm run preview`; local `npm run dev` still uses `/`.

`.github/workflows/deploy.yml` builds on pushes to `main` (and `workflow_dispatch`) and publishes `dist/` with the official GitHub Pages Actions. After merging, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** (instead of “Deploy from a branch”) so Pages serves the compiled bundle rather than the raw source `index.html`.

The build also writes `dist/404.html` (a copy of `index.html`) so direct visits and refreshes on `/e-commerce/books`, `/e-commerce/books/1`, and `/e-commerce/cart` load the SPA.

## Deploy (Vercel)

`vercel.json` rewrites every path to `index.html`, so opening `/books/1` or `/cart` directly works after deployment. Push to GitHub, import the repo in Vercel, and deploy (build command `npm run build`, output `dist`).

## View the earlier stages

```bash
git checkout module-3-html-css          # Module 3 static HTML/CSS storefront
git checkout module-5-js-dynamic-books  # Module 5 dynamic JS books & sorting
git checkout main                       # back to the Module 6 React app
```

On the vanilla stages, open `index.html` with VS Code **Live Server**. (Tags `module-3`, `module-5`, and `module-6` mark each stage too.)
