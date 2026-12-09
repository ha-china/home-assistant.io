---
title: "快速搜索"
description: "用于快速访问实体或运行命令的对话框。"
---

**快速搜索**（Quick search）让您无需离开当前视图即可查找实体和运行命令。

您可以在前端的任何位置通过[快捷键](#hotkeys)启动它。在 Windows 上使用 `ctrl` + `k`，在 macOS 上使用 `cmd` + `k` 打开快速搜索。

<p class='img'>
  <img src='/home-assistant/images/docs/quick-search/ctrl-k-shortcut.webp' alt='Quick search dialog'>
  在 Windows 上使用 `ctrl` + `k`，在 macOS 上使用 `cmd` + `k` 打开快速搜索，以访问实体和运行命令
</p>

## 快捷键

在应用程序的任何位置键入以下快捷键即可启动对话框。

| 模式  | 快捷键 | 描述 |
| ------------- | ------------- | ------------- |
| 快速搜索  | `ctrl + k` (Windows) / `cmd + k` (macOS) | 打开快速搜索对话框。 |
| 实体筛选 | `e` | 在快速搜索中打开实体筛选。 |
| 命令面板 | `c` | 在快速搜索中打开命令面板。 |
| 设备筛选 | `d` | 在快速搜索中打开设备筛选。 |
| 创建 [`my`](/home-assistant/integrations/my) 链接 | `m` | 打开一个新标签页，为当前页面创建 my 链接。 |
| Assist | `a` | 打开 Home Assistant Assist 对话框。 |

{% tip %}
应用程序必须获得焦点，快捷键才能生效。如果对话框没有启动，请尝试点击 Home Assistant 主内容区域的空白处，然后再次键入快捷键。
{% endtip %}

## 实体筛选

*快捷键：`e`*

类似于 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}，但更轻量，并且可以在前端的任何位置访问。

<p class='img'>
  <img src='/home-assistant/images/docs/quick-search/e-shortcut.webp' alt='Quick search entity filter mode'>
  在快速搜索的实体筛选模式下按 E 筛选实体
</p>

启动后，开始键入您的实体 ID（或实体 ID 的[“零散片段”](#search-by-bits-and-pieces-rather-than-an-exact-substring)），即可获得筛选后的实体列表。选择一个实体（或在目标实体高亮时按 `enter`）将打开该实体的{% term "more info dialog" %}。

例如，当您正在编写自动化并需要快速了解某个实体的信息，但又不想跳转到 **Settings** > **Tools** 时，这会非常有用。

## 设备筛选

*快捷键：`d`*

类似于 {% my devices title="**Settings** > **Devices & services** > **Devices**" %}，但可以在前端的任何位置访问。

启动后，开始键入您的设备名称，即可获得筛选后的设备列表。选择一个设备（或在目标设备高亮时按 `enter`）将打开所选设备的详情页面。

当您需要快速访问设备的详情页面而无需在菜单中层层导航时，这会非常有用。

<p class='img'>
  <img src='/home-assistant/images/docs/quick-search/d-shortcut.webp' alt='Press D to search for devices'>
  按 D 开始快速搜索设备
</p>

## 命令面板

*快捷键：`c`*

在任何位置运行各种命令，无需切换到其他视图。

<p class='img'>
  <img src='/home-assistant/images/docs/quick-search/c-shortcut.webp' alt='Quick search command mode'>
  在**快速搜索**的“命令面板”中运行命令
</p>

### 当前支持的命令

- **导航**：侧边栏和设置中的所有条目
- **重载**：所有当前支持的“重载 {domain}”操作（例如，“重载脚本”）
- **服务器**：重启/停止

## My 链接

*快捷键：`m`*

在用户界面中任何受支持的页面上创建 [`my`](/home-assistant/integrations/my) 链接。在受支持的页面上调用时，它会打开一个新标签页，让您以不同格式分享链接。

## Assist

*快捷键：`a`*

打开 Assist 对话框，使用语音或文本与 Home Assistant 交互。此功能仅在您已设置语音助手时可用。

了解更多关于[语音助手](/home-assistant/voice_control)的信息。

## 禁用快捷键

您可以通过前往 {% my profile_browser title="**User profile** > **This browser**" %} 并关闭 **Keyboard shortcuts** 来启用或禁用 Home Assistant 的所有键盘快捷键。

<p class='img'>
  <img src='/home-assistant/images/docs/quick-search/disable-shortcuts-toggle.png' alt='Toggle for enabling or disabling keyboard shortcuts'>
  用于启用/禁用 Home Assistant 添加的键盘快捷键的开关按钮。
</p>

## 技巧

### 按“零散片段”搜索，而非精确子字符串

我们知道 "**light.ch**" 应该能匹配 "**light.ch**andelier"。类似地，"**telev**" 应该能匹配 "media_player.**telev**ision"。

但在**快速搜索**中，"**lich**" 也能匹配 "**li**ght.**ch**andelier"，"**plyrtv**" 也能匹配 "media_**pl**a**y**e**r**.**t**ele**v**ision"。它检查的是字母*序列*，而不是精确的子字符串。

一个很好的用例是，您只需几个字母和一个句点，就能快速筛选出整个域的实体。例如，"**li.**" 将匹配任何 "**light.***" 实体。继续输入 "li.ch" 则会立即找到吊灯。

### 筛选同样适用于友好名称

如果 "light.hue_ceiling_light" 已被命名为 "Chandelier"，您可以键入 "hue_ceil" 或 "chand" 来找到它。

### 随时使用 enter 键打开列表中的首个结果

一旦您想要的条目出现在筛选结果的顶部，只需按 "enter" 即可激活它。无需用方向键移动到该条目，也无需用鼠标选择。

### 使用方向键在列表中移动

在文本框中时，使用向下箭头 `↓` 在条目列表中向下导航。按 `enter` 激活当前高亮的行。

在条目列表中时，使用向上箭头 `↑` 在列表中向上导航，并返回文本框。

### 键入更多字母总是会追加到您的筛选字符串

假设您刚刚使用方向键导航到列表的中部，并想向筛选条件中添加更多文本。您无需重新点击文本框，只需开始键入新字母，它们就会追加到您的筛选条件中。

## 故障排除

### 使用快捷键无法启动对话框

**快速搜索**对话框无法启动可能有以下几个原因：

1. 您的用户不是管理员。
2. 应用程序失去了焦点。请尝试点击应用程序的主内容区域，然后再次键入快捷键。
3. 您在 {% my profile_browser title="**User profile** > **This browser**" %} 中禁用了 **Keyboard shortcuts**。
4. 快捷键被浏览器标记为不可覆盖。例如，Firefox 对某些快捷键就是这样处理的。但对于**快速搜索**目前使用的单键快捷键，这应该不成问题。
5. 其他应用程序或浏览器扩展正在使用或覆盖该快捷键。请尝试禁用该扩展。

### 某个命令缺失

命令列表仅显示根据您的用户设置和已加载的集成而可用的命令。

例如，如果您的配置中没有 `automations:`，那么您将看不到 **Reload Automations** 命令。

如果您认为某个命令的缺失是个错误，请在 GitHub 上创建一个 issue。

### 快捷键与辅助功能工具、浏览器扩展冲突，或以其他方式造成困扰

您可以在用户设置中[禁用快捷键](#disabling-shortcuts)。

请考虑提交一个 issue，说明该快捷键为何对您造成了困扰。键盘快捷键对 Home Assistant 来说是新功能，对任何 Web 应用程序来说，把它们做好都是一项挑战。我们依靠用户反馈来确保这种体验的干扰降到最低。
