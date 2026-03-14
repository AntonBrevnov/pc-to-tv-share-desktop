import type { InputHTMLAttributes } from 'react';
import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './default-input.module.scss';

interface DefaultInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  isDisabled?: boolean;
  hasError?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const DefaultInput = forwardRef<HTMLInputElement, DefaultInputProps>(
  ({ className, isDisabled = false, hasError = false, leftIcon, rightIcon, ...props }, ref) => {
    const inputClass = classNames(
      styles.input,
      {
        [styles['input--disabled']]: isDisabled,
        [styles['input--error']]: hasError,
        [styles['input--with-left-icon']]: !!leftIcon,
        [styles['input--with-right-icon']]: !!rightIcon,
      },
      className,
    );

    return (
      <div className={styles.inputWrapper}>
        {leftIcon && <div className={styles.leftIcon}>{leftIcon}</div>}
        <input ref={ref} className={inputClass} disabled={isDisabled} {...props} />
        {rightIcon && <div className={styles.rightIcon}>{rightIcon}</div>}
      </div>
    );
  },
);

DefaultInput.displayName = 'DefaultInput';