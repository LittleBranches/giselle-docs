# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true yarn deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.

## Not for deploying yet

`npm start` and `npm run build` first copy the sibling repositories' docs into `.synced-docs/` (see `scripts/sync-docs.mjs`). Some of those repositories are private, so the built site is for reading on your own computer. Do not deploy it. The copy step refuses to run on Vercel and `.vercelignore` keeps `.synced-docs` out of any upload. Remove both guards only when the checks before going public are done.
