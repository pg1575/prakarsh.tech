# Switching between the new and previous site

The repository holds both versions in full. The one at the root is live. The other waits in its own folder: `new-site/` while the previous site is live, `previous-site/` while the new one is.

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
- The previous site is a copy of commit `5730df6`, the last version before the redesign. Two things differ: one line in its `tsconfig.json`, which keeps the two versions from checking each other's code, and Next.js, updated from 15.5.27 to 15.5.31 to close a critical security hole. The design and content are untouched.
- Each folder is a complete project. To look at the waiting one without switching, open its folder, then run `npm install` and `npm run dev`.
- The folder that isn't active is never served to visitors.
