# Elena Woiciechowska — portfolio

A static portfolio built with Next.js, featuring Elena's user research experience and case studies.

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

The static site is written to `out/`. GitHub Actions publishes that directory to GitHub Pages when changes are pushed to `main`. The current project site URL is <https://ericmorrow.github.io/ElenaPortfolio/>. After forking to another GitHub account or changing the repository name, update the URL and base path in `lib/constants.ts` and the base path in `next.config.mjs`.

The custom domain is intentionally not configured yet. Update its DNS records when you are ready to move it to GitHub Pages.

The site uses the [Nim](https://github.com/ibelick/nim) template with permission from its author.
