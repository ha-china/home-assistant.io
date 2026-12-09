---
layout: post
title: "Home Assistant OS Release 6"
description: ""
date: 2021-06-11 00:00:00
date_formatted: "June 11, 2021"
author: Stefan Agner
author_twitter: falstaff_ch
comments: true
categories: Release-Notes
og_image: /images/blog/2021-06-11-os6/social.png
---
<a href='https://github.com/home-assistant/operating-system/releases/tag/6.0'>
<img title='Home Assistant OS Release 6' alt='Home Assistant OS Release 6 Logo'
     src='/home-assistant/images/blog/2021-06-11-os6/social.png' style='border: 0;box-shadow: none;'>
</a>

Home Assistant OS 6.0 稳定版现已发布！

**亮点**：

- OS Agent，实现操作系统与 Supervisor 更好的集成
- 支持更多 Wi-Fi 和蓝牙设备
- 更小的虚拟机磁盘镜像

- 改进：通用 x86-64 系统支持

## 目录

- [操作系统变更](#operating-system-changes)
  - [OS Agent](#os-agent)
  - [底层变更](#under-the-hood)
- [设备支持](#device-support)
  - [Raspberry Pi](#raspberry-pi)
  - [通用 x86-64](#generic-x86-64)
  - [Open Virtualization Appliance](#open-virtualization-appliance)
  - [更多 Wi-Fi 和蓝牙设备支持](#additional-wifi-and-bluetooth-device-support)
  - [Homematic IP 支持](#homematic-ip-support)
  - [Google Coral PCIe AI 加速器支持](#google-coral-pcie-ai-accelerator-support)
- [其他变更](#other-changes)

## 操作系统变更

### OS Agent

操作系统第 6 版带来了一个全新的、用 Go 编写的守护进程，名为 OS Agent。
这使得 Supervisor 能够访问操作系统的更多方面。其中一个方面是
将数据迁移到外部数据磁盘，或者清除数据以便无需重新安装即可重新开始。不过请注意，目前
Supervisor 和前端中所需的逻辑仍在开发中。

### 底层变更

在底层，操作系统已更新至最新的上游 Linux 5.10 内核
以及 Buildroot 2021.02.1。最新的 Buildroot 版本带来了大量
新软件版本以及错误和安全修复。一些获得更新的关键组件
包括 systemd 247 和 Docker 容器引擎
20.10.6。

### 其他变更

- 操作系统在整个软件栈中使用的短名称已更名为
  "haos"。从用户角度来看变化不大，但会导致新的文件
  名称。
- Home Assistant CLI 现在在 tty1 上启动，而不是登录提示符。HA CLI 横幅会显示 IP 和其他设备信息，无需
  连接键盘登录。
- root 用户的默认 shell 现在是 Busybox ash。这使得可以通过 SSH 使用
  scp 及类似工具。
- 系统启动现在会延迟，直到系统时间已与 NTP 服务器同步。这避免了在系统时间不准时与启用 SSL/TLS 的服务器之间的连接问题。实际上，延迟应该只有几
  秒钟。如果 NTP 服务器不可达（例如没有互联网连接），系统将在 90 秒后继续启动。

## 设备支持

### Raspberry Pi

所有 Raspberry Pi 版本都已更新为使用来自 Raspberry Pi 团队的 Linux 内核 5.10，与 Raspberry Pi OS 相同。包含安全修复的
CYW43455（Raspberry Pi 3 B+/4）最新蓝牙固件现已包含在 Raspberry
Pi 镜像中。

### 通用 x86-64

在 Home Assistant OS 6 中，板型/镜像"Intel NUC"已更名为"通用
x86-64"。现有的"Intel NUC"安装将在更新时自动迁移到
"通用 x86-64"镜像。

早在 OS 5 时，"Intel NUC"镜像就已可用于大多数支持 UEFI 的 x86-64
系统。此次更名正是为了强调这一事实。Home Assistant OS 欢迎通过添加驱动程序来扩展对其他 x86-64 平台的支持。不过，
请记住我们无法接触到所有 x86-64 硬件，因此对
设备的支持是尽力而为的。

其他变更：

- Intel IGC 网络驱动程序支持 Intel 网卡，例如某些较新 Intel NUC 设备上使用的 I225-LM/I225-V。

- Home Assistant OS 6 包含最新版本的 Barebox 引导加载程序 2021.05.0，
  它修复了从大于 2TB 的硬盘启动的问题。

- Thinkpad 设备的 ACPI 内核驱动程序已启用。

### Open Virtualization Appliance

虚拟磁盘镜像现在从稀疏文件构建，从而
使实际磁盘镜像体积更小。磁盘镜像现在也以更常见的 zip 文件格式分发（qcow2 镜像除外，它们主要在
Linux 上使用，仍采用 xz 压缩格式）。

默认情况下，该镜像现在启用了串行控制台，这对于在无头主机系统上访问
Home Assistant OS 非常有用。

### 更多 Wi-Fi 和蓝牙设备支持

Ralink rt27xx/rt28xx/rt30xx 以及 Realtek 87xx/88xx 设备，现在
在没有板载 Wi-Fi/蓝牙的板型上受支持。对于用于虚拟化环境的 OVA 镜像（使用硬件
直通功能时）也是如此。对于 OVA 镜像，Intel 固件现在也包含在镜像中，因此 Intel Wi-Fi/蓝牙设备也可以在
直通模式下使用。

### Homematic IP 支持

[@jens-maus] 为 RPI-RF-MOD 或 HM-MOD-RPI-PCB 设备贡献了 Homematic/Homematic IP 双栈支持的操作系统支持。结合
[RaspberryMatic CCU 附加组件](https://github.com/jens-maus/RaspberryMatic/wiki/Installation-HomeAssistant)，
可以在 Home Assistant 中提供 RaspberryMatic 的完整功能。

### Google Coral PCIe AI 加速器支持

[@ryddler] 启用了 Google Coral PCIe TPU 设备的驱动程序。这使得可以在所有支持 PCIe 的板型上使用
Google Coral Mini PCIe 加速器或 M.2 加速器。


就这些了，各位！快去更新吧！

[@jens-maus]: https://github.com/jens-maus
[@ryddler]: https://github.com/ryddler
