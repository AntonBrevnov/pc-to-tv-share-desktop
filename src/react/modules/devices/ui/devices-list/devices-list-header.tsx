import { Buttons } from '@/shared/ui';
import { FC } from 'react';

import styles from './devices-list-header.module.scss';

interface DevicesListHeaderProps {
  withAddButton?: boolean;
  onAddButtonClick?(): void;
}

export const DevicesListHeader: FC<DevicesListHeaderProps> = ({
  withAddButton = false,
  onAddButtonClick,
}) => {
  return (
    <div className={styles.root}>
      <div className={styles.title}>Устройства</div>
      
      {withAddButton && <Buttons.IconButton onClick={onAddButtonClick}>+</Buttons.IconButton>}
    </div>
  );
};
