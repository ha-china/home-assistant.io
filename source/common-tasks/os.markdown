---
title: "常见任务 - Home Assistant Operating System"
description: "针对 Home Assistant Operating System 安装的特定任务，例如更新操作系统、使用网络存储以及访问底层系统。"
installation: os
installation_name: "Operating System"
related:
  - docs: /docs/configuration/
---
本节将提供一些常见任务的指南，以及运行、维护和编辑 Home Assistant OS 系统所需的信息。有关任何特定主题的更多详细信息，请务必参阅此处列出的特定应用（apps，以前称为加载项）或主题的文档。

{% include common-tasks/file_access.md %}

## 备份

要了解如何备份系统或如何从备份恢复系统，请参阅[常见任务](/home-assistant/common-tasks/general/backups/)下的备份文档。

### 替代方法：使用 Home Assistant 命令行界面创建备份

一般来说，要创建备份或从备份恢复，请按照[常见任务](/home-assistant/common-tasks/general/backups/)中描述的步骤操作。但是，如果您安装了 {% term "Home Assistant Operating System" %}，也可以从命令行创建备份。请按照以下步骤操作：

1. `ha backups list` - 列出备份及其 slug 名称
2. `ha backups restore slugname` - 恢复特定备份
3. `ha backups new --name nameofbackup` - 创建备份

有关命令行用法的更多信息，请使用 `ha help` 命令或参阅 [Home Assistant 命令行文档](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。

## 更新 Home Assistant

如果您安装了 {% term "Home Assistant Operating System" %}，您会收到来自不同组件的更新通知：

- {% term "Home Assistant Operating System" %}
- {% term "Home Assistant Supervisor" %}
- {% term "Home Assistant Core" %}
- {% term "Apps"  %}（如果您安装了任何应用）

这些组件中的每一个都需要单独更新。

要更新应用、集成和设备，一次性安装多个更新，或跳过某个更新，请参阅[更新 Home Assistant、应用和设备](/home-assistant/common-tasks/general/updating/)。

### 更新 Home Assistant Operating System

{% term "Home Assistant Operating System" %} 的更新独立于其他更新。它们不会触发修复问题，并且通常向后兼容。

#### 前提条件

- [备份您的安装](/home-assistant/common-tasks/general/backups/)。
  - 确保备份存储在安装 Home Assistant 的设备之外的[备份位置](/home-assistant/common-tasks/general/backups/#defining-backup-locations)。
    - 例如，如果 Home Assistant 安装在 [Home Assistant Green](/home-assistant/green) 上，请确保备份存储在 [Home Assistant Link](/home-assistant/common-tasks/general/backups/#about-the-backup-storage-on-home-assistant-link) 或其他位置。
  - 以便在系统出现问题时可以[从该备份恢复](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。

#### 更新 Home Assistant Operating System

{% tabbed_block %}

- title: 使用 UI
  content: |

    1. 前往 {% my config title="**设置**" %}。
    2. 在顶部，选择 **Home Assistant Operating System** 更新。
       - 故障排除：如果您没有看到更新：
         - 在右上角，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **检查更新**。
         - 前往 {% my updates title="**设置** > **系统** > **更新**" %}，并在那里选择更新。
    3. 要在更新前创建备份，请打开备份选项。根据您的备份设置，它被称为 **更新前自动备份** 或 **更新前创建手动备份**。
    4. 选择 **更新**。
    5. 检查 {% my repairs title="**设置** > **系统** > **修复**" %} 和 {% my logs title="**设置** > **系统** > **日志**" %}，查看需要处理的配置问题。
   
- title: 使用 CLI
  content: |

    ```bash
    ha os update
    ```

    _这会更新到最新版本。如果您想更新到特定版本，请使用 `ha os update --version 18.3`。_

{% endtabbed_block %}

{% details "更改更新期间使用的启动槽位" %}

#### 关于更新期间使用的启动槽位

{% term "Home Assistant Operating System" %} 使用两个启动槽位。首次安装时使用启动槽位 A。之后，每次操作系统更新时，另一个启动槽位会被更新并触发重启。在该次重启时，系统从另一个启动槽位启动（A ➝ B ➝ A，...）。当启动失败时，系统会自动使用之前的启动槽位，从而从上一个正常工作的操作系统启动。

#### 更改所使用的启动槽位

您可以手动定义使用之前的启动槽位。这在系统能够启动但某些地方似乎仍有问题的情况下会很有用。例如，当设备不再被正确检测到，或者您看到可能与操作系统最新更新相关的其他问题时。

1. 要检查当前正在使用哪个启动槽位以及各个槽位中安装了哪些操作系统版本，请在 Home Assistant 命令行中输入以下命令：

    ```bash
    ha os info
    ```

2. 要更改启动槽位，请输入以下命令：
   - 这将启动到另一个（之前的）操作系统版本。

    ```bash
    ha os boot-slot other
    ```

或者，如果操作系统运行在使用 GRUB 引导加载程序的平台，启动过程中会较早出现一个启动菜单。可以在此处选择替代的启动槽位，如果随后的启动尝试成功，它将被标记为以后启动的活动槽位。

{% enddetails %}

### 更新 Home Assistant Core

{% include common-tasks/update.md %}

{% include common-tasks/network_storage.md %}
{% include common-tasks/lost_password.md %}
{% include common-tasks/configuration_check.md %}

## Home Assistant 版本

要查看您的系统正在运行哪个版本，请前往 {% my info title="**设置** > **关于**" %}。

### 功能预览

如果您想预览即将推出的功能，可以在 {% my labs title="**设置** > **系统** > **Labs**" %} 下启用预览。

**Labs** 允许您预览已稳定但仍在微调中的精选功能。预览不同于安装测试版或开发版，后者用于开发和测试。

更多信息，请参阅 [Labs 文档](/home-assistant/integrations/labs)。

{% include common-tasks/beta_version.md %}
{% include common-tasks/development_version.md %}
{% include common-tasks/specific_version.md %}

{% include common-tasks/data_disk.md %}

<!-- Accessing Home Assistant from the commandline-->
{% include common-tasks/commandline.md %}
