# Dhyey Sanghvi Portfolio

Designer-grade cybersecurity portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Where to edit content

Edit the following in `data/profile.ts`.

- Name, contact, positioning, education
- Experience timeline and metrics
- Projects (case studies)
- Skills and the public GitHub profile URL

## GitHub repositories

The homepage and [Projects](/app/projects/page.tsx) feature [Aegis](https://dhyeysanghvi15.github.io/aegis-cloud/).
The card compares 14 days of simulated cloud spend with the baseline, using the
[demo snapshot](https://github.com/dhyeysanghvi15/aegis-cloud/blob/main/web/public/snapshot.json).
The homepage also shows Relay and two recent projects. The full project grid
lists every public repository owned by the account in `profile.contact.github`,
including forks, archives, the profile and this site. Matching case studies share a
card with their repository. Other case studies stay available without a source link.

New repositories appear without a commit or redeploy. Next.js revalidates on visits
after five minutes. Refreshing may initially show the previous version during
background revalidation. The server pages through GitHub and uses a saved public
snapshot if a request fails. `lib/projects.ts` contains optional curated captions and
the snapshot. Future repositories use GitHub names, descriptions, languages, topics
and HTTPS homepages by default. Set the optional server-only `GITHUB_TOKEN` to
increase rate limits. The feed remains scoped to the profile’s public repositories.

Compare `/api/github/repos` with the cards at `/projects`. Run the pagination, filtering
and URL tests with Node 22.13 or later.

```bash
node --experimental-strip-types --test tests/public-projects.test.mjs
```

## Assets

- Replace `public/resume.pdf` with the real resume.
- Replace `public/placeholder.svg` with project screenshots as they become available.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — start the production server
