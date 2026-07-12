import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getDesktopSources: () => ipcRenderer.invoke("desktop:getSources"),
});

contextBridge.exposeInMainWorld('envParams', {
  NODE_ENV: process.env.NODE_ENV,
  LOGGER_ENABLED: process.env.LOGGER_ENABLED,
  WS_IP: process.env.WS_IP,
  WS_PORT: process.env.WS_PORT,
});

