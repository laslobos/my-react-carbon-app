# my-react-carbon-app

Quick run / setup

Prerequisites:
- Node.js (you already have v24+ installed) and npm

Install dependencies (if not already installed):

```bash
cd /Users/chrisgrimley/Documents/DEV/React-Sandbox/my-react-carbon-app
rm -rf node_modules package-lock.json
npm install
# if npm reports peer dependency resolution errors, retry:
# npm install --legacy-peer-deps
```

Start dev server:

```bash
npm start
```

Troubleshooting:
- If `npm` is not found: install Node (Homebrew or nvm).
- If `ETARGET`/version not found: run `npm view <pkg> version` to inspect published versions and update `package.json` to a published version.
- If peer dependency conflicts persist: try `npm install --legacy-peer-deps` or use `yarn install`.
- Ensure registry is official: `npm config get registry` → should be `https://registry.npmjs.org/`.

Files touched by the setup assistant:
- `package.json` (updated Carbon packages and TypeScript pins)
- `src/styles/app.scss` (imports Carbon global styles)
- `src/components/*` (imports updated to `@carbon/react`)

Next step: run `npm start` and paste any errors here if the dev server doesn't start.