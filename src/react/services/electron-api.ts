export const electronAPI = {
  getAppVersion: (): Promise<string> => {
    return window.electronAPI.getAppVersion();
  },
}