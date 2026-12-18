# InfivioSolutions Official Website

Premium, futuristic, fully responsive company website for **InfivioSolutions**.

**Tagline:** Imagine. Innovate. Infivio.  
**Domain:** [https://infiviosolutions.com/](https://infiviosolutions.com/)

This project is a static React frontend. It does not use a Node.js backend, Express server, database, or server-side rendering. It is built to be hosted free on **GitHub Pages** and deployed automatically with **GitHub Actions**.

## Project overview

The website includes:

- Sticky responsive navigation and a working mobile menu
- Hero section, company statistics, products, services, about, process, CTA, and footer
- Product pages for Dukoon Dost AI, FixWalay, and upcoming products
- Smooth scrolling, working CTA buttons, and clickable product cards
- SEO metadata, custom favicon, and a custom 404 page
- GitHub Pages base-path configuration and automatic deployment

Company statistics on the homepage are **editable placeholders**. Update them in `src/data/content.js` with verified figures before presenting them as confirmed achievements.

## Technology stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- HTML5 and CSS3
- React Router (client-side routing only)

## Project structure

```text
src/
  components/
    Navbar.jsx
    Hero.jsx
    Products.jsx
    Services.jsx
    About.jsx
    Process.jsx
    CTA.jsx
    Footer.jsx
  assets/
  pages/
  config/
  data/
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
.github/
  workflows/
    deploy.yml
```

Editable content lives in:

- `src/config/site.js` — company name, domain, email, address, SEO text
- `src/data/content.js` — stats, products, services, process, about copy

## Local installation

1. Install [Node.js](https://nodejs.org/) 20 or newer.
2. Open a terminal in this project folder.
3. Install dependencies:

```bash
npm install
```

## How to run locally

```bash
npm run dev
```

Then open the local URL shown in the terminal, usually `http://localhost:5173`.

## How to build

```bash
npm run build
```

The production files are written to `dist/`. To preview that build locally:

```bash
npm run preview
```

## GitHub Pages base path

The live site is served from the domain root, [https://infiviosolutions.com/](https://infiviosolutions.com/).

This project resolves the base path in `vite.config.js`:

- Local development and local builds use `/`
- GitHub Actions sets `VITE_BASE_PATH=/` so assets load from the custom domain

Do not hardcode `/favicon.svg`-style asset URLs in React components. Use `asset()` from `src/config/site.js` or imported files so paths stay compatible with GitHub Pages.

## How to create a GitHub repository

1. Sign in to [GitHub](https://github.com).
2. Click **New repository**.
3. Name it, for example `InfivioSolutions`.
4. Keep it public if you want free GitHub Pages hosting on a personal account.
5. Do **not** add a README, `.gitignore`, or license if this folder already contains those files.
6. Create the repository and copy its URL.

## How to push the project to GitHub

From the project folder:

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with your repository URL, for example:

```text
https://github.com/YOUR-USERNAME/InfivioSolutions.git
```

## How to enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. If GitHub asks you to approve the Pages environment, approve it.

The first deployment starts after the workflow runs on `main`.

## How automatic deployment works

The workflow file is `.github/workflows/deploy.yml`.

On every push to `main`, GitHub Actions:

1. Checks out the repository
2. Installs dependencies with `npm ci`
3. Sets the Vite base path for GitHub Pages
4. Builds the React app
5. Copies `index.html` to `404.html` so client-side routes work
6. Uploads the `dist` folder as a Pages artifact
7. Deploys that artifact with the official GitHub Pages actions

Required workflow permissions are already set:

- `contents: read`
- `pages: write`
- `id-token: write`

After a successful run, the site is published for `infiviosolutions.com`.

## How to connect infiviosolutions.com

1. In the repository, go to **Settings → Pages**.
2. Under **Custom domain**, enter `infiviosolutions.com` and save.
3. At your DNS provider, add these records. Remove any other `A` or `AAAA` records on the same name first.

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `arbabmehmooddeveloper.github.io` |

4. Enable **Enforce HTTPS** after GitHub shows the domain as verified.

DNS can take up to 24 hours. The `CNAME` points at the GitHub account, `arbabmehmooddeveloper.github.io`, not the repository name.

## How to update the website

1. Edit the React components or the content files.
2. Test locally with `npm run dev`.
3. Build once with `npm run build` to confirm there are no errors.
4. Commit and push to `main`:

```bash
git add .
git commit -m "Update website content"
git push
```

GitHub Actions rebuilds and republishes the site automatically.

## Contact form

The contact form is static. It opens the visitor's email app with `mailto:` and does not require a backend. Update the email and office address in `src/config/site.js`.

## License

© InfivioSolutions. All rights reserved.
