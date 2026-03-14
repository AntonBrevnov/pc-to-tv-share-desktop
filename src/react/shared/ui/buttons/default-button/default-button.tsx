import type { ReactNode } from 'react';
import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './default-button.module.scss';

type ButtonVariant = 'primary' | 'secondary';
type ButtonType = 'button' | 'submit' | 'reset';

interface DefaultButtonProps {
  className?: string;
  variant?: ButtonVariant;
  type?: ButtonType;
  isDisabled?: boolean;
  text: string;
  left?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
}

export const DefaultButton = forwardRef<HTMLButtonElement, DefaultButtonProps>(
  (
    { className, variant = 'primary', type, isDisabled = false, text, left, right, onClick },
    ref,
  ) => {
    const buttonClass = classNames(styles.button, styles[`button--${variant}`], className);

    return (
      <button ref={ref} type={type} className={buttonClass} disabled={isDisabled} onClick={onClick}>
        <span className={styles.button__content}>
          {left && <span className={styles.button__icon}>{left}</span>}
          {text}
          {right && <span className={styles.button__icon}>{right}</span>}
        </span>
      </button>
    );
  },
);

DefaultButton.displayName = 'DefaultButton';
