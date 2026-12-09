---
title: "系统信息"
description: "查看 Home Assistant 安装的详细信息。"
---

**系统信息**对话框提供有关 Home Assistant 实例的详细技术信息，包括系统架构、操作系统及版本、安装类型、Python 版本、前端版本等。

## 查看系统信息

1. 前往 {% my repairs title="**Settings** > **System** > **Repairs**" %}。
2. 在右上角的三点 {% icon "mdi:dots-vertical" %} 菜单中，选择**系统信息**。

<img class="no-shadow" src='/home-assistant/images/more-info/system_information.png' alt="Screenshot showing the System information dialog">

### 提供哪些信息

**系统信息**对话框提供系统详细信息，包括：

- Home Assistant Core：版本、安装类型、Python 版本、架构、操作系统（内核）版本和时区
- Home Assistant Supervisor：版本和磁盘使用情况（如适用）
- Home Assistant Operating System：版本和主板类型（如适用）
- Home Assistant Link：连接状态和证书信息（如已配置）
- Recorder：数据库引擎和预计数据库大小
- 网络：网络配置详情
- 资源：[仪表盘](/home-assistant/dashboards/dashboards/)和[视图](/home-assistant/dashboards/views/)的数量

这些信息可用于：

- 排查安装中的问题
- 在[创建备份](/home-assistant/common-tasks/general/backups/)之前检查系统资源
- 验证您的安装是否满足[特定集成的要求](/home-assistant/integrations/)
- 在[GitHub 上报告问题](#reporting-issues-on-github)时分享技术细节

### 在 GitHub 上报告问题

在 GitHub 上报告问题时，通常会被要求提供系统信息。

按照以下步骤复制您的系统信息：

1. 在**系统信息**对话框的右下角，选择复制按钮。
2. 这会格式化数据并将其放入剪贴板。
3. 将其粘贴到您的 GitHub issue 中。

<img class="no-shadow" src='/home-assistant/images/more-info/system_information_github.png' alt="Screenshot showing copy button in System information dialog">

## 跟踪 Home Assistant 的启动过程

Home Assistant 启动时，会在屏幕底部显示**Home Assistant is starting**消息。在启动完成之前，某些功能可能尚不可用，例如仍在设置中的集成（integration）的实体（entity）。

如果您是管理员，可以查看 Home Assistant 在启动期间正在执行的操作，以及哪些集成设置缓慢或失败。

1. 在**Home Assistant is starting**消息中，选择 {% icon "mdi:information-outline" %} **启动详情**按钮。
   - 结果：**启动详情**对话框打开。它会在 Home Assistant 启动时实时更新。
2. 在对话框顶部，查看进度：
   - 当前阶段：**准备启动**、**正在设置集成**、**完成集成设置**或**运行最终启动任务**。
   - 已设置多少个集成，例如**已设置 57 个集成中的 42 个**，以及 Home Assistant 已启动多少秒。
   - 在集成设置过程中，进度条显示当前进度。在其他阶段，进度条会持续移动但不显示百分比。
3. 在**正在设置**下方，查看当前正在设置哪些集成，以及每个集成已进行多少秒。
   - 集成是同时设置的，而不是一个接一个。长时间停留在此列表中的集成，通常是在等待某个无响应的设备或服务。
4. 在**设置失败**下方，查看哪些集成无法设置。它们会标记有 {% icon "mdi:alert-circle" %}。

启动完成后，消息会变为**Home Assistant has started!**。如果有集成设置失败，则会显示有多少个需要关注。要再次打开详情，请在此消息中选择**详情**。如果启动完成时对话框仍然打开，它会立即显示结果。

启动后，**启动详情**对话框会显示：

- Home Assistant 启动用了多少秒，以及有多少个集成需要关注（如有）。
- 设置失败的集成，显示在**设置失败**下方。要修复它们，请选择**打开集成**。这会打开 {% my integrations title="**Settings** > **Devices & services**" %}，您可以在其中查看需要关注的集成。
- 最慢的 10 个集成及每个集成设置所用的秒数，显示在**最慢的集成**下方。

**Home Assistant has started!**消息会在几秒钟后消失。之后要查看所有集成的设置时间，请使用[集成启动时间](#viewing-integration-startup-times)。

## 查看集成启动时间

如果 Home Assistant 启动时间过长，您可以找出是哪些集成导致了延迟，以及哪些可能存在连接问题。

要查看集成启动时间，请按照以下步骤操作：

1. 前往 {% my repairs title="**Settings** > **System** > **Repairs**" %}。
2. 在三点 {% icon "mdi:dots-vertical" %} 菜单中，选择**集成启动时间**。
