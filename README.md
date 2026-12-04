# BiteCheck Brisbane

![BiteCheck’s animated homepage hero](./Front-End/src/assets/@readMe/bitecheck-hero.gif)

[Live Demo](https://rotricoo.github.io/Bite-Check-Brisbane/)

BiteCheck Brisbane helps students find affordable places to eat in Brisbane. Each review covers what we ordered, what it cost, and whether we would go back. We built it for a Web Development assessment at Victoria University Brisbane.

## Portfolio demo and original application

Both modes use the same React interface. Choose the demo to explore the review experience or the original application to see how the front end connects to a PHP API and a MySQL database.

**Portfolio demo** · A read-only build for GitHub Pages. The bundled [JSON catalogue](./Front-End/src/data/demoReviews.json) contains eight reviews exported from the original MySQL database. Prices and venue details reflect the original assessment, and some photos are illustrative. You can browse Trending Spots and Student Picks, search, filter, sort and open individual reviews. Admin, contact and newsletter features are disabled in this build.

**Original application** · React requests reviews from the [PHP API](./Back-end/AllReviews.php), which reads them from MySQL. With PHP and MySQL configured, the application also supports contact messages, newsletter sign-ups and admin tools for creating, editing and deleting reviews, including image uploads.

## Run locally

Use Node.js 24 to match the deployment workflow. Run these commands from the repository root to preview the static demo:

```bash
cd Front-End
npm ci
npm run build:demo
npm run preview -- --mode demo
```

Open the preview address printed by Vite, including `/Bite-Check-Brisbane/`. GitHub Pages serves the same build output from `Front-End/dist-demo/`.

For the original front end, run `npm run dev` from `Front-End/` and set `VITE_API_BASE_URL` to your configured PHP API URL. The development default is `http://localhost:8000`. The API requires a MySQL database. The full PHP/MySQL setup has not been verified for this update.

## Tech stack

- [Front end](./Front-End/) · React, Vite, React Router, Sass and ESLint
- [Back end](./Back-end/) · PHP and MySQL

## Team and contributions

**Rodrigo Souza:** Led the front-end work, from designing the interface to building it in React. Helped write and organise the site content, selected imagery for the reviews, and edited visuals using Photoshop and AI-assisted tools. Also worked with Henrique to connect the React interface to the back end.

**Henrique Alves:** Led the back-end development, including the PHP application logic and MySQL database. Helped shape the overall application architecture and contributed to design decisions.

## Image credits

Food and lifestyle photography was sourced from [Unsplash](https://unsplash.com/). Some visual assets were edited in Photoshop or refined with AI-assisted tools.
