import { ReactNode, forwardRef, useImperativeHandle, useState } from 'react';

import ReactModal from 'react-modal';
import classNames from 'classnames';
import styles from './modal.module.scss';

export interface ModalMethods {
  open(): void;
  close(): void;
}

interface ModalProps {
  className?: string;
  overlayClassName?: string;
  portalClassName?: string;
  children?: ReactNode | ReactNode[];
}

export const Modal = forwardRef<ModalMethods, ModalProps>(
  ({ className, overlayClassName: outerOverlayClassName, portalClassName, children }, ref) => {
    const [isVisible, setIsVisible] = useState(false);

    const handleOpen = () => setIsVisible(true);
    const handleClose = () => setIsVisible(false);

    useImperativeHandle(ref, () => ({
      open: handleOpen,
      close: handleClose,
    }));

    const modalClassName = classNames(styles.modal, className);

    const overlayClassName = classNames(styles.overlay, outerOverlayClassName);

    return (
      <ReactModal
        isOpen={isVisible}
        onRequestClose={handleClose}
        className={modalClassName}
        overlayClassName={overlayClassName}
        portalClassName={portalClassName}
      >
        {children}
      </ReactModal>
    );
  },
);

Modal.displayName = 'Modal';

