// Studio config. On machines where Remotion can't download its own Chrome
// (e.g. a Claude Code cloud sandbox), use the Chromium that is already installed.
import {Config} from '@remotion/cli/config';
import fs from 'fs';

const LOCAL_CHROME = [
  process.env.REMOTION_BROWSER,
  '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell',
  '/opt/pw-browsers/chromium',
].find((p) => p && fs.existsSync(p));
if (LOCAL_CHROME) Config.setBrowserExecutable(LOCAL_CHROME);
