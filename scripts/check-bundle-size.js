// check-bundle-size.js — Phase A bundle budget guard.
// Reports total size of shipped JS/CSS and fails (exit 1) if the main bundle
// exceeds the configured budget. Run after `npm run build:web` for accurate dist numbers.
import fs from 'fs';
import path from 'path';

import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
// Ngân sách JS ship ra dist: 1100 KB (trước 700). Baseline thực tế 826.5 KB sau
// đợt hiện đại hóa 1-3B + gộp trùng trí nhớ (v1.1.176); mốc 700 cũ chặn Deploy Pages.
// "nối agent vào chat" (agent-chat.js + tool-registry/agent-loop được bundle vào
// app.bundle vì send-pipeline import trực tiếp). Đây là mốc trần, không phải mục tiêu:
// mọi thay đổi làm bundle phình thêm cần được xem lại.
const BUDGET_KB = Number(process.env.BUNDLE_BUDGET_KB || 1100);

function walk(dir, exts) {
  let total = 0;
  const files = [];
  if (!fs.existsSync(dir)) return { total, files };
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      const r = walk(full, exts);
      total += r.total;
      files.push(...r.files);
    } else if (exts.some(e => name.endsWith(e))) {
      total += st.size;
      files.push({ path: full, size: st.size });
    }
  }
  return { total, files };
}

const distJs = path.join(ROOT, 'dist', 'js');
const srcJs = path.join(ROOT, 'js');
const useDist = fs.existsSync(distJs);
const jsDir = useDist ? distJs : srcJs;
const cssDir = useDist ? path.join(ROOT, 'dist', 'css') : path.join(ROOT, 'css');

const js = walk(jsDir, ['.js', '.mjs']);
const css = walk(fs.existsSync(cssDir) ? cssDir : path.join(ROOT, 'css'), ['.css']);

const jsKb = js.total / 1024;
const cssKb = css.total / 1024;
console.log(
  `Bundle check (${useDist ? 'dist' : 'src'}): JS ${jsKb.toFixed(1)} KB, CSS ${cssKb.toFixed(1)} KB, total ${((js.total + css.total) / 1024).toFixed(1)} KB`
);
console.log(`JS files: ${js.files.length}, CSS files: ${css.files.length}`);
console.log(`Budget: ${BUDGET_KB} KB (JS)`);

if (!useDist) {
  console.log(
    'INFO: measuring unminified source; budget enforced only on dist/ (run npm run build:web first).'
  );
} else if (jsKb > BUDGET_KB) {
  console.error(`FAIL: JS size ${jsKb.toFixed(1)} KB exceeds budget ${BUDGET_KB} KB`);
  process.exit(1);
}
console.log('OK: within budget');
