export interface DeviceInfo {
  id: string;
  name: string;
  ip: string;
  port: string;
}

export interface DesktopSource {
  id: string;
  name: string;
  displayId: string;
  thumbnail: string;
  appIcon: string | null;
}