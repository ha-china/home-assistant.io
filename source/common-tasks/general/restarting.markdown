---
title: "重新加载、重启、重新启动和关闭"
description: "如何重新加载 YAML 配置、重启 Home Assistant、以安全模式重启、重新启动或关闭系统，以及何时使用每种选项。"
related:
  - docs: /docs/troubleshooting_general/#restarting-home-assistant-in-safe-mode
    title: 以安全模式重启 Home Assistant
  - docs: /common-tasks/os/#configuration-check
    title: 配置检查
---

您可以从用户界面、自动化或脚本，或命令行来重新加载、重启、重新启动或关闭 Home Assistant。

## 使用哪种选项

这些选项的影响范围不同，Home Assistant 不可用的时间长短也不同：

- [快速重新加载](#reloading-the-yaml-configuration)：无需重启即可加载 YAML 文件中的更改。Home Assistant 保持可用。
- [重启](#restarting-home-assistant)：停止 Home Assistant 并再次启动。当更改需要重启时使用。
- [以安全模式重启](#restarting-home-assistant-in-safe-mode)：在不加载自定义集成和社区前端模块的情况下重启。用于查找问题的原因。
- [重新启动系统](#rebooting-the-system)：重新启动整个系统，包括所有应用。仅适用于 {% term "Home Assistant Operating System" %}。
- [关闭系统](#shutting-down-the-system)：关闭整个系统，包括所有应用。仅适用于 {% term "Home Assistant Operating System" %}。

## 重新加载 YAML 配置

快速重新加载无需重启即可加载 YAML 文件中的更改。它会重新加载所有支持重新加载的集成、核心配置、您的主题以及您的自定义模板。Home Assistant 保持可用。如果您不确定需要哪种选项，请参阅[使用哪种选项](#which-option-to-use)。

编辑 YAML 文件后使用快速重新加载。某些更改则需要[重启](#restarting-home-assistant)。例如，首次在 YAML 中添加集成时。

在重新加载之前，Home Assistant 会检查您的配置。如果配置无效，Home Assistant 不会重新加载，并显示错误。

### 前提条件

- 管理员权限。
- 有效的配置。要检查配置，请参阅[配置检查](/home-assistant/common-tasks/os/#configuration-check)。

### 从用户界面重新加载 YAML 配置

1. 前往 {% my system_dashboard title="**Settings** > **System**" %}，在右上角选择电源 {% icon "mdi:power" %} 图标。
2. 选择 **Quick reload**。
   - 结果：Home Assistant 立即重新加载。没有确认步骤。

### 重新加载 YAML 配置的其他方式

- 在自动化或脚本中，使用 [**Reload all Home Assistant configuration**](/home-assistant/actions/homeassistant.reload_all/) 动作。
  - 该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。
- 要仅重新加载某些部分，例如自动化或脚本，请前往 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %}。

## 重启 Home Assistant

重启会停止 Home Assistant 并再次启动。所有集成都会重新加载。正在运行的自动化和脚本会被中断，Home Assistant 在再次启动之前不可用。如果您不确定需要哪种选项，请参阅[使用哪种选项](#which-option-to-use)。

当更改需要重启时，或 Home Assistant 要求您重启时，使用重启。

在重启之前，Home Assistant 会检查您的配置。如果配置无效，Home Assistant 不会重启，并显示一条链接到日志的通知。

### 前提条件

- 管理员权限。
- 有效的配置。要检查配置，请参阅[配置检查](/home-assistant/common-tasks/os/#configuration-check)。
- 没有正在进行的数据库升级。在升级期间，Home Assistant 会在侧边栏的 **Notifications** 下显示 **Database upgrade in progress** 通知。升级完成后该通知会消失。

### 从用户界面重启 Home Assistant

1. 前往 {% my system_dashboard title="**Settings** > **System**" %}，在右上角选择电源 {% icon "mdi:power" %} 图标。
2. 选择 **Restart Home Assistant**。
   - 对话框会列出正在运行且将被中断的自动化和脚本。
3. 选择 **Restart**。
   - 如果正在创建、上传或恢复备份，该按钮将显示为 **Wait and restart**。此时 Home Assistant 会等待备份完成。

### 重启 Home Assistant 的其他方式

- 在自动化或脚本中，使用 [**Restart Home Assistant**](/home-assistant/actions/homeassistant.restart/) 动作。
  - 该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。
- 在 {% term "Home Assistant Operating System" %} 上，在[命令行](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)中输入 `ha core restart`。
- 在 {% term "Home Assistant Container" %} 上，重新启动容器，例如使用 `docker restart homeassistant`。

## 以安全模式重启 Home Assistant

安全模式会在不加载您的自定义集成和社区前端模块的情况下重启 Home Assistant。如果问题在安全模式下消失，那么其中之一很可能是原因。安全模式会持续到下一次重启。如果您不确定需要哪种选项，请参阅[使用哪种选项](#which-option-to-use)。

有关启动安全模式的更多方式，以及如何使用它来查找问题，请参阅故障排除文档中的[以安全模式重启 Home Assistant](/home-assistant/docs/troubleshooting_general/#restarting-home-assistant-in-safe-mode)。

### 前提条件

- 管理员权限。
- 有效的配置。要检查配置，请参阅[配置检查](/home-assistant/common-tasks/os/#configuration-check)。
- 没有正在进行的数据库升级。在升级期间，Home Assistant 会在侧边栏的 **Notifications** 下显示 **Database upgrade in progress** 通知。升级完成后该通知会消失。

### 从用户界面以安全模式重启 Home Assistant

1. 前往 {% my system_dashboard title="**Settings** > **System**" %}，在右上角选择电源 {% icon "mdi:power" %} 图标。
2. 选择 **More options**，然后选择 **Restart Home Assistant in safe mode**。
3. 选择 **Restart**。
4. 要退出安全模式，请再次[重启 Home Assistant](#restarting-home-assistant)。

### 以安全模式重启 Home Assistant 的其他方式

- 在自动化或脚本中，使用 [**Restart Home Assistant**](/home-assistant/actions/homeassistant.restart/) 动作，并打开 **Safe mode**。
  - 该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。
- 在 {% term "Home Assistant Operating System" %} 上，在[命令行](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)中输入 `ha core restart --safe-mode`。

## 重新启动系统

重新启动会重启运行 Home Assistant 的整个系统，包括所有应用。重新启动仅在 {% term "Home Assistant Operating System" %} 上可用。如果您不确定需要哪种选项，请参阅[使用哪种选项](#which-option-to-use)。

当 Home Assistant 要求您重新启动系统时（例如在修复问题中），使用重新启动。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。

### 从用户界面重新启动系统

1. 前往 {% my system_dashboard title="**Settings** > **System**" %}，在右上角选择电源 {% icon "mdi:power" %} 图标。
2. 选择 **More options**，然后选择 **Reboot system**。
3. 选择 **Reboot**。
   - 如果备份正在进行中，该按钮将显示为 **Wait and reboot**。

### 重新启动系统的其他方式

- 在自动化或脚本中，使用 [**Reboot the host system**](/home-assistant/actions/hassio.host_reboot/) 动作。
  - 该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。
- 在[命令行](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)中输入 `ha host reboot`。

## 关闭系统

关闭会关掉运行 Home Assistant 的整个系统，包括所有应用。关闭仅在 {% term "Home Assistant Operating System" %} 上可用。如果您不确定需要哪种选项，请参阅[使用哪种选项](#which-option-to-use)。

在断开电源或移动设备之前使用它。要再次启动系统，您需要自己将其打开。例如，断开电源然后重新连接。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 能够访问设备，以便您可以再次将其打开。

### 从用户界面关闭系统

1. 前往 {% my system_dashboard title="**Settings** > **System**" %}，在右上角选择电源 {% icon "mdi:power" %} 图标。
2. 选择 **More options**，然后选择 **Shut down system**。
3. 选择 **Shut down**。
   - 如果备份正在进行中，该按钮将显示为 **Wait and shut down**。

### 关闭系统的其他方式

- 在自动化或脚本中，使用 [**Power off the host system**](/home-assistant/actions/hassio.host_shutdown/) 动作。
  - 该动作仅对管理员有效。如果没有管理员权限的人启动它，例如从仪表盘启动，它将失败。由触发器启动的自动化可以使用它。
- 在[命令行](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)中输入 `ha host shutdown`。
- 要仅停止 Home Assistant 而不停止系统，请使用 [**Stop Home Assistant**](/home-assistant/actions/homeassistant.stop/) 动作。Home Assistant 不会自行再次启动。
