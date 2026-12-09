---
description: 在 Home Assistant 中显示您的 Raspberry Pi 的信息，并保持其固件为最新。
ha_release: 2022.6
ha_domain: raspberry_pi
---

**Raspberry Pi** {% term integration %} 会显示 Home Assistant 正在哪个 Raspberry Pi 板子上运行。在 Raspberry Pi 4 或 5 上，它还允许您从 Home Assistant 更新板子的固件。

您无需进行任何设置。当您在 Raspberry Pi 上运行 {% term "Home Assistant Operating System" %} 时，Home Assistant 会自动检测板子并自行添加此集成（integration）。

如果您想在 Raspberry Pi 上安装 Home Assistant，请参阅 [Raspberry Pi 安装指南](/home-assistant/installation/raspberrypi/)。

## 支持的设备

当这些板子运行 Home Assistant Operating System 时，集成会识别它们：

- Raspberry Pi 5
- Raspberry Pi 4
- Raspberry Pi 3
- Raspberry Pi 2

[安装指南](/home-assistant/installation/raspberrypi/) 列出了 Home Assistant Operating System 当前支持的板子。较旧的板子可能仍会被识别，即使它们已不再受支持。

## 配置

此集成会自动设置，无需进行任何配置。

## 支持的功能

### 硬件信息

前往 {% my hardware title="**Settings** > **System** > **Hardware**" %} 查看您正在运行的 Raspberry Pi 板子。

### 固件更新

在 Raspberry Pi 5 或从 SD 卡启动的 Raspberry Pi 4 上，集成会为板子的引导加载程序（bootloader）固件添加一个 **Firmware** 更新实体（entity）。这需要 Home Assistant Operating System 18 或更新版本。当有新版本可用时，它会像其他更新一样显示在 {% my updates title="**Settings** > **System** > **Updates**" %} 下。

要安装固件更新：

1. 前往 {% my updates title="**Settings** > **System** > **Updates**" %} 并选择 Raspberry Pi 固件更新。
2. 阅读发行说明，然后选择 **Update**。
3. 更新安装完成后，请重启系统以使新固件生效。

{% caution %}
在固件安装过程中，请勿拔掉或关闭 Raspberry Pi 的电源。固件更新期间断电可能导致板子无法启动。
{% endcaution %}

## 移除集成

您无需移除此集成。如果您移除了它，Home Assistant 下次在 Raspberry Pi 上启动时会再次添加它。
