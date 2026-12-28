'use strict';
const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const appPath = path.join(__dirname, '..', 'index.html');
const entryURL = pathToFileURL(appPath).href;
const smokeTest = process.argv.includes('--smoke-test');
let window;
let exitTimer;

function finishSmoke(code, message) {
  clearTimeout(exitTimer);
  console.log(message);
  app.exit(code);
}

function createWindow() {
  window = new BrowserWindow({
    title: 'Zmajevi',
    width: 1440, height: 900, minWidth: 800, minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#edf0f1',
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      spellcheck: false
    }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', (event, url) => {
    if (url !== entryURL) event.preventDefault();
  });
  window.webContents.on('will-redirect', event => event.preventDefault());
  window.webContents.on('will-attach-webview', event => event.preventDefault());
  window.once('ready-to-show', () => { if (!smokeTest) window.show(); });
  window.on('closed', () => { window = null; });
  if (smokeTest) {
    exitTimer = setTimeout(() => finishSmoke(1, 'Desktop smoke test timed out'), 45000);
    window.webContents.once('did-fail-load', (_event, code, message) => {
      finishSmoke(1, `Load failed: ${code} ${message}`);
    });
    window.webContents.once('did-finish-load', async () => {
      try {
        const ok = await window.webContents.executeJavaScript(`
          document.title === 'Zmajevi' &&
          !!document.getElementById('canvas') &&
          !!document.getElementById('themeToggle') &&
          !!document.getElementById('langEN') &&
          typeof window.require === 'undefined'
        `);
        finishSmoke(ok ? 0 : 1, ok ? 'Desktop smoke test passed' : 'Missing editor or unexpected Node access');
      } catch (error) {
        finishSmoke(1, String(error));
      }
    });
  }
  window.loadFile(appPath).catch(error => {
    console.error(error);
    app.exit(1);
  });
}

app.whenReady().then(() => {
  app.setAppUserModelId('io.github.br457.zmajevi');
  Menu.setApplicationMenu(null);
  // The editor is offline. Do not grant camera, microphone, location or other web permissions.
  const ses = session.defaultSession;
  ses.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  ses.setPermissionCheckHandler(() => false);
  ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] }, (_details, callback) => callback({ cancel: true }));
  ses.on('will-download', (_event, item) => {
    item.setSaveDialogOptions({ title: 'Save Zmajevi export', defaultPath: path.join(app.getPath('downloads'), path.basename(item.getFilename())) });
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
