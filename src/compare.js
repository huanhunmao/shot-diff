
import fs from 'fs';
import path from 'path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { resolveShotsDir, fileExists } from './fs.js';

export function compare({ name, threshold=0.1, cwd=process.cwd(), update=false }) {
  if (!name) throw new Error('name 必填');
  const shots = resolveShotsDir(cwd);
  const baseline = path.join(shots, 'baseline', `${name}.png`);
  const current = path.join(shots, 'current', `${name}.png`);
  const diffOut = path.join(shots, 'diff', `${name}.png`);

  if (!fileExists(current)) throw new Error('缺少 current 截图，请先 snap');
  if (!fileExists(baseline)) {
    if (update) {
      fs.copyFileSync(current, baseline);
      return { ok: true, diffPixels: 0, ratio: 0, createdBaseline: true, diffOut };
    }
    throw new Error('缺少 baseline 截图，请先用 --update 接受为基线');
  }

  const img1 = PNG.sync.read(fs.readFileSync(baseline));
  const img2 = PNG.sync.read(fs.readFileSync(current));
  const { width, height } = img1;
  if (img2.width !== width || img2.height !== height) throw new Error('基线与当前尺寸不一致');

  const diff = new PNG({ width, height });
  const diffPixels = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold });
  const ratio = diffPixels / (width * height);
  fs.writeFileSync(diffOut, PNG.sync.write(diff));

  return { ok: ratio <= threshold, diffPixels, ratio, diffOut };
}
