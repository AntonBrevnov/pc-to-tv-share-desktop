import { Buttons, Inputs, Modal, ModalMethods } from '@/shared/ui';
import { Control, Controller } from 'react-hook-form';

import { AddDeviceFormType } from '../../lib';
import { forwardRef } from 'react';
import styles from './add-device.module.scss';

interface AddDeviceProps {
  control: Control<AddDeviceFormType>;
  onSubmit(): void;
}

export const AddDeviceModal = forwardRef<ModalMethods, AddDeviceProps>(
  ({ control, onSubmit }, ref) => {
    return (
      <Modal ref={ref} className={styles.root}>
        <form className={styles.form} onSubmit={onSubmit}>
          <h1 className={styles.title}>Новое устройство</h1>

          <Controller
            control={control}
            name="name"
            render={({ field, fieldState: { error } }) => (
              <Inputs.DefaultInput
                {...field}
                placeholder="Имя устройства"
                hasError={!!error?.message}
                caption={error?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="ip"
            render={({ field, fieldState: { error } }) => (
              <Inputs.DefaultInput
                {...field}
                placeholder="IP устройства"
                hasError={!!error?.message}
                caption={error?.message}
              />
            )}
          />

          <Buttons.DefaultButton type="submit" text="Добавить" />
        </form>
      </Modal>
    );
  },
);

AddDeviceModal.displayName = 'AddDeviceModal';

