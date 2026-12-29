import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { pruneCss } from './prune-css.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MENU_SRC = path.resolve(__dirname, 'src/shell/menu-openbridge.js');
const MENU_DEST = path.resolve(
  __dirname,
  '../htdocs/luci-static/resources/menu-openbridge.js'
);
const TEMPLATE_DIR = path.resolve(__dirname, '../ucode/template/themes/openbridge');
const TOKENS_SRC = path.resolve(__dirname, 'src/styles/tokens.css');

function pruneCssPlugin() {
  return {
    name: 'openbridge-prune-css',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const usedBy = [
          fs.readFileSync(MENU_SRC, 'utf8'),
          ...fs
            .readdirSync(TEMPLATE_DIR)
            .map((file) => fs.readFileSync(path.join(TEMPLATE_DIR, file), 'utf8')),
          ...Object.values(bundle)
            .filter((item) => item.type === 'chunk')
            .map((chunk) => chunk.code),
        ].join('\n');
        const keep = new Set(
          fs.readFileSync(TOKENS_SRC, 'utf8').match(/--[a-z0-9-]+(?=:)/g)
        );
        for (const asset of Object.values(bundle)) {
          if (asset.type === 'asset' && asset.fileName.endsWith('.css')) {
            asset.source = pruneCss(String(asset.source), usedBy, keep);
          }
        }
      },
    },
  };
}

// Ship the licence texts next to the assets, so both the package and
// deploy-router.sh install them, and point to them from the bundles.
function licensesPlugin() {
  const root = path.resolve(__dirname, '..');
  const banner = '/*! luci-theme-openbridge | AGPL-3.0-only | see licenses/NOTICE */\n';
  return {
    name: 'openbridge-licenses',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        for (const item of Object.values(bundle)) {
          if (item.type === 'chunk') item.code = banner + item.code;
          else if (item.fileName.endsWith('.css')) item.source = banner + item.source;
        }
        const files = [
          'NOTICE',
          'LICENSE',
          ...fs.readdirSync(path.join(root, 'LICENSES')).map((file) => `LICENSES/${file}`),
        ];
        for (const file of files) {
          this.emitFile({
            type: 'asset',
            fileName: `licenses/${file}`,
            source: fs.readFileSync(path.join(root, file)),
          });
        }
      },
    },
  };
}

function openbridgeLuciPlugin() {
  let isBuild = false;

  return {
    name: 'openbridge-luci-plugin',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url || '';
        const [pathname, query = ''] = rawUrl.split('?');

        if (pathname === '/' || pathname === '') {
          res.statusCode = 302;
          res.setHeader('Location', '/preview/');
          res.end();
          return;
        }

        // Serve LuCI AMD-style menu module raw only on plain requests (not Vite ?raw / ?url imports)
        if (
          !query &&
          (pathname === '/src/shell/menu-openbridge.js' ||
            pathname === '/luci-static/resources/menu-openbridge.js')
        ) {
          if (fs.existsSync(MENU_SRC)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(MENU_SRC, 'utf8'));
            return;
          }
        }

        next();
      });
    },
    generateBundle(_options, bundle) {
      // Remove empty JS entry stub generated alongside the CSS-only `cascade` entry
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (
          chunk.type === 'chunk' &&
          chunk.name === 'cascade' &&
          chunk.code.trim().length === 0
        ) {
          delete bundle[fileName];
        }
      }
    },
    closeBundle() {
      if (!isBuild) return;
      fs.mkdirSync(path.dirname(MENU_DEST), { recursive: true });
      fs.copyFileSync(MENU_SRC, MENU_DEST);
    },
  };
}

export default defineConfig(({ command }) => ({
  base: command === 'build' ? './' : '/',
  plugins: [openbridgeLuciPlugin(), pruneCssPlugin(), licensesPlugin()],
  server: {
    port: 5173,
    open: false,
  },
  build: {
    outDir: path.resolve(__dirname, '../htdocs/luci-static/openbridge'),
    emptyOutDir: true,
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: 'esbuild',
    cssCodeSplit: true,
    assetsInlineLimit: 0,
    sourcemap: false,
    rollupOptions: {
      input: {
        'openbridge-shell': path.resolve(__dirname, 'src/shell/openbridge-shell.js'),
        cascade: path.resolve(__dirname, 'src/styles/index.css'),
      },
      output: {
        format: 'es',
        entryFileNames: '[name].js',
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames(assetInfo) {
          const names = assetInfo.names || (assetInfo.name ? [assetInfo.name] : []);
          if (names.some((n) => n.endsWith('.css'))) {
            return 'cascade.css';
          }
          return '[name][extname]';
        },
      },
    },
  },
}));
