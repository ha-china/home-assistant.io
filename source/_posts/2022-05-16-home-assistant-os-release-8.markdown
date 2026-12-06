---
layout: post
title: "Home Assistant OS Release 8"
description: "Now using GRUB2 for UEFI-based systems, Home Assistant Yellow support, and support for UEFI-based AArch64 systems!"
date: 2022-05-16 00:00:00
date_formatted: "May 16, 2022"
author: Stefan Agner
author_twitter: falstaff_ch
comments: true
categories: Release-Notes
og_image: /images/blog/2022-05-16-os8/social.png
---
<a href='https://github.com/home-assistant/operating-system/releases/tag/8.0'>
<img title='Home Assistant OS Release 8' alt='Home Assistant OS Release 8 Logo'
     src='/images/blog/2022-05-16-os8/social.png' style='border: 0;box-shadow: none;'>
</a>

Home Assistant OS 8.0 稳定版现已发布！

**亮点**：

- 基于 UEFI 的系统使用 GRUB2
- 支持更多 Wi-Fi 和蓝牙设备
- 新镜像：Generic AArch64，适用于基于 UEFI 的 AArch64 虚拟机和开发板
- 新镜像：Home Assistant Yellow

对于现有安装，无需任何手动操作！您可以放心更新，无需阅读这些较为技术性的发布说明。

## 目录

- [目录](#table-of-contents)
- [操作系统变更](#operating-system-changes)
  - [基于 UEFI 的系统使用 GRUB2](#grub2-for-uefi-based-systems)
  - [底层变更](#under-the-hood)
  - [其他变更](#other-changes)
- [设备支持](#device-support)
  - [Raspberry Pi](#raspberry-pi)
  - [Home Assistant Yellow](#home-assistant-yellow)
  - [Generic x86-64](#generic-x86-64)
  - [Generic AArch64 支持](#generic-aarch64-support)

## 操作系统变更

### 基于 UEFI 的系统使用 GRUB2

对于 Generic x86-64、OVA 以及新的 Generic AArch64，Home Assistant 现在使用 GRUB2 作为引导加载程序。GRUB2（GRand Unified Bootloader）是大多数 Linux 发行版所使用的事实标准引导加载程序。从 Barebox 切换到 GRUB2 的主要原因是 Barebox 缺少 AArch64 UEFI 启动支持。我们还期望 GRUB2 更加稳定，尤其是在桌面风格的 x86-64 系统上，因为通用 Linux 发行版都使用 GRUB2，所以它的用户要多得多。不过，我们实际上在 RC 阶段遇到了 GRUB2 的一个 bug，希望这只是个例。🤞

<img src='/images/blog/2022-05-16-os8/haos-grub2-menu.png' alt='Screenshot showing GRUB2 menu of Home Assistant OS'>

启动菜单显示两个启动槽位。通常您无需在此更改选择，除非您有意想启动之前安装的 Home Assistant OS 版本。

注意：从任何 7.x 版本升级都是安全的，但我们建议从前一个主要版本的最新版本升级。这也是测试最充分的升级路径。从任何使用 GRUB2 的版本开始，只能安全地降级到 7.6！降级到 7.6 之前的版本，需要先降级到 7.6。

### 底层变更

在底层，操作系统更新到了最新的上游 Linux 5.15 内核以及 Buildroot 2022.02.1。最新的 Buildroot 版本带来了各种核心组件的新版本，如 systemd 250、NetworkManager 1.34.0 和 Docker 20.10.14。

额外的网络驱动程序和设置为 Home Assistant OS 承载 [OpenThread Border Router add-on] 做好了准备。

### 其他变更

- 为高级防火墙功能提供 IP set 支持（OTBR 附加组件也会使用）。
- 支持通过 DHCP 进行 NTP 配置。
- Google Coral 支持现在使用 Google 最新的驱动程序。这增加了对更多 Coral 设备的支持，例如 PCI Dual Edge TPU。
- 现已启用 wpa_supplicant 的旧版 wext 后端，以支持更多 Wi-Fi 设备。

## 设备支持

### Raspberry Pi

所有 Raspberry Pi 版本均使用来自 Raspberry Pi 团队的最新 LTS Linux 内核 5.15 和固件（tag 1.20220331）。这些版本与 Raspberry Pi OS 目前使用的版本相同。

### Home Assistant Yellow

这是第一个支持 Home Assistant Yellow 的版本。由于 Home Assistant Yellow 使用 Raspberry Pi Compute Module 4，因此该支持目前基于常规的 Raspberry Pi 支持。Yellow 镜像使用相同的内核和固件版本。对于使用 CM4 Lite（不带 eMMC 存储）的用户，Yellow 开发板还支持直接从 NVMe 设备启动。

### Generic x86-64

除了迁移到 GRUB2 之外，Generic x86-64 还增加了不少额外的设备支持。现在支持 3945ABG/BG/4965AGN 和 22000 系列 Wi-Fi 设备。

其他变更：

- 支持 32 位 UEFI 启动。这是较旧的 Intel Atom 系统所必需的。请注意，只有引导加载程序是 32 位的，其余部分使用与 64 位 UEFI 启动相同的 64 位二进制文件。
- 包含 Broadcom BNX2/BNX2X 网络接口的驱动程序和固件。

### Generic AArch64 支持

[@Doridian] 为使用 UEFI 启动流程的通用 AArch64 系统贡献了支持。它应该既支持真实的开发板，也支持虚拟机。到目前为止，它已在 KVM 虚拟机上成功测试。

[@Doridian]: https://github.com/Doridian
[OpenThread Border Router add-on]: https://github.com/home-assistant/addons-development/tree/master/openthread_border_router
