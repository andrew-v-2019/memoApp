import {app, BrowserWindow, ipcMain, Menu, MenuItem} from 'electron';
import * as path from 'path';

const createWindow = async () => {
  
  const win = new BrowserWindow({
    minWidth: 350,
    minHeight: 250,
    width: 400,
    height: 300,
    maxWidth: 500,
    maxHeight: 400,
    autoHideMenuBar: false,
    fullscreen: false,
    maximizable: false,
    minimizable: false,
    closable: false,
    kiosk: false,
    alwaysOnTop: true,
    titleBarStyle: 'hiddenInset',
    roundedCorners: true,
    movable: true,
    frame: false,
    resizable: false,
    webPreferences: {
      preload: path.join(path.dirname('preload.js'), 'preload.js')
    },
    
    ...(process.platform !== 'darwin' ? {titleBarOverlay: true} : {})
  });
  
  win.menuBarVisible = true;
  win.visibleOnAllWorkspaces = true;
  win.fullScreenable = false;
  
  const menu = createMainMenu();
  win.setMenu(menu);
  
  return await win.loadFile('index.html');
}

const createMainMenu = (): Menu => {
  const submenu = new Menu();
  submenu.append(new MenuItem({label: 'Hello'}));
  submenu.append(new MenuItem({type: 'separator'}));
  submenu.append(new MenuItem({label: 'Electron', type: 'checkbox', checked: true}));
  const menu = new Menu();
  menu.append(new MenuItem({label: 'Menu', submenu}));
  
  return menu;
}

app.whenReady().then(async () => {
  ipcMain.handle('ping', () => 'pong')
  await createWindow()
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})