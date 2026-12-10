# Paradise Nursery

A responsive online houseplant shop built with React, Vite, React Router, Redux Toolkit, and custom CSS.

## Features
- Landing page with Paradise Nursery branding and a Get Started button.
- About Us page describing the company.
- Plant catalog with 18 plants in 3 categories (6 plants per category).
- Add-to-cart buttons disable after a product is added.
- Dynamic cart item count in the navigation bar.
- Cart quantity controls, item removal, line totals, and order total.
- Continue Shopping and Coming Soon checkout actions.
- Responsive layout for desktop, tablet, and mobile.

## Tech stack
- React 18
- Vite
- React Router
- Redux Toolkit
- React Redux
- CSS

## Run locally
1. Install Node.js (LTS).
2. Download or clone this repository.
3. Open the project folder in a terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
paradise-nursery/
├── index.html
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── components/
    │   ├── AboutUs.jsx
    │   ├── Navbar.jsx
    │   ├── ProductList.jsx
    │   └── CartItem.jsx
    ├── data/
    │   └── plants.js
    └── redux/
        ├── CartSlice.jsx
        └── store.js
```

## Notes
Plant photographs are loaded from Unsplash image URLs, so an internet connection is required to display them. Checkout is a demonstration feature and does not process payments.
