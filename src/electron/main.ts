import {
  BrowserWindow,
  DesktopCapturerSource,
  app,
  desktopCapturer,
  ipcMain,
  session,
} from 'electron';

import { Server } from 'socket.io';
import { initServer } from './server';

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

let mainWindow: BrowserWindow | null = null;
let server: Server | null = null;
let selectedSource: DesktopCapturerSource | null = null;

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

  mainWindow.webContents.session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [
          "default-src 'self' 'unsafe-inline' 'unsafe-eval' data: ws: http:",
        ],
      },
    });
  });
}

function initApplication() {
  server = initServer();

  createWindow();

  ipcMain.handle('desktop:getSources', async () => {
    const sources = await desktopCapturer.getSources({
      types: ['screen', 'window'],
      thumbnailSize: {
        width: 320,
        height: 180,
      },
      fetchWindowIcons: true,
    });

    return sources.map(source => ({
      id: source.id,
      name: source.name,
      displayId: source.display_id,
      thumbnail: source.thumbnail.toDataURL(),
      appIcon: source.appIcon?.toDataURL() ?? null,
    }));
  });

  ipcMain.handle('desktop:setSource', async (_, id) => {
    const sources = await desktopCapturer.getSources({
      types: ['screen', 'window'],
    });

    selectedSource = sources.find(s => s.id === id) ?? null;
  });

  session.defaultSession.setDisplayMediaRequestHandler((_, callback) => {
    desktopCapturer.getSources({ types: ['screen', 'window'] }).then(sources => {
      callback({ video: selectedSource ?? sources[0], audio: 'loopback' });
    });
  });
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
