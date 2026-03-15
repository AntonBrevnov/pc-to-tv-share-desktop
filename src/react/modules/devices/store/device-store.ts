import { DeviceInfo } from '@/shared/types/entities/device';
import { create } from 'zustand';
import { v4 } from 'uuid';

interface DeviceStoreProperties {
  devices: DeviceInfo[];
  selectedDeviceId?: string;
}

interface DeviceStoreActions {
  addDevice(params: { name: string; ip: string }): void;
  removeDevice(id: string): void;
  selectDevice(id?: string): void;
}

type DeviceStoreType = DeviceStoreProperties & DeviceStoreActions;

const initialState: DeviceStoreProperties = {
  devices: [],
  selectedDeviceId: undefined,
};

export const useDeviceStore = create<DeviceStoreType>()((set, get) => ({
  ...initialState,
  addDevice(params) {
    const newDeviceId = v4();
    const newDevicePort = '9922';
    const prevState = get().devices;

    set({ devices: [...prevState, { id: newDeviceId, port: newDevicePort, ...params }] });
  },
  removeDevice(id) {
    const prevState = get().devices;
    set({ devices: prevState.filter(device => device.id !== id) });
  },
  selectDevice(id) {
    set({ selectedDeviceId: id });
  },
}));

