# Eric Morrow — portfolio

A static portfolio and article archive built with Next.js, with content migrated from the Squarespace export and linked Medium articles.

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

The static site is written to `out/`. GitHub Actions publishes that directory to GitHub Pages when changes are pushed to `main`. The project site is available at <https://ericmorrow.github.io/portfolio/>.

The custom domain is intentionally not configured yet. Update its DNS records when you are ready to move it to GitHub Pages.

The site uses the [Nim](https://github.com/ibelick/nim) template with permission from its author.
