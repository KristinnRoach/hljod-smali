import { defineConfig, lazyPlugins } from 'vite-plus';
import { execFileSync } from 'node:child_process';
import { basename, dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { VitePWA } from 'vite-plugin-pwa';
import solidPlugin from 'vite-plugin-solid';

// LOCAL_WEB_AUDIO=1 points @kidlib/web-audio at the sibling repo's
// dist instead of the published package (falling back to the main checkout's
// sibling when running from a linked git worktree). Run `vpr watch` in that
// repo so dist rebuilds on edit. Unset to go back to npm.
// Any other value is used as the path to a web-audio checkout or worktree.
function resolveDefaultLocalWebAudio(): string {
  const sibling = resolve(import.meta.dirname, '../kidlib/web-audio');
  if (existsSync(sibling)) return sibling;

  try {
    const rawCommonDir = execFileSync('git', ['rev-parse', '--git-common-dir'], {
      cwd: import.meta.dirname,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (rawCommonDir) {
      const commonDir = resolve(import.meta.dirname, rawCommonDir);
      const mainCheckout = basename(commonDir) === '.git' ? dirname(commonDir) : commonDir;
      return resolve(mainCheckout, '../kidlib/web-audio');
    }
  } catch {
    // Not a git checkout or git unavailable; keep the direct sibling path.
  }

  return sibling;
}

const localWebAudio = process.env.LOCAL_WEB_AUDIO
  ? process.env.LOCAL_WEB_AUDIO === '1'
    ? resolveDefaultLocalWebAudio()
    : resolve(process.env.LOCAL_WEB_AUDIO)
  : null;

if (localWebAudio) {
  if (!existsSync(`${localWebAudio}/dist/index.js`)) {
    throw new Error(
      `LOCAL_WEB_AUDIO set but ${localWebAudio}/dist is missing. Run \`vpr build\` there.`,
    );
  }
  console.log(`Using linked local web-audio package: ${localWebAudio}/dist`);
}

export default defineConfig({
  staged: {
    '*': 'vp check --fix --no-error-on-unmatched-pattern',
  },
  fmt: {
    singleQuote: true,
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    // node, not jsdom. jsdom has no Web Audio and no layout, so it
    // can't test this app's audio or SVG geometry -- Playwright covers those.
    // For real component tests use Vitest browser mode, not jsdom.
    environment: 'node',
    // tests/ belongs to Playwright (see playwright.config.ts); unit tests live
    // next to their module under src/.
    exclude: ['tests/**', 'node_modules/**', 'dist/**'],
  },
  lint: {
    // Vendored third-party widget we don't maintain; its lint noise isn't actionable.
    ignorePatterns: ['src/io/webaudio-keyboard.js'],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: {
      'vite-plus/prefer-vite-plus-imports': 'error',
      // Solid assigns `let el;` through ref={}, which oxlint can't see. The rule
      // has no options, and oxlint has no Solid plugin, so it's off wholesale.
      'no-unassigned-vars': 'off',
    },
    options: { typeAware: true, typeCheck: true },
    overrides: [
      {
        // docs/CONVENTIONS.md: shared code never depends on a feature.
        files: ['src/ui/**', 'src/lib/**'],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                {
                  // Allow-list, so new feature folders are covered without edits here.
                  group: [
                    '@/**',
                    '../**',
                    './../**',
                    '!@/ui/**',
                    '!@/lib/**',
                    '!@/assets/**',
                    '@/**/../**',
                  ],
                  message: 'ui/ and lib/ may only import from ui/, lib/, assets/ and packages.',
                },
              ],
            },
          ],
        },
      },
    ],
  },
  base: './',

  plugins: lazyPlugins(() => [
    solidPlugin(),
    VitePWA({
      registerType: 'autoUpdate', // Automatically update the service worker
      injectRegister: false,
      // injectRegister:false stops the plugin from defaulting these on for
      // autoUpdate (see its index.js), and the autoUpdate client only reloads
      // on 'activated' -- it never sends SKIP_WAITING. Without them the new
      // worker waits forever and you have to click skipWaiting by hand.
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
      },
      includeAssets: [
        'icons/favicon.svg',
        'icons/favicon.ico',
        'icons/apple-touch-icon-180x180.png',
      ], // assets to cache
      manifest: {
        // Stable install identity. Decoupled from start_url so the app can move
        // paths without orphaning installed instances. Do not change.
        id: '/hljod-smali/',
        name: 'Hljóð-Smali',
        short_name: 'HljóðSmali',
        description: 'Sampler Instrument',
        theme_color: '#666',
        icons: [
          {
            src: 'icons/pwa-64x64.png',
            sizes: '64x64',
            type: 'image/png',
          },
          {
            src: 'icons/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      devOptions: {
        enabled: false, // enable PWA in dev for testing
      },
    }),
  ]),

  server: {
    hmr: {
      overlay: false,
    },
    port: Number(process.env.PORT) || 3000,
    // Fail instead of drifting to another port: the AudioPipe receiver only accepts known origins.
    strictPort: true,
    open: true,
    host: true, // Allow access from network
    ...(localWebAudio && { fs: { allow: ['.', localWebAudio] } }),
  },

  build: {
    sourcemap: true,
  },

  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      ...(localWebAudio && { '@kidlib/web-audio': `${localWebAudio}/dist` }),
    },
  },
});
