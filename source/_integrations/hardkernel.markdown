---
description: 在 Home Assistant 中显示您的 Hardkernel ODROID 开发板的信息。
ha_release: 2022.6
ha_domain: hardkernel
---

**Hardkernel** {% term integration %} 集成会显示 Home Assistant 正在运行于哪块 Hardkernel ODROID 开发板上。这包括基于 ODROID-N2+ 的 Home Assistant Blue。

您无需进行任何设置。当您在 ODROID 开发板上运行 {% term "Home Assistant Operating System" %} 时，Home Assistant 会自动检测该开发板并自行添加此集成。

如果您想在 ODROID 上安装 Home Assistant，请参阅 [ODROID 安装指南](/home-assistant/installation/odroid/)。

## 支持的设备

当这些开发板运行 Home Assistant Operating System 时，该集成可以识别它们：

- Home Assistant Blue
- ODROID-N2 和 ODROID-N2+
- ODROID-M1 和 ODROID-M1S
- ODROID-C4
- ODROID-C2
- ODROID-XU4

[安装指南](/home-assistant/installation/odroid/)列出了 Home Assistant Operating System 目前支持的开发板。较旧的开发板即使不再受支持，也可能仍会被识别。

## 配置

此集成会自动设置，无需进行任何配置。

## 支持的功能

前往 {% my hardware title="**Settings** > **System** > **Hardware**" %} 查看您正在使用的 ODROID 开发板。

## 移除集成

您无需移除此集成。即使移除了，Home Assistant 下次在 ODROID 开发板上启动时也会再次添加它。
