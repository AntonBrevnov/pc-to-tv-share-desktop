import { DeviceInfo } from "@/shared/types/device";
import { useState } from "react";
import { v4 } from 'uuid';

export const useGetDevices = () => {
    const [devices, setDevices] = useState<DeviceInfo[]>([]);

    const addDevice = () => {
        const newDeviceId = v4();
        setDevices(prev => [
          ...prev,
          { id: newDeviceId, name: 'TV', ipAddress: '192.168.0.0', port: '9922' },
        ]);
    }

    return {
      devices,
      addDevice
    };
};