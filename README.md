![BiteCheck’s animated homepage hero](./Front-End/src/assets/@readMe/bitecheck-hero.gif)
# BiteCheck Brisbane

BiteCheck is a full-stack food review website built to help students find affordable places to eat in Brisbane. Reviews highlight what we ordered, what it cost, and whether we’d go back, with suburb search, price and category filters, and rating-based sorting.

We built BiteCheck for a Web Development assessment at Victoria University Brisbane. The project combines a React front end with a PHP back end and a MySQL database.

## Team and contributions

**Rodrigo Souza:** Led the front-end work, from designing the interface to building it in React. Helped write and organise the site content, selected imagery for the reviews, and edited visuals using Photoshop and AI-assisted tools. Also worked with Henrique to connect the React interface to the back end.

**Henrique Alves:** Led the back-end development, including the PHP application logic and MySQL database. Helped shape the overall application architecture and contributed to design decisions.

## Features

- Browse Brisbane food reviews, trending spots and student picks.
- Filter by category, price or cuisine, search by suburb and sort by rating or date.
- Read individual reviews, sign up for the newsletter or send a contact message.
- Create, edit and delete reviews through the admin panel, with support for image uploads.

## Tech stack

| Front end | Back end |
| --- | --- |
| React, Vite, React Router, Sass, ESLint | PHP, MySQL |

The React interface lives in `Front-End/`. The PHP API lives in `Back-end/`, and uploaded review images are stored in `Back-end/uploads/reviews/`.

## Demo status

The original PHP host is offline. The static portfolio build is prepared for GitHub Pages under `/Bite-Check-Brisbane/`.

| Mode | Review source | Available features |
| --- | --- | --- |
| Static demo | Four fictional reviews in `Front-End/src/data/demoReviews.json` | Home, trending spots, student picks, search, filters, sorting and review details. Contact, newsletter and admin are disabled. |
| Original application | PHP API and MySQL | The same browsing screens, plus newsletter subscriptions, contact messages and admin tools when the backend and database are configured. |

From `Front-End/`, run `npm ci`. Use `npm run build:demo` followed by `npm run preview -- --mode demo` and open `/Bite-Check-Brisbane/` on the preview server. Demo links use a hash, so a direct link such as `/Bite-Check-Brisbane/#/reviews/laneway-rice-kitchen` survives a reload on static hosting. Only the contents of `Front-End/dist-demo/` belong on Pages.

For the original application, use `npm run dev` or `npm run build`. This mode uses BrowserRouter and reads reviews from `AllReviews.php` at `VITE_API_BASE_URL` (default `http://localhost:8000`). It requires a configured PHP server and MySQL database. The full PHP/MySQL flow has not been verified for this change.

## Image credits

Food and lifestyle photography was sourced from [Unsplash](https://unsplash.com/). Some visual assets were edited in Photoshop or refined with AI-assisted tools.
