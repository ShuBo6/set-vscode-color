# Oops, Wrong Repo, No More

让 VS Code 根据项目路径自动生成一个稳定、可区分的状态栏颜色。  
一句话：给每个项目一个“工牌色”，减少开错仓库乱改代码的概率。

## 推荐仓库名（生动幽默版）

`oops-wrong-repo-no-more`

备选：
- `my-statusbar-has-identity`
- `repo-mood-ring`
- `dont-ship-in-the-wrong-folder`

## 它能做什么

- 基于当前项目绝对路径做 SHA256
- 映射出稳定的 H/S/L 颜色参数
- 自动写入 `.vscode/settings.json`
- 默认设置 `statusBar.*` 相关颜色（高可见）
- 会打印本次生成的颜色参数，方便调试

## 快速开始

### 方式 1：直接运行

```bash
node set-vscode-color.js
```

运行后重载 VS Code：

- macOS: `Cmd + Shift + P` -> `Developer: Reload Window`
- Windows/Linux: `Ctrl + Shift + P` -> `Developer: Reload Window`

### 方式 2：作为本地命令使用

```bash
npm link
set-vscode-color
```

## 适用场景

- 同时开多个相似仓库（`prod`/`staging`/`sandbox`）
- 容易在多窗口中“认错亲戚”
- 想要低成本增强多项目辨识度

## 输出示例

```text
✅ 已设置颜色：
  hue        = 121
  saturation = 78
  lightness  = 33
  statusBar  = #1bb54f
  activityBar= #12893b
📂 /path/to/your/project
🔄 VS Code：Cmd+Shift+P → Developer: Reload Window
```

## 可选增强

脚本里预留了 `activityBar.*` 的颜色配置（当前为注释状态）。
如果你希望更激进地区分窗口，可以取消注释这些字段。

## 注意事项

- 如果已有 `.vscode/settings.json` 且不是合法 JSON，脚本会报错并退出。
- 建议将 `.vscode/` 加入 `.gitignore`，避免把个人 UI 偏好提交到团队仓库。

## 许可证

MIT
