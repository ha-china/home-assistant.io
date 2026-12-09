---
title: "我被锁在外面了！"
description: "当您无法登录 Home Assistant 时重新获得访问权限的选项，包括重置所有者密码和恢复您的数据。"
related:
  - docs: /common-tasks/os/#listing-all-users-from-the-command-line
    title: 通过命令行列出所有用户名
  - url: https://support.nabucasa.com/hc/articles/25463622043165
    title: 重置 Yellow
  - url: https://support.nabucasa.com/hc/articles/25161225495837
    title: 重置 Green
---

以下章节介绍如何从无法登录或需要恢复数据的情况中恢复。

## 忘记用户名

### 症状

您是 Home Assistant 服务器的**所有者**，但由于忘记了用户名而无法登录。

#### Resolution if you are still logged in somewhere

If you are still logged in on another device, for example in the Home Assistant Companion app, you can look up your username there:

1. Go to {% my people title="**Settings** > **People**" %} and select your name.
2. Your username is shown under **Username**.  It can differ from your display name, and uppercase and lowercase letters don't matter when you sign in.
   - To change it, select the pencil {% icon "mdi:pencil" %} icon next to it.

To change your username, refer to [Changing a username](/home-assistant/docs/configuration/user-configuration/#changing-a-username).

#### Resolution if you are logged out everywhere

1. 检查是否满足以下条件：
   - 您使用的是 {% term "Home Assistant Operating System" %}
   - 您可以访问 Home Assistant 服务器。
2. 打开到 Home Assistant 的终端连接：
   - 如果您使用的是 Home Assistant Green，请按照以下步骤[访问控制台](https://support.nabucasa.com/hc/articles/25153288092829)。
   - 如果您使用的是 Home Assistant Yellow，请按照以下步骤：
     - [从 Windows 访问控制台](https://support.nabucasa.com/hc/articles/25454894609693)
     - [从 Linux 或 macOS 访问控制台](https://support.nabucasa.com/hc/articles/25454972435357)。
   - 如果您使用的是其他系统，请连接键盘和显示器。操作步骤可能与 Green 的方法类似。
   - 如果您使用的是 Home Assistant OVA（虚拟化镜像）：
     - 通过虚拟化平台界面（例如 Proxmox、VMware、VirtualBox）打开终端以访问系统控制台。
     - 按照平台特定的步骤与虚拟机的控制台进行交互。
3. 在终端中输入 `auth list` 命令。
   - 此命令会列出在您的 Home Assistant 上注册的所有用户。

## 忘记密码

### 症状

您是 Home Assistant 的所有者或管理员，忘记了密码。

### 解决方法

如果您是所有者或拥有管理员权限，有多种重置密码的方法，具体取决于您的情况：

- [在仍处于登录状态时重置密码](#to-reset-a-password-while-still-logged-in)
- [在已注销时重置所有者的密码](#to-reset-an-owners-password-via-console)
- [通过容器命令行重置用户的密码](#to-reset-a-users-password-via-the-container-command-line)

#### 在仍处于登录状态时重置密码

重置密码的方法取决于您的用户权限：

- 如果您是没有管理员权限的普通用户，请让所有者[给您一个新密码](/home-assistant/docs/locked_out/#to-reset-a-users-password-as-an-owner-via-the-web-interface)。
- 如果您是所有者，请选择以下步骤之一来重置密码。
  - 您无法从 Home Assistant 内部恢复所有者密码。
  - 每个系统只有一个所有者。您无法添加新的所有者。
- 如果您是管理员，请添加一个新用户作为管理员，并为该新用户设置一个您能记住的密码。
  1. 然后注销，并使用这个新用户登录。
  2. 通过这个新的管理员账户重置您的密码（然后[删除这个新账户](/home-assistant/docs/configuration/user-configuration/#deleting-a-user-or-person)）。
     - 您的配置将保留，您无需重新进行新的入门引导流程。

#### 通过控制台重置所有者的密码

仅在满足以下条件时才使用此步骤：

- 您可以**在设备本身上**访问 Home Assistant 控制台（而不是通过应用程序的 SSH 终端）。

1. 如果您使用的是 Home Assistant Yellow 或 Green，请参阅它们的文档。
   - 如果您使用的是 Home Assistant Yellow，请参阅以下步骤：
     - [重置 Home Assistant Yellow 上的所有者密码](https://support.nabucasa.com/hc/articles/25455301907997)
   - 如果您使用的是 Home Assistant Green，请参阅以下步骤：
     - [重置 Home Assistant Green 上的所有者密码](https://support.nabucasa.com/hc/articles/25142896227357)
2. 如果您使用的不是 Yellow 或 Green：连接到 Home Assistant 服务器的控制台：
   - 如果您使用的是虚拟机，请连接到您的虚拟机控制台。
   - 如果您使用的是其他开发板，请将键盘和显示器连接到您的设备并访问终端。操作步骤很可能与 Home Assistant Green 的方法非常相似。
3. 打开 Home Assistant 命令行后，输入以下命令：
   - **命令**：`auth reset --interactive`
   - 这将显示一个用户列表。选择您的用户，并在提示时输入新密码。
   - 故障排除：如果您看到消息 `zsh: command not found: auth`，您可能没有在连接到设备本身的串行控制台中输入命令，而是在 Home Assistant 内的终端中输入了命令。
4. 您现在可以使用这个新密码登录 Home Assistant。

#### 通过容器命令行重置用户的密码

如果您运行的是 {% term "Home Assistant Container" %}，可以在容器中使用 `hass` 命令更改密码。以下步骤以 Docker 中名为 `homeassistant` 的容器为例。容器中的命令可能需要一些时间才能运行。

1. 要打开容器命令行，请输入 `docker exec -it homeassistant bash`。
2. 要更改密码，请输入 `hass --script auth --config /config change_password USERNAME NEW_PASSWORD`。
   - 将 `USERNAME` 替换为您登录时使用的用户名，将 `NEW_PASSWORD` 替换为新密码。
   - 如果您不知道用户名，请输入 `hass --script auth --config /config list` 来列出所有用户。
   - 结果：将显示消息 `Password changed`。如果显示消息 `User not found`，请检查用户名。
3. 要退出容器命令行，请输入 `exit`。
4. 要重启容器，请输入 `docker restart homeassistant`。

#### 以所有者身份通过网页界面重置用户的密码

只有所有者才能更改其他用户的密码。

1. 前往 {% my people title="**Settings** > **People**" %}，并选择您想要更改其密码的用户。
2. 在 **Password** 旁边，选择铅笔 {% icon "mdi:pencil" %} 图标。
   - 只有所有者才能看到此选项。
3. 在 **New password** 和 **Confirm password** 下输入新密码，然后选择 **Change**。
   - 结果：将显示消息 **The password has been changed successfully.**。
4. 选择 **OK**。

## 准备系统以开始新的入门引导流程

如果您丢失了与所有者账户关联的密码，并且上述步骤无法重置密码，那么唯一的解决办法就是开始一个新的入门引导流程。

- 如果您有一个包含管理员账户的外部备份，并且您仍然知道其登录凭据，则可以恢复该备份。
- 如果您没有备份，重置设备将擦除所有数据。

- 如果您有 Home Assistant Green，请[重置 Green](https://support.nabucasa.com/hc/articles/25161225495837)。
- 如果您有 Home Assistant Yellow，请[重置 Yellow](https://support.nabucasa.com/hc/articles/25463622043165)。

## 为 Home Assistant 恢复数据

除非您的 SD 卡/数据已损坏，否则您仍然可以访问您的文件或进行进一步的故障排除。有几种方法：

- 将 USB 键盘和 HDMI 显示器直接连接到 Raspberry Pi。
- 取出 SD 卡并从另一台机器（最好是运行 Linux 的机器）访问文件。

## 直接连接

如果您使用的是 Raspberry Pi，您可能需要在启动时重新插拔电源才能让显示器被识别。断电有损坏 SD 卡的风险，但您可能没有其他选择。大多数标准 USB 键盘应该都能被轻松识别。

连接后，您将看到一个正在运行的 dmesg 日志。按回车键中断日志。
以 "root" 身份登录。没有密码。

然后您将进入 Home Assistant CLI，可以在其中运行自定义命令。这些命令与您使用 SSH 应用程序时运行的命令相同，只是前面不加 `ha`。例如：

- `core logs` 查看 Home Assistant Core 日志
- `supervisor logs` 查看 Supervisor 日志
- `host reboot` 重启主机
- `dns logs` 检查 DNS
- 等等（输入 `help` 将显示更多）

## 从 SD/HDD 访问文件

### 取出 SD 卡并从另一台计算机访问文件

文件位于 EXT4 分区（`hassos-data`）上，路径为 `/mnt/data/supervisor`。
使用另一台支持 EXT 的 Linux 机器可以轻松访问这些文件。

对于 Windows 或 macOS，您需要第三方软件。以下是一些选项。

- Windows：<https://www.diskinternals.com/linux-reader/>（对 SD 卡的只读访问）
- macOS：<https://osxfuse.github.io/>
