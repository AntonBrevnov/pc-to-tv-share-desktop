import type { InputHTMLAttributes } from 'react';
import classNames from 'classnames';
import { forwardRef } from 'react';
import styles from './default-input.module.scss';

interface DefaultInputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  label?: string;
  caption?: string;
  isDisabled?: boolean;
  hasError?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const DefaultInput = forwardRef<HTMLInputElement, DefaultInputProps>(
  (
    {
      className,
      label,
      caption,
      isDisabled = false,
      hasError = false,
      leftIcon,
      rightIcon,
      ...props
    },
    ref,
  ) => {
    const inputClassName = classNames(
      styles.input,
      isDisabled && styles.inputDisabled,
      hasError && styles.inputError,
      !!leftIcon && styles.inputWithLeftIcon,
      !!rightIcon && styles.inputWithRightIcon,
      className,
    );

    const captionClassName = classNames(styles.caption, hasError && styles.captionError);

    return (
      <div>
        {label && <label className={styles.label}>{label}</label>}
        <div className={styles.inputWrapper}>
          {leftIcon && <div className={styles.leftIcon}>{leftIcon}</div>}
          <input ref={ref} className={inputClassName} disabled={isDisabled} {...props} />
          {rightIcon && <div className={styles.rightIcon}>{rightIcon}</div>}
        </div>
        {caption && <div className={captionClassName}>{caption}</div>}
      </div>
    );
  },
);

DefaultInput.displayName = 'DefaultInput';

