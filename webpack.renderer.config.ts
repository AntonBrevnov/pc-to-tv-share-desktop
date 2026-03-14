import path from 'path';

import Dotenv from 'dotenv-webpack';
import type { Configuration } from 'webpack';

import { plugins } from './webpack.plugins';
import { rules } from './webpack.rules';

rules.push({
  test: /\.(s*)css$/,
  use: [
    { loader: 'style-loader' },
    {
      loader: 'css-loader',
      options: {
        modules: {
          localIdentName: '[name]__[local]_[hash:base64:5]',
        },
      },
    },
    {
      loader: 'sass-loader',
      options: {
        additionalData: `
          @import "${path.join(__dirname, 'src/react-app/assets/styles/_variables.scss')}";
          @import "${path.join(__dirname, 'src/react-app/assets/styles/_mixins.scss')}";
          @import "${path.join(__dirname, 'src/react-app/assets/styles/_typography.scss')}";
        `,
      },
    },
  ],
});

export const rendererConfig: Configuration = {
  module: {
    rules,
  },
  plugins: [...plugins, new Dotenv()],
  resolve: {
    extensions: ['.js', '.ts', '.jsx', '.tsx', '.css', '.scss'],
    alias: {
      '@': path.resolve(__dirname, 'src/react-app/'),
    },
  },
};
