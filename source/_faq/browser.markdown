---
title: "Home Assistant 用户界面表现异常"
description: "如果按钮、卡片或整个页面在更新后开始显示或行为异常，这几乎总是浏览器或应用中的缓存问题。刷新通常可以解决。"
ha_category: Usage
---

如果按钮、卡片或整个页面开始显示或行为异常，这几乎总是缓存问题。Home Assistant 用户界面会在你的浏览器中缓存大量内容以提升速度，有时该缓存会与 Home Assistant 上实际运行的内容不同步。

这通常发生在以下情况之后：

- 安装、更新或移除自定义卡片或自定义仪表盘元素，例如来自 Marketplace（以前称为 HACS）的元素。
- 在极少数情况下，Home Assistant 更新之后。

解决方法：

1. 关闭所有打开了 Home Assistant 的浏览器标签页和 Home Assistant 应用窗口。
2. 重新打开 Home Assistant。在大多数情况下，这就足够了。
3. 如果问题仍然存在，请对页面进行强制刷新，或清除浏览器中针对 Home Assistant 的缓存，然后重试。

强制刷新会在绕过缓存的情况下重新加载页面：

- 在 Windows 和 Linux 上，按 `Ctrl` + `F5` 或 `Ctrl` + `Shift` + `R`。
- 在 macOS 上，按 `Cmd` + `Shift` + `R`。
- 在 Android 或 iOS 的 Home Assistant Companion 应用中，在页面上向下拉动以刷新。

如果强制刷新不够，你可以专门清除浏览器中针对 Home Assistant 的缓存：

- **Chrome、Edge 或 Brave**：打开 Home Assistant，然后按 `F12` 打开开发者工具。右键点击浏览器工具栏中的刷新按钮，并选择 **清空缓存并硬性重新加载**。
- **Firefox**：打开菜单，前往 **设置** > **隐私与安全** > **Cookie 和网站数据** > **管理数据**，搜索你的 Home Assistant 地址，选中它，然后选择 **移除所选**。
- **Safari**：打开 **Safari** > **设置** > **隐私** > **管理网站数据**，搜索你的 Home Assistant 地址，选中它，然后选择 **移除**。
- **Home Assistant Companion 应用**：在应用中前往 **设置**，并选择 **重置前端缓存**。

如果某个特定的自定义卡片是原因所在，移除或更新该卡片即可解决问题。
