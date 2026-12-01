# Website

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
npm install
```

## Local Development

```bash
npm run start      # English, http://localhost:3000/kidscipher/
npm run start:cs   # Czech,   http://localhost:3000/kidscipher/cs/
```

`npm run dev` and `npm run dev:cs` are aliases of the same commands.

The development server serves **one locale at a time**, so run only one dev server per checkout. All locales share the generated `.docusaurus` folder and the webpack cache; running two servers together, or running `npm run clear` while a server is running, corrupts them. The symptoms are errors like `Can't resolve '@theme/PwaReloadPopup'` or `Can't resolve '@generated/routes'`, or a server showing the other language.

To recover, stop the server, clear the cache and start again:

```bash
npm run clear
npm run start
```

Both dev commands use port 3000 on purpose, so starting the second one fails with a port error instead of silently serving the wrong language.

To check all languages at once, build every locale and serve the static output:

```bash
npm run preview   # docusaurus build (en + cs) + docusaurus serve
```

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> yarn run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
