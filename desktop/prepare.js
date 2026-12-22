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
