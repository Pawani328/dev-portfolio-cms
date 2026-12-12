# Pawani Gamage’s engineering portfolio

A career-fair portfolio for a final-year Computer Science and Engineering undergraduate at the University of Moratuwa. The homepage covers experience, featured projects, skills, education, and contact. The project directory includes five case studies with category filters. The site uses the Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Local setup

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000). To enable the local CMS, copy `.env.example` to `.env.local`, set `ADMIN_PASSWORD`, and restart Next.js. Open [the local CMS](http://localhost:3000/admin), or use the custom path if you set `NEXT_PUBLIC_ADMIN_SECRET`.

```sh
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Update content

Edit the files in `data/` directly or sign in to the local CMS. The Content and Projects editors accept JSON. Skills and Writing have form-based editors. Local saves update the JSON files on disk.

| File | Content |
| --- | --- |
| `site.json` | Hero, availability, professional links, contact details, portrait, and CV path |
| `about.json` | About copy |
| `experience.json` | Industry and teaching experience |
| `projects.json` | Project summaries, dates, categories, details, images, and verified links |
| `skills.json` | Skill groups, technology names, and icon keys |
| `education.json` | Education, certificate links, achievements, and activities |
| `blog.json` | Optional technical articles, reachable at `/blog` |

For projects, use a unique lowercase hyphenated `slug`, dates in `YYYY-MM` format, and ascending numbers in `order`. The homepage shows up to three entries marked `featured: true`, in that order. The project filter keys are `ai-ml`, `software`, `research`, and `iot`. Use `visibility: "private"` for a publishable case study about private work. The site hides repository and demo actions for those entries. Keep confidential details out of the JSON entirely. Only add public HTTPS links you have verified. Leave optional fields out when information is unavailable.

### Replace images and the CV

- Put a portrait in `public/` and set `portraitPath` in `site.json`. The site also looks for `profile.jpg` and `profile.png`. The hero works without a portrait.
- Put approved screenshots in `public/projects/`. Add an `image` object with a public path such as `"/projects/example.webp"` and descriptive `alt` text to the project. A typographic cover appears when the image is missing.
- Replace `public/resume.pdf` with a public-safe PDF and keep `resumePath` set to `"/resume.pdf"`. Review the PDF text and clickable links for personal phone numbers and referee details before publishing. You may also set `resumePath` to a verified HTTPS CV URL.

## Deploy on Vercel

Import the GitHub repository into Vercel and select the Next.js preset. Set `NEXT_PUBLIC_SITE_URL` to the production origin. Set `ADMIN_PASSWORD` if you want access to the deployed read-only CMS. Set `NEXT_PUBLIC_ADMIN_SECRET` at build time if you use an admin path alias. `GITHUB_USERNAME` is optional and only controls the secondary `/api/github` endpoint. Project pages render from the bundled JSON independently of GitHub availability.

Vercel’s function filesystem is read-only apart from temporary scratch storage. To publish content edits, save them locally, review the `data/` changes, and deploy the updated repository. A deployment with a persistent writable filesystem can use the local editing workflow. No database is required. [Vercel function filesystem documentation](https://vercel.com/docs/functions/runtimes#file-system-support)

## Attribution

Adapted from [Dev Portfolio CMS by PamojX](https://github.com/PamojX/dev-portfolio-cms), whose original README identifies the template as MIT-licensed.
