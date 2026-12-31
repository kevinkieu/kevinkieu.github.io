#!/usr/bin/env node
/**
 * Jarvis AI - Build bản web đã minify + gộp (không dùng framework)
 *
 *   node scripts/build-web.mjs          # tạo dist/
 *   node scripts/build-web.mjs --check  # chỉ in kích thước, không ghi file
 *
 * Vì sao không gộp TẤT CẢ: js/globals.js, js/lazy-libs.js, js/module-loader.js và
 * js/perf-marks.js là script CỔ ĐIỂN (khai báo `let`/`function` toàn cục mà các
 * module khác đọc trực tiếp). Gộp chúng vào bundle ESM sẽ đổi phạm vi biến và làm
 * vỡ app, nên chúng được minify riêng. Toàn bộ module còn lại gộp thành 1 bundle.
 *
 * Các module nạp theo nhu cầu (tts, translate, rag-core, rag, sync) vẫn phải nằm
 * thành file riêng vì js/module-loader.js chèn chúng lúc chạy -> chỉ minify.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const TMP = path.join(ROOT, '.build');

const CHECK_ONLY = process.argv.includes('--check');
// --check phải THỰC SỰ build (vào thư mục tạm) để bắt lỗi cú pháp/bundle,
// chỉ khác là không ghi ra dist/.
const OUT = CHECK_ONLY ? path.join(TMP, 'check-dist') : DIST;

// File vendor không cần cho runtime: sourcemap (.map), khai báo kiểu (.d.ts).
// Cùng quy tắc với scripts/sync-web-assets.js để dist/ và APK không bị phình.
const ASSET_JUNK_RE = /\.(?:map|d\.ts)$/i;
const dirSize = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).reduce((sum, e) => {
    const p = path.join(dir, e.name);
    return sum + (e.isDirectory() ? dirSize(p) : fs.statSync(p).size);
  }, 0);

// Script cổ điển trước module: gộp theo đúng thứ tự thành classic.bundle.min.js
const CLASSIC_PRE = [
  'perf-marks.js',
  'observability.js',
  'accent-color.js',
  'view-transitions.js',
  'backoff.js',
  'sync-merge.js',
  'citations.js',
  'message-grouping.js',
  'globals.js',
  'chat-ui-helpers.js',
  'ui-notify.js',
  'home-dashboard.js',
  'session-manager.js',
  'hands-free.js',
  'tts-voices.js',
  'message-tts.js',
  'native-sync.js',
  'offline-queue-ui.js',
  'confirm-modal.js',
  'lazy-libs.js',
  'modal-loader.js',
  'module-loader.js',
];
// send-pipeline.js KHÔNG còn là script riêng: nó là module trong index.html nên đã
// được esbuild gộp vào app.bundle.min.js. Bản dist cũ vẫn sinh thêm
// send-pipeline.min.js (65 KB) nhưng dist/index.html không bao giờ tham chiếu file
// đó -> JS ship bị phình vô ích. Đã bỏ hẳn (2026-12-18).
const CLASSIC = [...CLASSIC_PRE];
// Module nạp theo nhu cầu: chép + minify thành file riêng
const LAZY = [
  'image-gen.js',
  'app-startup-actions.js',
  'stream-chunk-parsers.js',
  'send-turn-resilience.js',
  'send-context-enricher.js',
  'send-interactions-engine.js',
  'send-explabs-engine.js',
  'send-google-backend.js',
  'send-key-resolver.js',
  'send-turn-finalizer.js',
  'send-compat-transport.js',
  'send-compat-engine.js',
  'send-compat-request.js',
  'reader-mode.js',
  'tts-voices.js',
  'sanitize.js',
  'tts-audio-engine.js',
  'tts.js',
  'translate.js',
  'rag-core.js',
  'memory-tiers.js',
  'rag/embedding-engine.js',
  'rag/vector-search.js',
  'rag/chat-knowledge.js',
  'rag/memory-store.js',
  'rag/search-modal-controller.js',
  'rag/knowledge-ui.js',
  'rag/vector-store.js',
  'rag/doc-upload.js',
  'rag/knowledge-modal-controller.js',
  'rag.js',
  'rag/hybrid-search.js',
  'rag/memory-graph.js',
  'rag/memory-dedup.js',
  'rag/extraction-ui.js',
  'fact-check.js',
  'rag/vector-index.js',
  'storage/sqlite.js',
  'sync-settings-merge.js',
  'sync-merge-core.js',
  'sync-gist-transport.js',
  'sync-cloud-restore.js',
  'sync-gist-push.js',
  'sync-cloud-modal.js',
  'dynamic-providers-crud.js',
  'dynamic-providers-config-sync.js',
  'dynamic-providers-runtime.js',
  'api-key-pool-ui.js',
  'api-key-checks.js',
  'sync-cloud-controller.js',
  'sync-local-ahead.js',
  'sync-cloud-merge.js',
  'sync.js',
  'medication-recurrence.js',
  'medication.js',
  'live-transcript.js',
  'live-audio.js',
  'live.js',
  'briefing.js',
  'export.js',
  'theme-wallpaper.js',
  'persona-store.js',
  'state.js',
  'voice-motion-prefs.js',
  'voice-motion-settings.js',
  'mcp-settings.js',
  'mcp-client.js',
  'modal-lifecycle.js',
  'settings-modal-controller.js',
];
// File tĩnh khác cần có trong dist
const EXTRA = ['markdown.worker.js', 'rag.worker.js', 'failover.js', 'offline-queue.js'];
const DIRS = ['css'];
// Partial HTML của modal (nạp theo nhu cầu qua js/modal-loader.js): chép nguyên,
// không gộp vào bundle và không minify để dễ đọc/so sánh khi debug.
const PARTIALS = ['partials'];
const ROOT_FILES = ['manifest.json', 'sw.js'];

const kb = n => (n / 1024).toFixed(1) + ' KB';

function readIndex() {
  return fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
}

/**
 * Tự động tăng cache version cho bản nguồn (root) mỗi lần build:
 * - mọi query ?v=<số> trong index.html
 * - CACHE_NAME trong sw.js
 * Số mới = max(các số đang có ở cả hai file) + 1 để hai nơi luôn đồng bộ,
 * tránh lệch kiểu index ?v=181 nhưng sw vẫn v180.
 */
function bumpCacheVersion() {
  const indexPath = path.join(ROOT, 'index.html');
  const swPath = path.join(ROOT, 'sw.js');
  const indexSrc = fs.readFileSync(indexPath, 'utf8');
  const swSrc = fs.readFileSync(swPath, 'utf8');

  const indexVersions = [...indexSrc.matchAll(/\?v=(\d+)/g)].map(m => Number(m[1]));
  const swMatch = swSrc.match(/CACHE_NAME\s*=\s*['"]jarvis-ai-pwa-v(\d+)(?:-[^'"]*)?['"]/);
  const swVersion = swMatch ? Number(swMatch[1]) : 0;
  const current = Math.max(0, swVersion, ...indexVersions);
  const next = current + 1;

  const nextIndex = indexSrc.replace(/\?v=\d+/g, `?v=${next}`);
  const nextSw = swSrc.replace(
    /(CACHE_NAME\s*=\s*)['"]jarvis-ai-pwa-v\d+(?:-[^'"]*)?['"]/,
    `$1'jarvis-ai-pwa-v${next}'`
  );

  if (nextIndex === indexSrc && nextSw === swSrc) {
    console.warn('[build:web] ⚠️ không tìm thấy ?v= trong index.html hoặc CACHE_NAME trong sw.js');
    return current;
  }
  if (nextIndex !== indexSrc) fs.writeFileSync(indexPath, nextIndex);
  if (nextSw !== swSrc) fs.writeFileSync(swPath, nextSw);
  console.log(`  cache version: ${current} -> ${next} (index.html ?v= + sw.js CACHE_NAME)`);
  return next;
}

/** Danh sách module trong index.html (theo thứ tự xuất hiện) */
function moduleScripts(html) {
  const re = /<script\s+type="module"\s+src="\.\/js\/([\w.-]+\.js)(?:\?v=[^"]*)?"><\/script>/g;
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[1]);
  return out;
}

async function minifyJs(srcPath, outPath, { keepNames = false } = {}) {
  const code = fs.readFileSync(srcPath, 'utf8');
  const res = await esbuild.transform(code, {
    loader: 'js',
    // Script CỔ ĐIỂN khai báo biến toàn cục ($ , ls, DOM...) mà mọi module khác đọc
    // trực tiếp -> KHÔNG được đổi tên định danh, chỉ nén khoảng trắng/cú pháp.
    ...(keepNames
      ? { minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: false, drop: ['debugger'] }
      : { minify: true, drop: ['debugger'] }),
    format: 'esm',
    target: 'es2018',
    charset: 'utf8',
  });
  fs.writeFileSync(outPath, res.code);
  return res.code.length;
}

async function main() {
  const crypto = await import('node:crypto');
  let BUILD_HASH = '';
  // Tăng cache version nguồn mỗi lần build thật; --check không ghi file nguồn.
  let CACHE_VERSION = null;
  if (CHECK_ONLY) {
    console.log('[build:web] --check: giữ nguyên cache version nguồn');
  } else {
    CACHE_VERSION = bumpCacheVersion();
  }
  const html = readIndex();
  const modules = moduleScripts(html);
  if (!modules.length) throw new Error('Không tìm thấy module script nào trong index.html');
  console.log(`[build:web] ${modules.length} module, ${CLASSIC.length} script cổ điển`);

  // 1. Entry bundle: import theo đúng thứ tự trong index.html
  fs.mkdirSync(TMP, { recursive: true });
  const entryPath = path.join(TMP, 'entry.js');
  fs.writeFileSync(entryPath, modules.map(name => `import '../js/${name}';`).join('\n') + '\n');

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'js'), { recursive: true });
  for (const d of DIRS) fs.mkdirSync(path.join(OUT, d), { recursive: true });
  for (const d of PARTIALS) fs.mkdirSync(path.join(OUT, d), { recursive: true });

  // 2. Bundle + minify toàn bộ module
  let bundleBytes = 0;
  {
    const result = await esbuild.build({
      entryPoints: [entryPath],
      bundle: true,
      minify: true,
      treeShaking: true,
      drop: ['debugger'],
      format: 'esm',
      target: ['es2018'],
      charset: 'utf8',
      legalComments: 'none',
      outfile: path.join(OUT, 'js', 'app.bundle.min.js'),
      logLevel: 'warning',
    });
    if (result.errors.length) throw new Error('esbuild bundle lỗi');
    bundleBytes = fs.statSync(path.join(OUT, 'js', 'app.bundle.min.js')).size;
    console.log(`  bundle: js/app.bundle.min.js  ${kb(bundleBytes)}`);
    // Build hash ban đầu từ bundle (sẽ được cập nhật thêm css ở bước 4)
    BUILD_HASH = crypto
      .createHash('sha256')
      .update(fs.readFileSync(path.join(OUT, 'js', 'app.bundle.min.js')))
      .digest('hex')
      .slice(0, 8);
  }

  // 3. Script cổ điển (16 pre-module gộp thành classic.bundle.min.js + send-pipeline.min.js) + module lazy + file phụ
  let classicBytes = 0;
  {
    const preChunks = [];
    for (const name of CLASSIC_PRE) {
      const code = fs.readFileSync(path.join(ROOT, 'js', name), 'utf8');
      const res = await esbuild.transform(code, {
        loader: 'js',
        minifyWhitespace: true,
        minifySyntax: true,
        minifyIdentifiers: false,
        drop: ['debugger'],
        target: 'es2018',
        charset: 'utf8',
      });
      preChunks.push(res.code.replace(/;\s*$/, ''));
    }
    // Bust cache cho URL module/CSS lazy nằm trong module-loader.js: Android WebView
    // cache immutable theo URL nên ?v=1 cố định sẽ giữ file cũ mãi qua các bản APK.
    const lazyVer = CACHE_VERSION != null ? String(CACHE_VERSION) : BUILD_HASH;
    const classicBundle = (preChunks.join(';\n') + ';\n').replace(/\?v=\d+/g, `?v=${lazyVer}`);
    fs.writeFileSync(path.join(OUT, 'js', 'classic.bundle.min.js'), classicBundle);
    classicBytes += classicBundle.length;

    console.log(`  script cổ điển: ${CLASSIC.length} file -> 1 file (${kb(classicBytes)})`);

    for (const name of [...LAZY, ...EXTRA]) {
      const src = path.join(ROOT, 'js', name);
      if (!fs.existsSync(src))
        throw new Error(`Thiếu file nguồn LAZY/EXTRA: ${name} (đường dẫn: ${src})`);
      // Giữ nguyên đường dẫn tương đối khỏi js/ (hỗ trợ thư mục con, vd js/rag/hybrid-search.js)
      const out = path.join(OUT, 'js', name);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      if (name === 'markdown.worker.js') {
        fs.copyFileSync(src, out); // worker: chép nguyên
      } else {
        await minifyJs(src, out);
      }
    }
  }

  // 4. CSS + file gốc
  {
    let cssBytes = 0;
    for (const dir of DIRS) {
      for (const f of fs.readdirSync(path.join(ROOT, dir))) {
        if (!f.endsWith('.css')) continue;
        const code = fs.readFileSync(path.join(ROOT, dir, f), 'utf8');
        const res = await esbuild.transform(code, { loader: 'css', minify: true, charset: 'utf8' });
        fs.writeFileSync(path.join(OUT, dir, f), res.code);
        cssBytes += res.code.length;
      }
    }
    console.log(`  css: ${kb(cssBytes)}`);

    for (const dir of PARTIALS) {
      let partialBytes = 0;
      for (const f of fs.readdirSync(path.join(ROOT, dir))) {
        if (!f.endsWith('.html')) continue;
        const src = path.join(ROOT, dir, f);
        fs.copyFileSync(src, path.join(OUT, dir, f));
        partialBytes += fs.statSync(src).size;
      }
      console.log(`  partials: ${kb(partialBytes)}`);
    }

    for (const f of ROOT_FILES) fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
    // Thư viện vendored (assets/vendor/*): index.html / markdown.worker.js tham chiếu
    // đường dẫn assets/... nên phải có mặt trong dist (nếu không, GitHub Pages/APK
    // thiếu genai.mjs, marked, katex...).
    const assetsSrc = path.join(ROOT, 'assets');
    if (fs.existsSync(assetsSrc)) {
      let vendorBytes = 0;
      let skippedBytes = 0;
      const walk = (src, dest) => {
        for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
          const s = path.join(src, entry.name);
          const d = path.join(dest, entry.name);
          if (entry.isDirectory()) {
            // Thư mục test/ của vendor (wa-sqlite) không dùng lúc chạy -> khỏi ship.
            if (entry.name === 'test') {
              skippedBytes += dirSize(s);
              continue;
            }
            fs.mkdirSync(d, { recursive: true });
            walk(s, d);
          } else if (ASSET_JUNK_RE.test(entry.name)) {
            // Sourcemap (~1.15MB hnswlib) và khai báo kiểu .d.ts: không ai fetch lúc chạy.
            skippedBytes += fs.statSync(s).size;
          } else {
            fs.copyFileSync(s, d);
            vendorBytes += fs.statSync(s).size;
          }
        }
      };
      walk(assetsSrc, path.join(OUT, 'assets'));
      console.log(`  assets: ${kb(vendorBytes)}`);
      if (skippedBytes) console.log(`  assets bỏ qua (map/d.ts/test): ${kb(skippedBytes)}`);
    }
    for (const f of fs.readdirSync(ROOT)) {
      if (/^icon-(?:180|192|512)\.(?:png|webp)$/i.test(f))
        fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
    }
    const wellKnown = path.join(ROOT, '.well-known');
    if (fs.existsSync(wellKnown)) {
      fs.mkdirSync(path.join(OUT, '.well-known'), { recursive: true });
      for (const f of fs.readdirSync(wellKnown))
        fs.copyFileSync(path.join(wellKnown, f), path.join(OUT, '.well-known', f));
    }
  }

  // Tính build hash cuối (bundle + css) và bust cache tự động cho bản prod
  {
    const hash = crypto.createHash('sha256');
    const classicBundlePath = path.join(OUT, 'js', 'classic.bundle.min.js');
    if (fs.existsSync(classicBundlePath)) hash.update(fs.readFileSync(classicBundlePath));
    const bundlePath = path.join(OUT, 'js', 'app.bundle.min.js');
    if (fs.existsSync(bundlePath)) hash.update(fs.readFileSync(bundlePath));
    for (const f of fs.readdirSync(path.join(OUT, 'css'))) {
      hash.update(fs.readFileSync(path.join(OUT, 'css', f)));
    }
    BUILD_HASH = hash.digest('hex').slice(0, 8);
    console.log('  build hash:', BUILD_HASH);
    // Cập nhật CACHE_NAME trong dist/sw.js để evict cache cũ.
    // Số phiên bản cache đọc từ chính sw.js (bump-version.js chỉ sửa file đó), tránh
    // cảnh build script giữ một con số cứng đã lệch với sw.js thật.
    const swPath = path.join(OUT, 'sw.js');
    const swSrc = fs.readFileSync(swPath, 'utf8');
    const cacheVer = (swSrc.match(/const CACHE_NAME = 'jarvis-ai-pwa-v(\d+)/) || [])[1];
    if (!cacheVer) {
      console.warn('  ⚠️ không đọc được CACHE_NAME trong sw.js, giữ nguyên bản gốc');
    } else {
      fs.writeFileSync(
        swPath,
        swSrc.replace(
          /const CACHE_NAME = 'jarvis-ai-pwa-v[^']*';/,
          `const CACHE_NAME = 'jarvis-ai-pwa-v${cacheVer}-${BUILD_HASH}';`
        )
      );
    }
  }

  // BUILD-TIME GUARD: đảm bảo dist/ chứa đủ mọi file mà js/module-loader.js
  // declares trong MODULES.*.files. Nếu thiếu file nào -> fail build ngay tại
  // đây, tránh tình trạng APK build xong mà module (vd RAG) không tải được.
  {
    const modLoaderSrc = fs.readFileSync(path.join(ROOT, 'js', 'module-loader.js'), 'utf8');
    const filesRe = /files:\s*\[([^\]]*)\]/g;
    const required = new Set();
    let m;
    while ((m = filesRe.exec(modLoaderSrc))) {
      for (const token of m[1].match(/'([^']*)'|"([^"]*)"/g) || []) {
        let file = token.slice(1, -1);
        if (!file.startsWith('./js/') && !file.startsWith('./assets/')) continue;
        file = file.replace(/^\.\//, ''); // ./js/rag/hybrid-search.js?v=1 -> js/rag/hybrid-search.js?v=1
        file = file.replace(/\?.*$/, ''); // cắt chuỗi ?v=...
        if (file) required.add(file);
      }
    }
    const missing = [...required].sort().filter(f => !fs.existsSync(path.join(OUT, f)));
    if (missing.length) {
      throw new Error(
        '[build:web] BUILD GUARD FAILED: dist/ thiếu các file mà js/module-loader.js yêu cầu:\n  - ' +
          missing.join('\n  - ') +
          '\nHãy thêm file vào scripts/build-web.mjs (LAZY/EXTRA) rồi build lại.'
      );
    }
    console.log(
      `  guard: ${required.size} file trong MODULES.*.files đều có trong ${path.relative(ROOT, OUT)}/`
    );
  }

  // 5. index.html cho dist: gộp 16 classic pre-module thành classic.bundle.min.js, giữ send-pipeline.min.js sau app.bundle.min.js
  {
    let out = html;
    let firstClassicPre = true;
    for (const name of CLASSIC_PRE) {
      const re = new RegExp(
        `[ \\t]*<script (?:defer )?src="\\./js/${name.replace('.', '\\.')}(?:\\?v=[^"]*)?"></script>\\n?`
      );
      out = out.replace(re, () => {
        if (!firstClassicPre) return '';
        firstClassicPre = false;
        return '    <script defer src="./js/classic.bundle.min.js?v=1"></script>\n';
      });
    }
    let firstModule = true;
    out = out.replace(
      /[ \t]*<script type="module" src="\.\/js\/([\w.-]+\.js)(?:\?v=[^"]*)?"><\/script>\n?/g,
      name => {
        if (name.includes('app.bundle')) return '';
        if (!firstModule) return '';
        firstModule = false;
        return '    <script type="module" src="./js/app.bundle.min.js?v=1"></script>\n';
      }
    );
    // Bust cache tự động: bản prod dùng chung số cache version vừa tăng thay cho ?v= thủ công
    // (mỗi build đều đổi query ?v= nên trình duyệt/WebView không giữ JS cũ).
    const cacheBuster = CACHE_VERSION != null ? String(CACHE_VERSION) : BUILD_HASH;
    out = out.replace(/\?v=\d+/g, '?v=' + cacheBuster);
    // Đảm bảo island bundle nạp TRƯỚC app bundle (app.js cần DOM sidebar/chat do island render).
    const islandRe =
      /[ \t]*<script type="module" src="\.\/assets\/vendor\/jarvis-svelte\.js(?:\?v=[^"]*)?"><\/script>\n?/;
    const islandMatch = out.match(islandRe);
    if (islandMatch) {
      out = out.replace(islandRe, '');
      out = out.replace(
        /(<script type="module" src="\.\/js\/app\.bundle\.min\.js(?:\?v=[^"]*)?"><\/script>)/,
        islandMatch[0].trim() + '\n    $1'
      );
    }
    // Phase A: preload bundle để parse/chạy sớm hơn (sau bust để không bị nhân đôi hash)
    out = out.replace(
      '</head>',
      '    <link rel="preload" as="script" href="./js/classic.bundle.min.js?v=' +
        cacheBuster +
        '">\n    <link rel="modulepreload" href="./js/app.bundle.min.js?v=' +
        cacheBuster +
        '">\n  </head>'
    );
    fs.writeFileSync(path.join(OUT, 'index.html'), out);
  }

  const total = fs.readdirSync(path.join(OUT, 'js')).reduce((s, f) => {
    return s + fs.statSync(path.join(OUT, 'js', f)).size;
  }, 0);
  if (CHECK_ONLY) {
    console.log(`[build:web] --check OK: bundle hợp lệ (js ${kb(total)}), không ghi dist/.`);
  } else {
    console.log(`[build:web] Xong: dist/ (js ${kb(total)})`);
  }
  fs.rmSync(TMP, { recursive: true, force: true });
}

main().catch(err => {
  console.error('[build:web] Lỗi:', err.message);
  process.exit(1);
});
