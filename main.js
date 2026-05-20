const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      sandbox: true,
      webSecurity: true,
      webviewTag: true,
      enableBlinkFeatures: 'ResizeObserver'
    }
  });

  mainWindow.loadFile('index.html');

  mainWindow.webContents.session.clearCache();
  mainWindow.webContents.session.clearStorageData();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  console.log('App ready, creating window...');
  createWindow();

  const session = mainWindow.webContents.session;

  // Block all permissions by default
  session.setPermissionRequestHandler((webContents, permission, callback) => {
    callback(false);
  });

  // Log any errors
  mainWindow.webContents.on('crashed', () => {
    console.log('WebContents crashed');
  });

  mainWindow.webContents.on('render-process-gone', (event, details) => {
    console.log('Render process gone:', details);
  });

  mainWindow.webContents.on('did-finish-load', () => {
    console.log('Page loaded successfully');
  });

  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.log('Load failed:', errorCode, errorDescription);
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

// Disable hardware acceleration for better privacy
app.disableHardwareAcceleration();
