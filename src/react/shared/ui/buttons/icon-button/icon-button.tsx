import type { ReactNode } from 'react';
import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './icon-button.module.scss';

type ButtonVariant = 'primary' | 'secondary';
type ButtonType = 'button' | 'submit' | 'reset';

interface IconButtonProps {
  className?: string;
  variant?: ButtonVariant;
  type?: ButtonType;
  isDisabled?: boolean;
  children: ReactNode;
  onClick?: () => void;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    { className, variant = 'primary', type = 'button', isDisabled = false, children, onClick },
    ref,
  ) => {
    const buttonClass = classNames(styles.button, styles[`button--${variant}`], className);

    return (
      <button ref={ref} type={type} className={buttonClass} disabled={isDisabled} onClick={onClick}>
        <span className={styles.button__content}>{children}</span>
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';