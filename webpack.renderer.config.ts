import type { Configuration } from 'webpack';
import Dotenv from 'dotenv-webpack';
import path from 'path';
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
          namedExport: false,
          localIdentName: '[name]__[local]_[hash:base64:5]',
        },
      },
    },
    {
      loader: 'sass-loader',
      options: {
        additionalData: `
          @use "@/shared/styles/main.scss" as *;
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
      '@': path.resolve(__dirname, 'src/react/'),
    },
  },
};
