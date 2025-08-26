
import path from 'path';
import { readJSON } from './fs.js';
import { snap } from './snap.js';
import { compare } from './compare.js';

export async function run({ config='shdiff.config.json', update=false, threshold=0.1, cwd=process.cwd() }) {
  const conf = readJSON(path.join(cwd, config));
  if (!conf || !Array.isArray(conf.pages)) throw new Error('配置文件缺失或格式错误，需包含 pages 数组');
  const results = [];
  for (const p of conf.pages) {
    const name = p.name;
    await snap({ url: p.url, name, width: p.width||1280, height: p.height||800, fullPage: !!p.fullPage, cwd });
    const r = compare({ name, threshold: p.threshold ?? threshold, cwd, update });
    results.push({ name, ...r });
  }
  const allOk = results.every(r => r.ok);
  return { ok: allOk, results };
}
