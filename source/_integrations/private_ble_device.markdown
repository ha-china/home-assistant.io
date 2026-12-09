---
description: 将私有 BLE 设备集成到 Home Assistant 的说明。
ha_release: '2023.10'
ha_domain: private_ble_device
---

一些 BLE 设备使用一种称为可解析私有地址（Resolvable Private Addresses）的隐私功能，以防止商家在你外出携带智能设备时追踪你。它不再使用单一的静态地址（该地址可用于追踪你），而是频繁更改其蓝牙地址。如果你已启用并正常运行 [Bluetooth](/home-assistant/integrations/bluetooth)，并且知道设备的身份解析密钥（Identity Resolving Key），就可以将其作为私有 BLE 设备添加到 Home Assistant 中。然后我们就能找出哪些随机 MAC 地址与该 IRK 相关，并对它们进行追踪。

除了告诉你设备在家还是离开之外，它还可以告诉你到最近的蓝牙适配器或代理的估计距离及其信号强度。

{% include integrations/config_flow.md %}

在将设备添加到 Home Assistant 之前，设备必须已开机并在范围内进行广播——我们会检查它是否可见，以验证你的 IRK 是否正确。

编码 IRK 有两种常见表示方式——base64 编码或十六进制编码。本集成两种都支持。

## 获取你的身份解析密钥（IRK）

### 在 macOS 上

如果你想获取 iPhone 或 Apple Watch 的 IRK，必须在 Mac 上使用与这些设备相同的 iCloud 账户登录。此过程也适用于与 macOS 配对的设备。

1. 启动**钥匙串访问**（Keychain Access）应用程序。
2. 根据你的 macOS 版本，钥匙串访问的界面可能有所不同。在 macOS 26 上，在左侧边栏中选择**本地项目**（Local Items）。在较旧的 macOS 版本上，在侧边栏中选择 **iCloud**。
3. 在右上角的搜索栏中，输入 Bluetooth。
4. 将显示一个 GUID 列表。
5. 点击列表中的第一条记录。在顶部的**账户**（Account）字段中，你应该会看到 `Public: XX:XX:XX:XX:XX:XX`（或 Random——以 random 开头的记录可以忽略）。
6. 向下滚动浏览记录，找到与你的 iPhone/Watch 匹配的 MAC 地址（你可以在手机/手表的**设置** > **通用** > **关于本机**中找到它）。
7. 选择**显示密码**。
8. 你需要输入你的密码，然后输入你的用户名和密码。
9. macOS 将显示一些 XML。你要找的是 **Remote IRK** 字段。之后有一个数据字段，其中包含你的身份解析密钥的 base64 编码版本。

### 在 Windows 上 / 针对 Android

如果你的 Android 手机已获取 root 权限，可以在文件 `/data/misc/bluedroid/bt_config.conf` 中查看 IRK（以及 LTK）。LE_LOCAL_KEY_IRK 指定 Android 设备自身的 IRK，而文件中每个已配对设备的 LE_KEY_PID 的前 16 个字节表示该配对设备的 IRK。请注意，存储在此文件中的密钥为小端序（little-endian），因此需要反转此文件中密钥的字节顺序。例如，小端序的 IRK 22BC0E3F2EACF08EE36B865553EA0B4E 需要更改为 4E0BEA5355866BE38EF0AC2E3F0EBC22。

或者，可以使用 Wireshark 获取 Android 手机和/或辅助设备的 IRK：

1. 在 Android 手机的开发者设置中，启用"USB 调试"和"启用蓝牙 HCI 信息收集日志"选项。
2. 确保第二个蓝牙设备（例如智能手表或耳机）处于未配对状态。
3. 在手机上禁用并重新启用蓝牙，然后重新配对辅助设备。
4. 将 Android 手机连接到安装了 [adb](https://developer.android.com/tools/adb) 的电脑。
5. 建立 adb 连接（`adb connect...`），然后运行命令：`adb bugreport scanwatch`。
6. 在生成的 `scanwatch.zip` 文件中，找到并解压 `FS\data\misc\bluetooth\logs\btsnoop_hci.log`。
7. 在 [Wireshark](https://www.wireshark.org/download.html) 中打开 `btsnoop_hci.log`，并搜索 `btsmp.id_resolving_key`。
8. 选择其中一个数据帧，并展开"Bluetooth Security Manager Protocol"。十六进制转储将显示发送或接收设备的 IRK。
9. 反转显示的值。例如，如果它是 `763af6c7f7d94ad6c262158e2320544e`，则要使用的 IRK 为：`4e5420238e1562c2d64ad9f7c7f63a76`。

### 在 Windows 上 - 针对任何将连接到电脑的设备

1. 从 Microsoft 获取 PsExec 工具。它包含在 [Sysinternals Suite](https://learn.microsoft.com/en-us/sysinternals/downloads/psexec) 中。下载并解压 `PsExec.exe` 或 `PsExec64.exe`。
2. 以管理员身份打开命令提示符：按下 Windows 键，输入 `cmd`，右键点击**命令提示符**，然后选择**以管理员身份运行**。
3. 运行 PsExec：导航到 PsExec 所在的文件夹，并运行 `psexec -i -s cmd` 或 `psexec64 -i -s cmd`。此命令将打开一个具有 SYSTEM 权限的新命令提示符窗口。
4. 验证 SYSTEM 权限：在新的命令提示符窗口中，输入 `whoami` 以确认你拥有 SYSTEM 权限。
5. 以 SYSTEM 权限打开注册表编辑器：在新的命令提示符窗口中，输入 `regedit` 以 SYSTEM 权限打开注册表编辑器。
6. 定位 IRK：导航到 `HKLM\SYSTEM\CurrentControlSet\Services\BTHPORT\Parameters\Keys`。有一个子文件夹可能保存着电脑蓝牙适配器的 MAC 地址，在其中查找与你的蓝牙设备 MAC 地址对应的文件夹。
7. 右键点击该密钥（文件夹）并选择导出。将 `.reg` 文件保存到某个位置。
8. 在记事本中打开 `.reg` 文件。要打开**替换**窗口，请按 Ctrl+H。**查找内容：**","，**替换为：**""。选择**全部替换**。这将删除十六进制值中的所有逗号。
9. 复制 IRK 值（仅 `hex:` 之后的部分），即可直接使用。无需反转字节顺序。

## ESPresense

如果你已经在使用 ESPresense 进行身份解析密钥追踪，那么你已经拥有十六进制编码版本的身份解析密钥。Home Assistant 可以直接使用此格式的密钥。
