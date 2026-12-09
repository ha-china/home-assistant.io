---
description: 使用 PrusaLink 监控 Prusa 3D 打印机的说明。
ha_release: '2022.9'
ha_domain: prusalink
related:
  - url: https://help.prusa3d.com/article/prusa-connect-and-prusalink-explained_302608
    title: PrusaLink 文档
  - url: https://help.prusa3d.com/guide/prusalink-and-prusa-connect-setup-mk3-s-_221744
    title: Prusa MK3 with Raspberry Pi Zero W 的 PrusaLink 安装指南
  - url: https://help.prusa3d.com/guide/prusalink-prusa-connect-with-rpi-3-4-usb-mk2-5-s-mk3-s-_469341
    title: Prusa MK2.5/MK3 with Raspberry Pi 3/4 的 PrusaLink 安装指南
---

**PrusaLink** {% term integration "integration 集成" %} 允许您在 Home Assistant 中监控您的 [Prusa 3D 打印机](https://www.prusa3d.com)及其打印进度。此集成适用于 Prusa MINI/MINI+、Prusa MK3.9/MK4、Prusa XL、Prusa CORE One，以及较旧的基于 Raspberry Pi 的 Prusa MK2.5/MK3。

此集成已更新为使用最新的 v1 API 端点，该端点要求固件版本为 4.7.0 或更高。如果您使用的是 Prusa MINI/MINI+，请确保您的打印机运行固件 5.1.0 或更新版本。此型号无法使用 4.7.x 和 5.0.x 版本的固件。Prusa CORE One 可使用其默认固件。对于 Prusa MK2.5/MK3，此集成要求 PrusaLink 版本为 0.7.2 或更高。

固件更新指南可在此处找到：

 - [Prusa MINI/MINI+](https://help.prusa3d.com/article/firmware-updating-mini-mini_124784)
 - [Prusa MK3.9/MK4/XL](https://help.prusa3d.com/article/how-to-update-firmware-mk4-xl_453086)
 - [Prusa CORE One](https://help.prusa3d.com/article/how-to-update-firmware-core-one-mk4-s-mk3-9-s-mk3-5-s-xl_453086)
 - [Prusa MK2.5/MK3](https://help.prusa3d.com/guide/how-to-update-prusalink-mk2-5-s-mk3-s-_650837)

## 获取主机名、用户名和密码

### Prusa MINI/MINI+/MK3.9/MK4/XL/CORE One

 - 在打印机上，导航至 **Settings**（设置）> **Network**（网络）> **PrusaLink**。
 - 找到设备的 **IP 地址**。或者，您也可以在路由器上查找打印机的 IP 地址或主机名。
 - 请注意，某些型号的用户名可能不可见，因为它被硬编码为 `maker`。
 - 根据您的型号，密码项可能不叫 **Password**（密码），而是 **API key**（API 密钥）。

### Prusa MK2.5/MK3

 - PrusaLink 启动后，设备的 **IP 地址**会显示在打印机 LCD 上。或者，您也可以在路由器上查找打印机的 IP 地址或主机名。
 - 使用您在初始 PrusaLink 设置时输入的**用户名**和**密码**（而非 API 密钥）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "打印机的 IP 地址或主机名。如果省略 `http://` 或 `https://`，集成将使用 `http://`。"
Username:
  description: "PrusaLink 用户名。默认为 `maker`，这是某些型号上的固定用户名。在 MK2.5 和 MK3 上，请使用您 PrusaLink 设置中的用户名。"
Password:
  description: "PrusaLink 密码。某些型号称之为 **API key**（API 密钥）。在 MK2.5 和 MK3 上，请使用您 PrusaLink 设置中的密码，而非 API 密钥。"
{% endconfiguration_basic %}

## 数据更新

此集成每 30 秒{% term polling "polling 轮询" %}一次打印机。当您按下其某个任务按钮（如暂停或恢复）后，它会在接下来的 30 秒内每 5 秒轮询一次，以便新状态能够快速显示。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
