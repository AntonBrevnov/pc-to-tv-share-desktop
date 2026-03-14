import { FC } from 'react';
import { LOGGER_ENABLED, NODE_ENV } from './lib/env';
import { Logger } from './services/logger';

export const App: FC = () => {
  Logger.scope('Test').log('HEELOL!');

  return (
    <div>Hello react app in Electron {LOGGER_ENABLED}, {NODE_ENV}</div>
  );
};
