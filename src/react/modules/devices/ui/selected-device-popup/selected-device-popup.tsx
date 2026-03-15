import { FC, useMemo } from 'react';

import classNames from 'classnames';
import styles from './selected-device-popup.module.scss';
import { useDeviceStore } from '../../store';

interface SelectedDevicePopupProps {
  isConnected?: boolean;
  isConnecting?: boolean;
}

export const SelectedDevicePopup: FC<SelectedDevicePopupProps> = ({
  isConnected = false,
  isConnecting = false,
}) => {
  const { devices, selectedDeviceId } = useDeviceStore();

  const selectedDevice = useMemo(() => {
    return devices.find(device => device.id === selectedDeviceId);
  }, [devices, selectedDeviceId]);

  const rootClassName = classNames(styles.root, !!selectedDevice && styles.rootVisible);
  const statusClassName = classNames(
    styles.status,
    isConnected && styles.statusConnected,
    !isConnected && styles.statusError,
  );

  return (
    <div className={rootClassName}>
      {selectedDevice && (
        <>
          <div className={styles.titleWrapper}>
            <span className={styles.name}>{selectedDevice?.name}</span>
            <span className={statusClassName}>Not connected</span>
          </div>
          <div className={styles.ipAddress}>{selectedDevice?.ip}</div>
        </>
      )}
    </div>
  );
};

