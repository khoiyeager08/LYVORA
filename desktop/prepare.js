// Chép bản Single HTML đã build vào app. Không sửa source gốc.
const fs = require("fs");
const path = require("path");
const src = path.join(__dirname, "..", "dist", "lyvora_single.html");
const registry = require("../registry.json");
const pkg = require("./package.json");
if (registry.version !== pkg.version)
  throw new Error(`Phiên bản lệch: registry.json ${registry.version}, desktop ${pkg.version}`);
fs.mkdirSync(path.join(__dirname, "app"), { recursive: true });
fs.copyFileSync(src, path.join(__dirname, "app", "lyvora_single.html"));
// Ảnh và phông cho màn hình mở đầu (splash.html).
const assets = path.join(__dirname, "..", "assets");
for (const f of ["logo.png", "fonts/be-vietnam-pro-latin-800-normal.woff2", "fonts/be-vietnam-pro-latin-600-normal.woff2"])
  fs.copyFileSync(path.join(assets, f), path.join(__dirname, "app", path.basename(f)));
// Mặt nạ CSS không nạp được ảnh từ file://, nên nhúng logo thẳng vào trang.
const logo = "data:image/png;base64," + fs.readFileSync(path.join(assets, "logo.png")).toString("base64");
fs.writeFileSync(path.join(__dirname, "app", "splash.html"),
  fs.readFileSync(path.join(__dirname, "splash.html"), "utf8").replaceAll("__LOGO__", logo));
