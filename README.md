# Netflix Content Analysis Dashboard (1925-2021)

An interactive web dashboard analyzing Netflix's global content catalog: content distribution, growth trends, genres, ratings, and country-level insights. Rebuilt as a React + Recharts web app, based on the original Power BI analysis.

**Live demo:** enable GitHub Pages for this repo (Settings -> Pages -> source: GitHub Actions) and it will auto-deploy on every push to `main`, at `https://jaishakj.github.io/netflix-content-analysis-dashboard/`.

## What's inside

- **KPIs**: total titles, start/end year, movie vs TV show counts
- **Trend analysis**: content added per year, movies vs TV shows growth (2008-2021)
- **Release year distribution**: when catalog content was originally made
- **Content breakdown**: top 10 genres, rating classification
- **Geography**: top 10 directors by credit count, top 10 countries by content production

## Stack

- React 19 + Vite
- Recharts for data visualization
- Data pre-aggregated with pandas from `netflix_titles.csv` into `public/data.json` (no client-side CSV parsing needed)

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Data source & credit

Dataset (`netflix_titles.csv`) and original dashboard concept from [varshni2003/Netflix-Content-Analysis-Dashboard-1925-2021-](https://github.com/varshni2003/Netflix-Content-Analysis-Dashboard-1925-2021-) (Power BI). This repo re-implements the same analysis as an interactive web app.

Built by **Jaishak J** - [jaishakj.github.io](https://jaishakj.github.io/)
