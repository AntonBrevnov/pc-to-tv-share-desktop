import { DeviceInfo } from '@/shared/types/entities/device';
import { DeviceListItem } from './devices-list-item';
import { DevicesListEmpty } from './devices-list-empty';
import { DevicesListHeader } from './devices-list-header';
import { FC } from 'react';
import styles from './devices-list.module.scss';

interface DevicesListProps {
  devices: DeviceInfo[];
  selectedDeviceId?: string;
  onAddButtonClick(): void;
  onDeviceClick(id: string): void;
}

export const DevicesList: FC<DevicesListProps> = ({
    devices,
    selectedDeviceId = 'unknown',
    onAddButtonClick,
    onDeviceClick,
}) => {
    if (!devices.length) {
        return (
          <div className={styles.root}>
            <DevicesListHeader />
            <DevicesListEmpty onAddButtonClick={onAddButtonClick} />
          </div>
        );
    }

    return (
      <div className={styles.root}>
        <DevicesListHeader withAddButton onAddButtonClick={onAddButtonClick} />

        <ul className={styles.list}>
          {devices.map(device => (
            <DeviceListItem
              key={device.id}
              isSelected={device.id === selectedDeviceId}
              device={device}
              onClick={onDeviceClick}
            />
          ))}
        </ul>
      </div>
    );
};
