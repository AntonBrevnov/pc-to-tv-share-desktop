import './app.scss';

import { FC } from 'react';
import { MainScreen } from './screens';
import { ModalProvider } from './providers';

export const App: FC = () => {
  return (
    <ModalProvider>
      <MainScreen />
    </ModalProvider>
  );
};
