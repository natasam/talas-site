# talas-balkanmusic.eu

The website at https://talas-balkanmusic.eu/, published with GitHub Pages.

- `dist/` is the live site. Every push to `main` publishes it (Actions › "Publish site"), usually within a minute.
- Quick text fix: edit the file in `dist/` on github.com and commit; that's all.
- Bigger changes: edit `source/`, run `node source/build-talas.mjs` to rebuild `dist/`, then commit both.
- `dist/CNAME` holds the domain; keep it.
