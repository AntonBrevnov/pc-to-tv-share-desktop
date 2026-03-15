import { ReactNode, forwardRef, useImperativeHandle, useState } from 'react';

import ReactModal from 'react-modal';
import { modalStyles } from './modal.styles';

export interface ModalMethods {
    open(): void;
    close(): void;
}

interface ModalProps {
  className?: string;
  overlayClassName?: string;
  portalClassName?: string;
  children?: ReactNode[];
}

export const Modal = forwardRef<ModalMethods, ModalProps>(
  ({ className, overlayClassName, portalClassName, children }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleOpen = () => setIsVisible(true);
    const handleClose = () => setIsVisible(false);

    useImperativeHandle(ref, () => ({
      open: handleOpen,
      close: handleClose,
    }));

    return (
      <ReactModal
        isOpen={isVisible}
        onRequestClose={handleClose}
        style={modalStyles}
        className={className}
        overlayClassName={overlayClassName}
        portalClassName={portalClassName}
      >
        {children}
      </ReactModal>
    );
  },
);

Modal.displayName = 'Modal';