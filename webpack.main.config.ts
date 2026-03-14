import path from 'path';

import { BytenodeWebpackPlugin } from '@herberttn/bytenode-webpack-plugin';
import Dotenv from 'dotenv-webpack';
import type { Configuration } from 'webpack';

import { rules } from './webpack.rules';

export const mainConfig: Configuration = {
  /**
   * This is the main entry point for your application, it's the first file
   * that runs in the main process.
   */
  entry: { index: './src/electron/main.ts' },
  // Put your normal webpack config below here
  module: {
    rules,
  },
  output: {
    filename: '[name].js',
    devtoolModuleFilenameTemplate: '[absolute-resource-path]',
  },
  plugins: [new Dotenv(), new BytenodeWebpackPlugin({ compileForElectron: true })],
  target: 'electron-main',
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.json'],
    alias: {
      '~': path.resolve(__dirname, 'src/electron/'),
    },
  },
};
