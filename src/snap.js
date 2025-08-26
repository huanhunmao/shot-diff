
import path from 'path';
import puppeteer from 'puppeteer';
import { resolveShotsDir } from './fs.js';

export async function snap({ url, name, width=1280, height=800, out='current', fullPage=false, cwd=process.cwd() }) {
  if (!url) throw new Error('url 必填');
  if (!name) throw new Error('name 必填（用于命名文件）');
  const shots = resolveShotsDir(cwd);
  const outDir = path.join(shots, out);
  const outPath = path.join(outDir, `${name}.png`);

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: Number(width), height: Number(height) });
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.screenshot({ path: outPath, fullPage });
  await browser.close();
  return outPath;
}
