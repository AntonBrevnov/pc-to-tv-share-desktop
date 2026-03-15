import { Devices, Recorder } from '@/modules';

import classNames from 'classnames';
import styles from './main-screen.module.scss';
import { useState } from 'react';

export const MainScreen = () => {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>();

  const { devices, addDevice } = Devices.useGetDevices();

    return (
      <div className={styles.root}>
        <div className={styles.section}>
          <Devices.DevicesList
            devices={devices}
            selectedDeviceId={selectedDeviceId}
            onDeviceClick={setSelectedDeviceId}
            onAddButtonClick={addDevice}
          />
        </div>

        <div className={classNames(styles.recorderSection, styles.section)}>
          <Recorder.RecorderButtonTrigger isDisabled={!selectedDeviceId} onClick={() => {}} />
        </div>
      </div>
    );
}