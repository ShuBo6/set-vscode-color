#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function hslToRgb(h, s, l) {
  s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r1 = 0, g1 = 0, b1 = 0;
  if (0 <= hp && hp < 1) [r1, g1, b1] = [c, x, 0];
  else if (1 <= hp && hp < 2) [r1, g1, b1] = [x, c, 0];
  else if (2 <= hp && hp < 3) [r1, g1, b1] = [0, c, x];
  else if (3 <= hp && hp < 4) [r1, g1, b1] = [0, x, c];
  else if (4 <= hp && hp < 5) [r1, g1, b1] = [x, 0, c];
  else if (5 <= hp && hp < 6) [r1, g1, b1] = [c, 0, x];
  const m = l - c / 2;
  return {
    r: Math.round((r1 + m) * 255),
    g: Math.round((g1 + m) * 255),
    b: Math.round((b1 + m) * 255),
  };
}
function toHex({ r, g, b }) {
  const hex = (n) => n.toString(16).padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}
function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

// 用 SHA256，取更多“随机性”片段
const projectPath = path.resolve(process.cwd());
const digest = crypto.createHash("sha256").update(projectPath).digest();

// 从不同字节取值：Hue/Sat/Light 分开来，极大降低撞色
const hue = ((digest[0] << 8) + digest[1]) % 360;                 // 0..359
const saturation = 55 + (digest[2] % 31);                         // 55..85
const lightness = 26 + (digest[3] % 15);                          // 26..40（偏深，mac 上更显眼）

const mainHex = toHex(hslToRgb(hue, saturation, lightness));
// Activity Bar 再深一点，让区分更明显
const sideHex = toHex(hslToRgb(hue, clamp(saturation - 10, 45, 85), clamp(lightness - 8, 18, 40)));

const vscodeDir = path.join(projectPath, ".vscode");
const settingsPath = path.join(vscodeDir, "settings.json");
if (!fs.existsSync(vscodeDir)) fs.mkdirSync(vscodeDir);

let settings = {};
if (fs.existsSync(settingsPath)) {
  try {
    settings = JSON.parse(fs.readFileSync(settingsPath, "utf8"));
  } catch {
    console.error("⚠️  现有 settings.json 不是有效 JSON，请先修复后再运行。");
    process.exit(1);
  }
}

settings["workbench.colorCustomizations"] = settings["workbench.colorCustomizations"] || {};
const c = settings["workbench.colorCustomizations"];

// 状态栏 + 侧边栏（mac 上最稳定显眼）
c["statusBar.background"] = mainHex;
c["statusBar.foreground"] = "#ffffff";
c["statusBar.noFolderBackground"] = mainHex;
c["statusBar.debuggingBackground"] = mainHex;

// c["activityBar.background"] = sideHex;
// c["activityBar.foreground"] = "#ffffff";
// c["activityBarBadge.background"] = mainHex;
// c["activityBarBadge.foreground"] = "#ffffff";

fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));

console.log("✅ 已设置颜色：");
console.log("  hue        =", hue);
console.log("  saturation =", saturation);
console.log("  lightness  =", lightness);
console.log("  statusBar  =", mainHex);
console.log("  activityBar=", sideHex);
console.log("📂", projectPath);
console.log("🔄 VS Code：Cmd+Shift+P → Developer: Reload Window");