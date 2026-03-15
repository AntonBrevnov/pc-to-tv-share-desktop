import { FC, ReactNode } from 'react';

import { ToastContainer } from 'react-toastify';

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: FC<ToastProviderProps> = ({ children }) => {
  return (
    <>
      {children}
      <ToastContainer position="bottom-right" autoClose={2000} />
    </>
  );
};

