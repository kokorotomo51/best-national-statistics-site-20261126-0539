# NusaData — Portal Statistik Indonesia

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/kokorotomo51/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![make.fun reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/kokorotomo51/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An entry for the [make.fun bounty: Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

NusaData presents Indonesia's published statistics — people, economy, health and schooling — as a working site of plain static files that runs entirely in the browser with no network requests. Every figure names its source and year. The site has seven sections (Overview, Population, Economy, Health, Education, Regions, Sources & methods), a year switch for headline figures, a searchable indicator list, a sortable province table, and charts drawn in the page from the same figures as the tables beside them.

## Layout

- `main.ts` — hand-in program: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library.
- `app/` — the site: `index.html`, `style.css`, `data.js` (figures and sources), `charts.js` (SVG chart builders), `views.js` (page templates), `main.js` (router and controls).
- `screenshots/` — renders of the site running in a browser: desktop overview, desktop economy, desktop regions, and a phone-size overview.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Run it

Serve `app/` with any static server and open `index.html`, for example from inside `app/`:

```sh
python3 -m http.server 8080
```

To build the hand-in output locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
