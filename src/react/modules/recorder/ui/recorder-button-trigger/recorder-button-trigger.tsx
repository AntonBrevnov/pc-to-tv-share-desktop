import { FC, useState } from 'react';

import classNames from 'classnames';
import styles from './recorder-button-trigger.module.scss';

interface RecorderButtonTriggerProps {
  className?: string;
  isDisabled?: boolean;
  onClick(isEnabled: boolean): Promise<boolean>;
}

export const RecorderButtonTrigger: FC<RecorderButtonTriggerProps> = ({
  className,
  isDisabled = false,
  onClick,
}) => {
  const [isRecording, setIsRecording] = useState(false);

  const handleClick = async () => {
    const success = await onClick(!isRecording);

    if (success) {
      setIsRecording(prev => !prev);
    }
  };

  return (
    <button
      className={classNames(styles.root, className)}
      type="button"
      disabled={isDisabled}
      onClick={handleClick}
    >
      <span className={styles.text}>{isRecording ? 'ВЫКЛ' : 'ВКЛ'}</span>
    </button>
  );
};

