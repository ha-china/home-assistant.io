---
title: "Home Assistant OS 上的日志"
description: "如何查看 Supervisor、主机和您的应用的日志，查看更早启动的日志，以及在 Home Assistant OS 上将 Home Assistant 日志写入文件。"
---

在 {% term "Home Assistant Operating System" %} 上，系统的其他部分有各自的日志，例如 Supervisor 和您的每个应用。系统更早启动的日志也会被保留。您可以在**日志**页面上查看所有这些日志。

关于每个安装都有的日志，例如查看和下载 Home Assistant 日志，请参阅[查看和下载日志](/home-assistant/common-tasks/general/logs/)。

## 查看系统其他部分的日志

除了 Home Assistant 日志之外，**日志**页面还显示系统其他部分的日志。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。

### 查看系统其他部分的日志

1. 前往 {% my logs title="**设置** > **系统** > **日志**" %}。
2. 在右上角，选择显示的日志名称对应的按钮，例如 **Home Assistant Core**。
3. 选择您想查看的日志。
   - 结果：日志会显示出来。页面打开期间，新消息会添加到底部。
   - 要下载此日志，请参阅[下载日志](/home-assistant/common-tasks/general/logs/#downloading-the-logs)。

以下日志可用：

- **Home Assistant Core**：Home Assistant 本身，包括您的集成、自动化和脚本。
- **Supervisor**：管理更新、备份和应用的系统部分。
- **Host**：操作系统。
- **DNS**、**Audio** 和 **Multicast**：用于网络上的名称解析、声音和设备发现的服务。
- 您的应用，按名称显示。

## 查看更早启动的日志

系统更早启动的日志会一直保留，直到日志空间已满。之后最旧的日志会被移除。例如，如果系统因问题而重启，之前启动的日志可以显示重启前发生了什么。

一次启动是指整个系统的启动，例如重启之后。重启 Home Assistant 不算作一次启动。如果长时间没有重启，可能只剩下当前这次启动。此时菜单中不会显示**显示 HAOS 启动记录**。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 更早启动的日志仍然保留着。

### 查看更早启动的日志

1. 前往 {% my logs title="**设置** > **系统** > **日志**" %}。
2. 选择您想查看的日志。
   - 对于 **Home Assistant Core**，请先选择**菜单** {% icon "mdi:dots-vertical" %} > **显示原始日志**。
   - 对于其他日志，请参阅[查看系统其他部分的日志](#viewing-the-logs-of-other-parts-of-the-system)。
3. 选择**菜单** {% icon "mdi:dots-vertical" %} > **显示 HAOS 启动记录**。
4. 在启动列表中，选择该次启动。
   - **当前**是自上次启动以来的日志。**上一次**是再之前的那次启动。更早的启动会显示为例如**2 次启动前**。
   - 结果：该次启动的日志会显示出来。

要下载更早启动的日志，请先按上述方法显示它。然后按照[下载日志](/home-assistant/common-tasks/general/logs/#downloading-the-logs)中的步骤操作。

## 将 Home Assistant 日志写入文件

在 {% term "Home Assistant Operating System" %} 上，Home Assistant 将其日志写入系统日志（journal），而不是文件。如果您需要将日志作为文件，例如供某个读取它的工具使用，您也可以将其写入配置文件夹中的 `home-assistant.log`。此设置称为重复日志文件（duplicate log file）。

### 前提条件

- 管理员权限。
- {% term "Home Assistant Operating System" %}。
- 可以访问命令行。详情请参阅[通过命令行使用 Home Assistant](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)。

### 将 Home Assistant 日志写入文件

1. 在命令行上，输入以下命令：

   ```bash
   ha core options --duplicate-log-file=true
   ha core rebuild
   ```

   - 结果：Home Assistant 会重启，并将其日志同时写入配置文件夹中的 `home-assistant.log`。

要停止将日志写入文件，请输入相同的命令并将 `false`：

```bash
ha core options --duplicate-log-file=false
ha core rebuild
```

## 日志的存储位置

所有日志都存储在操作系统的系统日志（journal）中。它们会跨启动保留，直到日志空间已满。您可以在**日志**页面上查看它们，或使用 [`ha` 命令](/home-assistant/common-tasks/os/#home-assistant-via-the-command-line)，例如 `ha core logs` 或 `ha supervisor logs`。

如果配置文件夹中残留有 `home-assistant.log` 文件，Home Assistant 启动时会将其重命名为 `home-assistant.log.old`。当您[将日志写入文件](#writing-the-home-assistant-log-to-a-file)时，则不会发生这种情况。
