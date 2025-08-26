
#!/usr/bin/env node
import minimist from 'minimist';
import chalk from 'chalk';
import { snap } from '../src/snap.js';
import { compare } from '../src/compare.js';
import { run } from '../src/run.js';
import { writeFileSync } from 'fs';

const args = minimist(process.argv.slice(2));
const cmd = args._[0] || 'help';

function j(o){ console.log(JSON.stringify(o,null,2)); }

switch (cmd) {
  case 'help':
  default:
    console.log(chalk.cyan(`
shot-diff CLI

用法：
  shot-diff snap --url <页面地址> --name <截图名> [--width 1280 --height 800 --fullPage]
  shot-diff compare --name <截图名> [--threshold 0.1] [--update]
  shot-diff run [--config shdiff.config.json] [--threshold 0.1] [--update]

示例：
  shot-diff snap --url https://example.com --name home
  shot-diff compare --name home --threshold 0.05
  shot-diff run --update
`));
    process.exit(0);
  case 'snap': {
    const { url, name } = args;
    const width = Number(args.width || 1280);
    const height = Number(args.height || 800);
    const fullPage = !!args.fullPage;
    const out = args.out || 'current';
    snap({ url, name, width, height, fullPage, out }).then(p=>{
      console.log(chalk.green('已保存截图:'), p);
    }).catch(e=>{
      console.error(chalk.red(e.message)); process.exit(1);
    });
    break;
  }
  case 'compare': {
    try {
      const r = compare({ name: args.name, threshold: Number(args.threshold||0.1), update: !!args.update });
      j(r);
      process.exit(r.ok ? 0 : 2);
    } catch(e){ console.error(chalk.red(e.message)); process.exit(1); }
    break;
  }
  case 'run': {
    run({ config: args.config || 'shdiff.config.json', threshold: Number(args.threshold||0.1), update: !!args.update })
      .then(r => { j(r); process.exit(r.ok ? 0 : 2); })
      .catch(e => { console.error(chalk.red(e.message)); process.exit(1); });
    break;
  }
  case 'init': {
    const sample = {
      pages: [
        { name: "home", url: "https://example.com", width: 1280, height: 800, fullPage: false, threshold: 0.1 }
      ]
    };
    writeFileSync('shdiff.config.json', JSON.stringify(sample, null, 2));
    console.log(chalk.green('已创建 shdiff.config.json 示例。'));
    break;
  }
}
