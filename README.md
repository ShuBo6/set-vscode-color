# Oops, Wrong Repo, No More

给每个 VS Code 项目一个“工牌色”，减少开错窗口改错代码的事故。

[中文（默认）](#中文默认) | [English](#english)

## 中文（默认）

### 初衷

我的日常工作会同时打开很多 VS Code 窗口，甚至同一份代码也会因为不同特性开发而在不同路径下打开多份。
问题是：这些窗口视觉上几乎一模一样，很容易看晕，然后在错误窗口里做了本该在另一个窗口做的改动。

JetBrains 系列 IDE 在多项目识别上做得很好，会通过不同窗口呈现不同主题色。这个脚本就是受这个思路启发，做了一个最小、最轻量的版本：

- 根据项目路径计算哈希
- 从哈希映射出稳定颜色
- 自动设置 VS Code 状态栏颜色

这样每个路径都有固定“身份色”，不需要改主题、不需要装复杂插件，就能快速分辨窗口。

### 它做了什么

- 对当前项目绝对路径做 `SHA256`
- 从哈希值计算 `HSL` 参数（控制在较易分辨的范围）
- 生成稳定的 `statusBar` 颜色（同一路径恒定、不同路径大概率不同）
- 写入 `.vscode/settings.json` 的 `workbench.colorCustomizations`
- 输出本次颜色参数，方便观察和调试

### 快速开始

1. 在项目根目录运行：

```bash
node set-vscode-color.js
```

2. 重载 VS Code 窗口：

- macOS: `Cmd + Shift + P` -> `Developer: Reload Window`
- Windows/Linux: `Ctrl + Shift + P` -> `Developer: Reload Window`

### 作为本地命令使用（可选）

```bash
npm link
set-vscode-color
```

### 输出示例

```text
✅ 已设置颜色：
  hue        = 179
  saturation = 57
  lightness  = 36
  statusBar  = #27908e
  activityBar= #266968
📂 /path/to/your/project
🔄 VS Code：Cmd+Shift+P → Developer: Reload Window
```

### 适用场景

- 同时打开多个相似仓库（`prod`/`staging`/`sandbox`）
- 同一仓库在多个路径下并行开发不同特性
- 经常在多个 VS Code 窗口之间频繁切换

### 注意事项

- 如果 `.vscode/settings.json` 不是合法 JSON，脚本会报错并退出。
- 建议将 `.vscode/` 加入 `.gitignore`，避免提交个人 UI 偏好。
- 脚本中预留了 `activityBar.*` 配置（当前注释），可按需开启更强视觉区分。

---

## English

### Why this exists

I often work with many VS Code windows at the same time.
Sometimes I even open multiple copies of the same codebase in different paths for different feature branches.

The problem: all windows look almost identical, so it is easy to get confused and edit in the wrong window.

JetBrains IDEs inspired this idea by giving different projects different visual identities.
This script implements a minimal, lightweight version for VS Code:

- hash the project path
- derive a deterministic color
- apply it to the status bar

Each path gets a stable “identity color,” so window recognition becomes much safer with almost zero setup cost.

### What it does

- Computes `SHA256` from the absolute project path
- Maps hash bytes to a bounded `HSL` range
- Produces a stable `statusBar` color (same path = same color)
- Updates `.vscode/settings.json` via `workbench.colorCustomizations`
- Prints generated values for easy inspection

### Quick start

1. Run in your project root:

```bash
node set-vscode-color.js
```

2. Reload VS Code window:

- macOS: `Cmd + Shift + P` -> `Developer: Reload Window`
- Windows/Linux: `Ctrl + Shift + P` -> `Developer: Reload Window`

### Optional: use as a local CLI command

```bash
npm link
set-vscode-color
```

### Example output

```text
✅ Color applied:
  hue        = 179
  saturation = 57
  lightness  = 36
  statusBar  = #27908e
  activityBar= #266968
📂 /path/to/your/project
🔄 VS Code: Cmd/Ctrl+Shift+P -> Developer: Reload Window
```

### Best for

- Multiple similar repos open at once
- One repo opened in multiple paths for parallel feature work
- Frequent context switching across VS Code windows

### Notes

- If `.vscode/settings.json` is invalid JSON, the script exits with an error.
- Keeping `.vscode/` in `.gitignore` is recommended for personal UI preferences.
- `activityBar.*` color settings are included in the script as commented options.

## License

MIT
