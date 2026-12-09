---
title: "我们现在有 Raspberry Pi 镜像了"
description: "Home Assistant 的 Raspberry Pi 镜像发布"
date: 2016-10-01 01:00:00 -0400
date_formatted: "October 1, 2016"
author: Fredrik Lindqvist
categories: Technology
og_image: /images/blog/2016-10-hassbian/social.png
---

今天我们很高兴地宣布我们全新的 Raspberry Pi 镜像！它基于 Raspbian Lite 并结合了 HASS，因此我们决定将其命名为 Hassbian。

该镜像预装了立即开始使用 Home Assistant 所需的一切。

要开始使用，请查看入门部分中的安装说明，或观看 [BRUHAutomation] 的最新视频：

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/iIz6XqDwHEk" frameborder="0" allowfullscreen></iframe>
</div>

### 幕后原理

它基于 Raspbian Lite，并使用构建[官方 Raspbian 镜像](https://raspberrypi.org/downloads/raspbian/)的同一[脚本](https://github.com/home-assistant/pi-gen)的一个分支生成。对于 HASS 的安装，它遵循与[手动安装](/home-assistant/getting-started/installation-raspberry-pi/)相同的安装说明。请注意，该项目与 Raspberry Pi 基金会或其项目没有任何关联。

首次启动时将安装最新版本的 Home Assistant，并可在 3~5 分钟后访问。该镜像预装了 MQTT 代理（broker）[Mosquitto](https://mosquitto.org/)、蓝牙支持，以及允许 `homeassistant` 账户使用 Raspberry Pi GPIO 引脚的设置。Mosquitto 默认未启用。

目前尚无预编译的 Z-Wave 支持，但可以按照 [Z-Wave 入门说明](/home-assistant/getting-started/z-wave/)进行安装。

祝您自动化愉快！

[BRUHAutomation]: https://www.youtube.com/channel/UCLecVrux63S6aYiErxdiy4w
