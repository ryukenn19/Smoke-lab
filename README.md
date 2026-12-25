# Smoke Lab

A React + Vite + TypeScript website that teaches VALORANT controller smokes: pick a map, switch between attack and defence, click smoke markers, read step-by-step guides, filter by agent, and learn the basics.

## What is inside

- Maps: Ascent, Bind, Haven, Split (attack and defence smokes for each)
- Agents: Brimstone, Omen, Astra, Viper, Clove, each with a guide page
- Search and filters (text, map, side, agent, site, difficulty), saved in the page URL
- Beginner section with lessons and a quiz
- "Mark as learned" progress, stored in your browser only

## Important limits

- Maps are schematic drawings made for this project, not Riot's official minimaps. No Riot images are included.
- Smoke positions are callout-level approximations. Confirm exact crosshair lineups in the Practice Range, and edit `src/data/smokes.ts` to refine them.
- Game patches change maps and abilities, so review the data after updates.

## Run it locally

Requires Node.js 18 or newer (https://nodejs.org).

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The build output goes to `dist/`.

## Folder structure

```
smoke-lab/
  public/            favicon
  src/
    components/      Layout, MapBoard, SmokePanel, SmokeCard, FilterBar
    data/            maps, agents, smokes, lessons
    pages/           Home, Maps, MapDetail, Agents, AgentDetail, Learn, Search
    styles.css
  vercel.json        makes page refreshes work on Vercel
```

## Add or edit content

- New smoke: add an `s({...})` entry in `src/data/smokes.ts`. Coordinates are on a 0 to 100 grid.
- New map: add an entry in `src/data/maps.ts`.
- New agent: add an entry in `src/data/agents.ts`.

## Deploy with Vercel

1. Push the project to GitHub (see below).
2. Go to https://vercel.com, sign in with GitHub and click Add New, then Project.
3. Import the repository. Vercel detects Vite automatically (build command `npm run build`, output `dist`).
4. Click Deploy. You get a public URL when it finishes.

## Upload to GitHub with GitHub Desktop

1. Install GitHub Desktop and sign in.
2. File, Add local repository, choose the extracted `smoke-lab` folder. If asked, choose Create a repository.
3. Write a summary such as "Initial commit" and click Commit to main.
4. Click Publish repository and confirm.
