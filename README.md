# Dhyey Sanghvi Portfolio

[Live portfolio](https://dhyeysanghvi.com/) · [Engineering projects](https://dhyeysanghvi.com/projects) · [Résumé](https://dhyeysanghvi.com/resume)

I built this site with Next.js, TypeScript, Tailwind CSS and Framer Motion to connect my security engineering work with source code, interactive demos and case studies.

The project catalog combines curated case studies with public GitHub metadata. The server caches results for five minutes and falls back to a saved snapshot if GitHub is unavailable. This keeps the page available during outages, although the fallback may show older projects.

## Getting started

Use Node.js 22.13 or later for the site and repository feed tests.

```bash
git clone https://github.com/dhyeysanghvi15/Portfolio.git
cd Portfolio
```


```bash
npm ci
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

The homepage and [Projects](app/projects/page.tsx) feature [Aegis](https://dhyeysanghvi15.github.io/aegis-cloud/).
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

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — start the production server
