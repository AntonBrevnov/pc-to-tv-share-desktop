import { AddDeviceFormType, addDeviceFormDefaultValues, addDeviceFormResolver } from '../lib';

import { ModalMethods } from '@/shared/ui';
import { useDeviceStore } from '../store';
import { useForm } from 'react-hook-form';
import { useRef } from 'react';

export const useAddDeviceForm = () => {
  const addDeviceModalRef = useRef<ModalMethods>(null);

  const { addDevice } = useDeviceStore();

  const { control, handleSubmit, reset } = useForm<AddDeviceFormType>({
    resolver: addDeviceFormResolver,
    mode: 'onChange',
    reValidateMode: 'onChange',
    defaultValues: addDeviceFormDefaultValues,
  });

  const onSubmit = handleSubmit(values => {
    addDevice(values);
    reset();
    addDeviceModalRef.current?.close();
  });

  const openAddDeviceModal = () => {
    addDeviceModalRef.current?.open();
  };

  return {
    control,
    onSubmit,
    addDeviceModalRef,
    openAddDeviceModal,
  };
};

