# cabbbbsss.github.io

Portfolio of Sabrina Salsabila Saleh. Static site built with [Astro](https://astro.build), deployed to GitHub Pages by `.github/workflows/deploy.yml`.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | File |
|---|---|
| Projects (cards + case study pages) | `src/content/projects/<id>.md` |
| Bio, skills, experience, education, links | `src/data/profile.ts` |
| Project screenshot | `public/images/projects/<id>.jpg` (shown automatically if present) |
| Profile photo | `public/images/profile.jpg` (shown automatically if present) |
| Resume | `public/sabrina-saleh-resume.pdf` |

## Add a project

1. Copy an existing file in `src/content/projects/`, e.g. `rice.md`, to `my-project.md`. The filename becomes the URL: `/projects/my-project/`.
2. Fill in the frontmatter. `order` sets its position on the homepage.
3. Write the case study below the frontmatter in Markdown.
4. Optional: add `public/images/projects/my-project.jpg` (3:2, about 1600px wide).

The build fails with a clear message if a required frontmatter field is missing.

## Update the resume

Edit `resume/resume.html`, then print it to `public/sabrina-saleh-resume.pdf`:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf=public/sabrina-saleh-resume.pdf "file://$PWD/resume/resume.html"
```
