# Switching between the new and previous site

The repository holds both versions in full. The one at the root is live. The other waits in its own folder.

## Go back to the previous site

```bash
node switch-site.mjs previous
npm install
npm run dev        # check it at http://localhost:3000
git add -A && git commit -m "Switch to the previous site" && git push
```

## Return to the new site

```bash
node switch-site.mjs new
npm install
npm run dev
git add -A && git commit -m "Switch to the new site" && git push
```

`node switch-site.mjs` on its own says which version is active.

## Good to know

- Nothing is deleted. The script only moves files, and it refuses to run while you have uncommitted changes.
- `previous-site/` is an exact copy of commit `5730df6`, the last version before the redesign, except for one line in its `tsconfig.json` that keeps the two versions from checking each other's code.
- Both folders are complete projects. To look at the old site without switching: `cd previous-site`, then `npm install` and `npm run dev`.
- The folder that isn't active is never served to visitors.
