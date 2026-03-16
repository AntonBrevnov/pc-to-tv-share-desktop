import type { ReactNode } from 'react';
import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './icon-button.module.scss';

type ButtonType = 'button' | 'submit' | 'reset';

interface IconButtonProps {
  className?: string;
  type?: ButtonType;
  isDisabled?: boolean;
  children: ReactNode;
  onClick?: () => void;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, type = 'button', isDisabled = false, children, onClick }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={classNames(styles.button, className)}
        disabled={isDisabled}
        onClick={onClick}
      >
        <span className={styles.buttonContent}>{children}</span>
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';