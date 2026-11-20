// Render every test-matrix ad (kind × creative × message) from a project matrix.jsx: node scripts/ads_series/matrix_stills.cjs projects/<name>/matrix.jsx <outdir>
const {bundle} = require('@remotion/bundler');
const {renderStill, selectComposition} = require('@remotion/renderer');
const path = require('path'); const fs = require('fs');
(async () => {
  const [entry, out] = process.argv.slice(2); fs.mkdirSync(out, {recursive: true});
  const serveUrl = await bundle({entryPoint: path.resolve(entry), publicDir: path.resolve('public')});
  for (const kind of ['tourist', 'home']) for (const ci of [0, 1, 2]) for (const mi of [0, 1, 2]) {
    const id = `${kind}-${ci}${mi}`;
    const comp = await selectComposition({serveUrl, id, browserExecutable: process.env.RB});
    await renderStill({composition: comp, serveUrl, output: path.join(out, `${id}.png`), frame: 0, browserExecutable: process.env.RB});
    process.stdout.write(id + ' ');
  }
  fs.rmSync(serveUrl, {recursive: true, force: true});   // bundles are ~0.5 GB each: never leave them in /tmp
  console.log('done');
})().catch((e) => { console.error(e); process.exit(1); });
