import { Devices, Recorder } from '@/modules';

import classNames from 'classnames';
import styles from './main-screen.module.scss';

export const MainScreen = () => {
    return (
      <div className={styles.root}>
        <div className={styles.section}>
          <Devices.DevicesList
            devices={[
              {
                id: '1',
                name: 'Android TV',
                ipAddress: '192.168.0.0',
                port: '27015',
              },
            ]}
            onDeviceClick={() => {}}
            onAddButtonClick={() => {}}
          />
        </div>

        <div className={classNames(styles.recorderSection, styles.section)}>
          <Recorder.RecorderButtonTrigger onClick={() => {}} />
        </div>
      </div>
    );
}