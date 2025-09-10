import path from 'path';

import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import tsconfigPaths from 'vite-tsconfig-paths';

// eslint-disable-next-line import/no-default-export
export default defineConfig({
  server: {
    port: 3000,
    open: true,
  },
  preview: {
    port: 80,
    open: true,
  },
  plugins: [
    react(),
    checker({
      typescript: { tsconfigPath: './tsconfig.app.json' },
      stylelint: { lintCommand: 'stylelint "src/**/*.css"' },
      eslint: { lintCommand: 'eslint .', useFlatConfig: true },
    }),
    tsconfigPaths({
      projects: [path.resolve(__dirname, 'tsconfig.app.json')],
    }),
    federation({
      name: 'frontend-host',
      filename: 'frontend-host-entry.js',
      library: { type: 'module' },
      manifest: {
        fileName: 'mf-manifest.json',
        disableAssetsAnalyze: false,
      },
      shared: [
        'react',
        'react-dom',
        '@ff/ui-kit',
        'react-router',
        '@tanstack/react-query',
      ],
      shareStrategy: 'loaded-first',
    }),
  ],
});
