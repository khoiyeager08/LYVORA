// Vỏ Windows cho LYVORA: chỉ mở file Single HTML, không cấp quyền Node cho trang.
const { app, BrowserWindow, Menu, nativeTheme, session } = require("electron");
const path = require("path");

// Không cho mở hai cửa sổ app cùng lúc để tránh ghi đè tiến độ.
if (!app.requestSingleInstanceLock()) app.quit();
else {
  let win;
  const safe = { nodeIntegration: false, contextIsolation: true, sandbox: true };
  app.on("second-instance", () => {
    if (!win || win.isDestroyed() || !win.isVisible()) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  // Màn hình mở đầu: cửa sổ nhỏ không viền, chạy trong lúc cửa sổ chính nạp ngầm.
  // Lỗi ở đây không được cản app mở, nên luôn có đường lui bằng thời gian chờ.
  function openSplash() {
    return new Promise(resolve => {
      const s = new BrowserWindow({
        width: 480, height: 340, frame: false, transparent: true, resizable: false, maximizable: false,
        fullscreenable: false, center: true, show: false, title: "LYVORA", webPreferences: safe
      });
      let over = false;
      const done = () => { if (!over) { over = true; clearTimeout(limit); resolve(s); } };
      const limit = setTimeout(done, 5000);
      s.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
      s.on("page-title-updated", (e, title) => { if (title === "done") done(); });
      s.on("closed", done);
      s.once("ready-to-show", () => { if (!s.isDestroyed()) s.show(); });
      s.webContents.once("render-process-gone", done);
      s.loadFile(path.join(__dirname, "app", "splash.html")).catch(done);
    });
  }

  // Hiện cửa sổ chính mờ dần vào, đồng thời màn hình mở đầu tan ra.
  function reveal(splash) {
    win.setOpacity(0);
    win.show();
    if (!splash.isDestroyed()) {
      splash.setAlwaysOnTop(true);
      splash.webContents.executeJavaScript('document.body.classList.add("out")').catch(() => {});
      setTimeout(() => { if (!splash.isDestroyed()) splash.destroy(); }, 320);
    }
    let i = 0;
    const timer = setInterval(() => {
      if (win.isDestroyed()) return clearInterval(timer);
      i++;
      win.setOpacity(Math.min(1, i / 16));
      if (i >= 16) { clearInterval(timer); win.focus(); }
    }, 16);
  }

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    // Chỉ cho phép sao chép vào clipboard và mở toàn màn hình (Game Hub).
    session.defaultSession.setPermissionRequestHandler((wc, permission, done) =>
      done(permission === "clipboard-sanitized-write" || permission === "fullscreen"));
    const splash = openSplash();
    win = new BrowserWindow({
      width: 1280, height: 800, minWidth: 380, minHeight: 600, show: false,
      backgroundColor: nativeTheme.shouldUseDarkColors ? "#0e1020" : "#f4f5fb",
      webPreferences: safe
    });
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (e, url) => {
      if (url !== win.webContents.getURL()) e.preventDefault();
    });
    const loaded = new Promise(resolve => {
      win.once("ready-to-show", resolve);
      setTimeout(resolve, 8000);
    });
    win.loadFile(path.join(__dirname, "app", "lyvora_single.html"));
    Promise.all([splash, loaded]).then(([s]) => {
      if (!win.isDestroyed()) reveal(s);
      else if (!s.isDestroyed()) s.destroy();
    });
  });
  app.on("window-all-closed", () => app.quit());
}
