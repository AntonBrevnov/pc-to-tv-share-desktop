import { FC, useState } from 'react';

import styles from './recorder-button-trigger.module.scss';
import classNames from 'classnames';

interface RecorderButtonTriggerProps {
  className?: string;
  isDisabled?: boolean;
  onClick(): void;
}

export const RecorderButtonTrigger: FC<RecorderButtonTriggerProps> = ({
  className,
  isDisabled = false,
  onClick,
}) => {
  const [isRecording, setIsRecording] = useState(false);

  const handleClick = () => {
    onClick();
    setIsRecording(prev => !prev);
  };

  return (
    <button className={classNames(styles.root, className)} type="button" disabled={isDisabled} onClick={handleClick}>
      <span className={styles.text}>{isRecording ? 'ВЫКЛ' : 'ВКЛ'}</span>
    </button>
  );
};
