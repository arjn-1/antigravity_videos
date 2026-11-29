import { Config } from '@remotion/cli/config';
import fs from 'fs';
import os from 'os';
import path from 'path';

Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');

// Leverage local Chromium binary from Playwright cache if available
const playwrightChromium = path.join(
  os.homedir(),
  'Library',
  'Caches',
  'ms-playwright',
  'chromium-1148',
  'chrome-mac',
  'Chromium.app',
  'Contents',
  'MacOS',
  'Chromium'
);

if (fs.existsSync(playwrightChromium)) {
  Config.setBrowserExecutable(playwrightChromium);
}
