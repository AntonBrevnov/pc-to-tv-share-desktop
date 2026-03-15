import { BrowserWindow, app } from 'electron';

import { initServer } from './server';
import { Server } from 'socket.io';

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

let mainWindow: BrowserWindow | null = null;
let server: Server | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 820,
    height: 640,
    minWidth: 820,
    minHeight: 640,
    center: true,
    autoHideMenuBar: true,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      devTools: process.env.DEVTOOLS === 'true',
    },
  });

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);
}

function initApplication() {
  createWindow();
  server = initServer();
}

function closeApp() {
  if (BrowserWindow.getAllWindows().length) {
    server?.close();
    app.quit();
    return;
  }
}

app.on('ready', initApplication);

app.on('before-quit', closeApp);

