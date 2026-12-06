---
title: "HassOS 3 released! Raspberry Pi 4 support"
description: "HassOS update: Raspberry Pi 4 now officially supported!"
date: 2019-12-17 00:00:00
date_formatted: "December 17, 2019"
author: Pascal Vizeli
author_twitter: pvizeli
categories: Announcements
og_image: /images/blog/2019-12-hassos-release-3/blogpost.png
---
虽然比原定时间表稍晚一些，但我们很高兴地宣布，Hass.io 操作系统第 3 版：HassOS 已经发布。正好赶上圣诞节！

TL;DR; 变更内容简要总结：

- 官方支持 RPi4
- Linux LT 4.19
- Buildroot LT 2019
- RPi3 的 USB 启动功能
- 通过 USB/GSM 调制解调器实现 SMS 集成
- Qemu Agent 支持
- 针对虚拟设备优化了内核
- 改进了自动磁盘扩展
- 为数据分区卸载打下初步基础

## Raspberry Pi

我们现在在这个 HassOS 稳定版本中正式支持 Raspberry Pi 4！Raspberry Pi 4 是一款出色且强大的设备，可以帮助您开始使用 Hass.io 和 Home Assistant。

[@rbray89](https://github.com/rbray89) 在这个版本中努力工作，添加了呼声很高的 USB 启动支持！请注意，目前仅限于 RPi3 设备。请仔细阅读 USB 启动的[工作原理](https://github.com/home-assistant/hassos/blob/rel-3/Documentation/boards/raspberrypi.md#usb-boot)，并了解[支持的硬件](https://community.home-assistant.io/t/hass-io-transfer-from-sd-card-to-ssd-or-usb/97452/19)有限。

## 虚拟机管理程序 / 在虚拟机上运行 HassOS

用于虚拟设备的 HassOS 镜像也得到了一些有用的更新。我们优化了 Linux 内核，以支持更多虚拟硬件。

我们现在已在 HassOS 中包含了 QEMU Agent。因此，如果您运行在基于 QEMU 的虚拟机管理程序上（例如 Proxmox 或 Libvirt），您现在可以在虚拟机管理程序控制面板中看到更多信息，支持正常关机，并改进了虚拟机备份/快照的支持。

最后，自动磁盘扩展也得到了一些更新。因此，如果您的虚拟设备需要更多磁盘空间，只需在虚拟机管理程序中添加，HassOS 会在下次启动时自动识别。

我们要强调的是，以虚拟机方式运行 Hass.io 是在虚拟化系统上运行 Hass.io 的**唯一**受支持方法。我们最近看到一些关于如何在 Docker 或 LXC 等容器中运行 Hass.io 的奇怪教程，我们**不**推荐这样做，您最终会遇到问题。

## 如何更新到 HassOS 3

如果您已经在运行 HassOS，那么您就拥有完整的 Hass.io 体验，以及它所提供的所有便利，这次升级将轻而易举！

要通过用户界面更新，请前往 Home Assistant 前端，点击侧边栏中的 **Hass.io** 进入 Hass.io 面板。接下来，点击 System 选项卡，然后在"Host system"面板中按下 **UPDATE** 按钮。如果更新尚未显示，请先点击"Hass.io supervisor"框上的 **RELOAD** 按钮，这会让您的系统立即查找更新。

另一种选择是使用我们强大的 CLI，它随 SSH 附加组件一起提供。运行以下命令来触发升级：`hassio os update --version 3.7`。

## 2019-12-18 更新

关于支持虚拟环境以及在自定义 Linux 上运行 Hass.io 的声明引起了一些困惑；让我们来澄清一下。

运行 Hass.io 的受支持方式[在此处记录](/installation/)

这也包括使用 [Generic Linux](https://github.com/home-assistant/hassio-installer) 安装程序在 Linux 上运行 Hass.io，这是一种受支持的方法。

Hass.io 部分运行在您的本地机器上，但大部分运行在多个容器中。我们列出的所有安装类型都遵循这一点。

如果您运行 VMWare、ProxMox 或其他虚拟化环境，可以使用 HassOS OVA/VMDK 来运行虚拟机。或者，如果您想使用 Ubuntu 虚拟机，也可以使用受支持的 generic Linux 安装程序。

我们**不**支持任何形式的 LXC 变通方法，例如此处列出的：<https://github.com/whiskerz007/proxmox_hassio_lxc>。这些设置试图将所有内容放入**单个**容器中，[这会给您带来问题](https://community.home-assistant.io/t/hassio-installation-on-lxd-lxc-container-ubuntu-18-04/151543/2)。Hass.io 并非设计为完全运行在像 LXC 这样的容器化系统中。

我们希望这能澄清我们之前的声明。
