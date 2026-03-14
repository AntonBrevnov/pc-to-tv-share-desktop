import type { ReactNode } from 'react';
import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './default-button.module.scss';

type ButtonType = 'button' | 'submit' | 'reset';

interface DefaultButtonProps {
  className?: string;
  type?: ButtonType;
  isDisabled?: boolean;
  text: string;
  left?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
}

export const DefaultButton = forwardRef<HTMLButtonElement, DefaultButtonProps>(
  ({ className, type, isDisabled = false, text, left, right, onClick }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={classNames(styles.button, className)}
        disabled={isDisabled}
        onClick={onClick}
      >
        <span className={styles.buttonContent}>
          {left && <span className={styles.buttonIcon}>{left}</span>}
          {text}
          {right && <span className={styles.buttonIcon}>{right}</span>}
        </span>
      </button>
    );
  },
);

DefaultButton.displayName = 'DefaultButton';
