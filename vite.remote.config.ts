import path from 'path';

import { federation } from '@module-federation/vite';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';
import tsconfigPaths from 'vite-tsconfig-paths';

// eslint-disable-next-line import/no-default-export
export default defineConfig({
  envPrefix: 'APP_',
  server: {
    port: 3001,
    open: true,
  },
  preview: {
    port: 81,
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
      // Здесь указывается имя микрофронта
      name: 'frontend-remote',
      // Здесь указывается имя файла, который является входной точкой микрофронта
      filename: 'frontend-remote-entry.js',
      // Здесь указываются модули, которые экспортируются из микрофронта
      exposes: {
        './remoteRoute': './src/pages/remotePage/index.ts',
      },
      // Тут обязательно нужно указать все общие зависимости, которые указаны в host-приложении!
      shared: [
        'react',
        'react-dom',
        '@ff/ui-kit',
        'react-router',
        '@tanstack/react-query',
      ],
    }),
  ],
  build: {
    target: 'esnext',
  },
});
