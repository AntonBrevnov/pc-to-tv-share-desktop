import { Devices, Recorder } from '@/modules';

import { SelectedDevicePopup } from '@/modules/devices';
import classNames from 'classnames';
import styles from './main-screen.module.scss';

export const MainScreen = () => {
  const { addDeviceModalRef, openAddDeviceModal, control, onSubmit } = Devices.useAddDeviceForm();
  const { devices, selectedDeviceId, selectDevice } = Devices.useDeviceStore();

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
        <Recorder.RecorderButtonTrigger isDisabled={!selectedDeviceId} onClick={() => {}} />
      </div>

      <Devices.AddDeviceModal ref={addDeviceModalRef} control={control} onSubmit={onSubmit} />
    </div>
  );
};

