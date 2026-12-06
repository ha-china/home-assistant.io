---
layout: post
title: "Home Assistant OS Release 5"
description: "Improved name resolution, external data disk, more reliability and supporting 3 new devices!"
date: 2020-12-13 00:00:00
date_formatted: "December 13, 2020"
author: Stefan Agner
author_twitter: falstaff_ch
comments: true
categories: Release-Notes
og_image: /images/blog/2020-12-13-os5/social.png
---
<img src='/images/blog/2020-12-13-os5/social.png' style='border: 0;box-shadow: none;'>

今天我们还发布了 Home Assistant OS 5.8，这是 5.x 发布系列的第一个稳定版本。

**亮点**：

- 改进了操作系统级别的多播名称解析
- 外部数据磁盘功能
- 提高了针对容器损坏的可靠性

- 新支持：Raspberry Pi 4 – 8GB
- 新支持：ASUS Tinker Board S
- 新支持：ODROID-C4
- 改进：OVA 虚拟镜像包含更多驱动程序

## 目录

- [目录](#table-of-contents)
- [操作系统变更](#operating-system-changes)
  - [多播名称解析](#multicast-name-resolution)
  - [外部数据磁盘](#external-data-disk)
- [提高的可靠性](#improved-reliability)
  - [底层变更](#under-the-hood)
- [开发板支持](#board-support)
  - [Raspberry Pi](#raspberry-pi)
  - [ODROID](#odroid)
  - [Open Virtualization Appliance/Intel NUC](#open-virtualization-appliance-intel-nuc)
  - [新开发板支持](#new-board-suport)
- [其他变更](#other-changes)

## 操作系统变更

### 多播名称解析

5 版本使用 systemd-resolved 在操作系统级别提供 DNS 服务，并充当多播名称解析响应器。除了 mDNS 之外，systemd-resolved 还支持 LLMNR 主机名解析协议。在实践中，这使得在大多数情况下都能发现新安装的 Home Assistant OS，无论是使用 `http://homeassistant.local:8123` 还是 `http://homeassistant:8123`.

### 外部数据磁盘

在 4 版本中我们引入了外部数据磁盘支持。命令 `datactl` 允许将主数据分区移动到连接到系统的任何磁盘上。引导分区和主操作系统分区仍保留在引导介质（通常是 SD 卡）上。这种方法比从 USB 引导系统更可靠。从 USB 引导需要软件堆栈的多个部分重新发现外部存储。在 5 版本中，我们使外部数据磁盘功能更加健壮，初始移动过程也快了很多。我们计划进一步改进该功能，并期待您的反馈！

### 提高的可靠性

用于启动 Home Assistant Supervisor 的主系统服务现在更加可靠。Home Assistant OS 现在能够在大多数情况下检测到损坏的 supervisor 容器，并自动下载新版本。文件系统检查也已扩展到引导分区，确保现在所有文件系统都会被检查。

### 底层变更

在底层，我们更新到了 Buildroot 2020.11，它带来了大量新的软件版本以及错误和安全修复。一些获得更新的关键组件包括 systemd 246 和 AppArmor 3.0 版本。

## 开发板支持

### Raspberry Pi

所有 Raspberry Pi 版本现在都使用 Linux Kernel 5.4，与 Raspberry Pi OS 相同。随着迁移到 U-Boot 2020.10，我们现在也支持配备 8GB 内存的 Raspberry Pi。借助新内核和 U-Boot，Home Assistant OS 现在还可以在 Compute Module 4 以及 Pi 400（键盘电脑）上运行。对于像 Home Assistant OS 这样的无头系统来说，键盘可能不是理想的形态，但它自带良好的散热，所以也不算最差的选择 :-）。我们最近对 64 位版本的 Home Assistant OS 进行了更多测试，可以放心地为 Raspberry Pi 4 推荐 64 位版本。

### ODROID

ODROID 平台现在使用 Linux 5.9，为所有 ODROID 平台（如 ODROID N2(+)）带来了改进的支持。对于 N2(+)，现在还支持实时时钟。

### Open Virtualization Appliance/Intel NUC

x86 平台（Intel NUC、OVA - Open Virtualization Appliance）现在使用 Linux 5.9。OVA 镜像的内核启用了新驱动程序，支持带虚拟功能的 Intel 网络设备、Hyper-V 的 PCIe 直通，以及音频支持（HDA 音频设备）。

### 新开发板支持

除了 ASUS Tinker Board 之外，我们现在还支持 Tinker Board S，这是配备高速板载 eMMC 存储的变体。感谢 [@ubergeek801]，我们现在还支持 ODROID-C4，这是一种与 Raspberry Pi 形态相似且更具性价比的替代方案。

## 其他变更

构建流水线现在使用 GitHub Actions，并且我们使用 xz 压缩算法而不是 gz 来压缩镜像。烧录过程保持不变：Etcher 支持从 gz 和 xz 进行烧录。

目前我能想到的就是这些。5.8 版本将于今天发布到稳定通道，请留意 Supervisor 部分的更新通知。镜像可在 [GitHub](https://github.com/home-assistant/operating-system/releases) 上的发布部分获取。
