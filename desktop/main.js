// Vỏ Windows cho LYVORA: chỉ mở file Single HTML, không cấp quyền Node cho trang.
const { app, BrowserWindow, Menu, session } = require("electron");
const path = require("path");

// Không cho mở hai cửa sổ app cùng lúc để tránh ghi đè tiến độ.
if (!app.requestSingleInstanceLock()) app.quit();
else {
  let win;
  app.on("second-instance", () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    // Chỉ cho phép sao chép vào clipboard.
    session.defaultSession.setPermissionRequestHandler((wc, permission, done) =>
      done(permission === "clipboard-sanitized-write"));
    win = new BrowserWindow({
      width: 1280, height: 800, minWidth: 380, minHeight: 600,
      webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true }
    });
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (e, url) => {
      if (url !== win.webContents.getURL()) e.preventDefault();
    });
    win.loadFile(path.join(__dirname, "app", "lyvora_single.html"));
  });
  app.on("window-all-closed", () => app.quit());
}
