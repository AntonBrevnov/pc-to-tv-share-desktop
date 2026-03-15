import { Devices, Recorder } from '@/modules';

import { SelectedDevicePopup } from '@/modules/devices';
import classNames from 'classnames';
import styles from './main-screen.module.scss';
import { WebRTC } from '@/shared/services/webrtc';

export const MainScreen = () => {
  const { addDeviceModalRef, openAddDeviceModal, control, onSubmit } = Devices.useAddDeviceForm();
  const { devices, selectedDeviceId, selectDevice } = Devices.useDeviceStore();

  const handleRecorderClick = async (isEnabled: boolean) => {
    if (isEnabled) {
      return WebRTC.connect();
    } else {
      return WebRTC.disconnect();
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.section}>
        <Devices.DevicesList
          devices={devices}
          selectedDeviceId={selectedDeviceId}
          onDeviceClick={selectDevice}
          onAddButtonClick={openAddDeviceModal}
        />
      </div>

      <div className={classNames(styles.recorderSection, styles.section)}>
        <SelectedDevicePopup />
        <Recorder.RecorderButtonTrigger
          isDisabled={!selectedDeviceId}
          onClick={handleRecorderClick}
        />
      </div>

      <Devices.AddDeviceModal ref={addDeviceModalRef} control={control} onSubmit={onSubmit} />
    </div>
  );
};

