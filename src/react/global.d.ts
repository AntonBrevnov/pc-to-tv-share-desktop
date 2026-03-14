export declare global {
  interface Window {
    envParams: Record<string, string>;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    electronAPI: Record<string, any>;
  }
}
