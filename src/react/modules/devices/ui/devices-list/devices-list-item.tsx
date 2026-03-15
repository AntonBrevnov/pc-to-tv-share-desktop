import { DeviceInfo } from '@/shared/types/device';
import { FC } from 'react';
import styles from './devices-list-item.module.scss';
import classNames from 'classnames';

interface DeviceListItemProps {
  isSelected?: boolean;
  device: DeviceInfo;
  onClick(id: string): void;
}

export const DeviceListItem: FC<DeviceListItemProps> = ({
  isSelected = false,
  device,
  onClick,
}) => {
  const handleClick = () => {
    onClick(device.id);
  };

  const rootClassName = classNames(styles.root, isSelected && styles.rootSelected);

  return (
    <li className={rootClassName} onClick={handleClick}>
      <div>
        <div className={styles.title}>{device.name}</div>
        <div className={styles.subtitle}>
          {device.ipAddress}:{device.port}
        </div>
      </div>
    </li>
  );
};