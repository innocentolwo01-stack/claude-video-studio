// Bundle once, render many stills: node stills.cjs <entry.jsx> <outdir> <scale> t1 t2 ... (seconds)
const {bundle} = require('@remotion/bundler');
const {renderStill, selectComposition} = require('@remotion/renderer');
const path = require('path');
const fs = require('fs');
(async () => {
  const [entry, out, scale, ...times] = process.argv.slice(2);
  fs.mkdirSync(out, {recursive: true});
  const serveUrl = await bundle({entryPoint: path.resolve(entry), publicDir: path.resolve('public')});
  const comp = await selectComposition({serveUrl, id: 'Reel', browserExecutable: process.env.RB});
  for (const s of times) {
    const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * 30));
    await renderStill({composition: comp, serveUrl, output: path.join(out, `f_${String(s).padStart(6, '0')}.png`), frame, scale: parseFloat(scale), browserExecutable: process.env.RB});
    process.stdout.write(s + ' ');
  }
  fs.rmSync(serveUrl, {recursive: true, force: true});   // bundles are ~0.5 GB each: never leave them in /tmp
  console.log('done');
})().catch((e) => { console.error(e); process.exit(1); });
