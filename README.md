# Bell Desktop

Desktop shell for Bell. It wraps the web app from the `bell` repo in Electron, so the same UI runs on Windows, macOS and Linux.

Status: scaffold. It loads the built web app. Install and run steps are below.

## Requirements

- Node.js 22 or newer
- A built Bell web app: run `npm run build` in the `bell` repo first

## Use

```bash
npm install
npm start
```

`npm start` loads `../bell/dist/index.html` in a desktop window with no browser toolbar.
Set `BELL_APP_URL` to load the web app from a URL instead (useful with the Vite dev server):

```bash
BELL_APP_URL=http://127.0.0.1:5173 npm start
```

## Build installers

Add Electron Forge or electron-builder to make `.exe`, `.dmg` and `.AppImage` files.
That step comes after Phase 2, when the app has a Relay to connect to.

## License

MIT
