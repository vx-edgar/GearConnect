const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({ width: 1440, height: 900, title: 'Gear Connect', icon: path.join(__dirname, 'build', 'icon.png'), autoHideMenuBar: true });
  win.maximize();
  win.loadFile(path.join(__dirname, 'index.html'));
  // open external links in the default browser instead of a new app window
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) { shell.openExternal(url); return { action: 'deny' }; }
    return { action: 'allow' };
  });
}

if (!app.requestSingleInstanceLock()) app.quit();
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
