import './app.scss';

import { ModalProvider, ToastProvider } from './providers';

import { FC } from 'react';
import { MainScreen } from './screens';

export const App: FC = () => {
  return (
    <ToastProvider>
      <ModalProvider>
        <MainScreen />
      </ModalProvider>
    </ToastProvider>
  );
};

