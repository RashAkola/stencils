import { Config } from '@stencil/core';
import alias from '@rollup/plugin-alias';
import path from 'path';

export const config: Config = {
  namespace: 'webapp-source',
  
  rollupPlugins: {
    before: [
      alias({
        entries: [
          {
            find: 'animejs/lib/anime.esm.js',
            replacement: path.resolve(__dirname, 'node_modules/animejs/index.js'), // CommonJS build
          },
        ],
      }),
    ],
    after: [],
  },

  outputTargets: [
    {
      type: 'dist',
      esmLoaderPath: '../loader',
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'auto-define-custom-elements',
      externalRuntime: false,
    },
    {
      type: 'docs-readme',
    },
  ],

  testing: {
    browserHeadless: "shell",
  },
};
