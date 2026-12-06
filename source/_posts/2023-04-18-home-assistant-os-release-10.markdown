---
layout: post
title: "Home Assistant OS 10: Better memory management and new board support"
description: "Home Assistant OS 10 released with better memory management and Hardkernel ODROID-M1 board support!"
date: 2023-04-18 00:00:00
date_formatted: "April 18, 2023"
author: Stefan Agner
comments: true
categories:
  - Announcements
og_image: /images/blog/2023-04-18-os10/social.png
---
<a href='https://github.com/home-assistant/operating-system/releases/tag/10.0'>
<img title='Home Assistant OS Release 10' alt='Home Assistant OS Release 10 Logo'
     src='/images/blog/2023-04-18-os10/social.png' style='border: 0;box-shadow: none;'>
</a>
<br><br>

**亮点**：

- 支持 Hardkernel ODROID-M1
- 改进的数据盘功能：
  - 提高了可靠性
  - 现在支持从一个数据盘迁移到新的数据盘
- 改进内存管理以提升整体设备性能，尤其是在低内存情况下
- 更新的软件包：Linux、Docker、BlueZ、NetworkManager

对于现有安装，无需任何手动操作！您可以放心更新，无需阅读这些较为技术性的发布说明。

## 目录

- [目录](#table-of-contents)
- [新板卡支持：Hardkernel ODROID-M1](#new-board-support-hardkernel-odroid-m1)
- [改进的数据盘功能](#improved-data-disk-feature)
- [高级内存管理](#advanced-memory-management)
- [更新的软件包](#updated-software-packages)

## 新板卡支持：Hardkernel ODROID-M1

Home Assistant OS 10 支持 Hardkernel ODROID-M1 单板计算机！最值得一提的是，ODROID-M1 原生支持 NVMe SSD 存储，这使其成为运行 Home Assistant 的又一个绝佳选择。凭借高达 2&nbsp;GHz 的四核 CPU 和最高 8&nbsp;GB 的内存，它甚至适合要求较高的 Home Assistant 安装。

目前，Home Assistant 可以从 SD 卡或 eMMC 启动。但请注意，从 eMMC 启动需要新的引导固件（Petitboot）（参见[板卡专属文档](https://github.com/home-assistant/operating-system/blob/dev/Documentation/boards/hardkernel/odroid-m1.md)）。引导固件目前不支持从 NVMe SSD 启动。不过，NVMe SSD 可以通过数据盘功能使用。

在 [Ameridroid](https://ameridroid.com/products/odroid-m1) 或直接在 [Hardkernel](https://www.hardkernel.com/shop/odroid-m1-with-4gbyte-ram/) 购买 ODROID-M1

<img src='/images/blog/2023-04-18-os10/hardkernel-odroid-m1.jpg' alt='Hardkernel ODROID-M1 single board computer with NVMe SSD plugged in'>

## 改进的数据盘功能

数据盘功能允许通过添加外部磁盘来扩展存储。使用数据盘功能时，所有经常读写的数据都会移动到该存储设备，只有 Home Assistant OS 本身保留在现有存储上（例如 SD 卡或 eMMC）。Home Assistant OS 是一个只读操作系统 &mdash; 只有在更新操作系统时才会写入 OS 分区。这确保了对现有存储的磨损降到最低。

在此 OS 版本中，配合最新版本的 Supervisor，数据盘功能变得更加用户友好：数据盘选择现在会列出可用数据盘的型号。在某些以前无法检测到磁盘的边缘情况下，现在可以可靠地检测到磁盘并将其作为新数据盘使用。

现在还可以从一个数据盘迁移到另一个数据盘：只需连接另一个磁盘，然后再次进入**移动数据盘**对话框。重启后，数据将被移动，旧的数据盘即可移除。您可以在**设置** > **系统** > **存储**右上角的溢出菜单中找到移动数据盘功能。

<img src='/images/blog/2023-04-18-os10/datadisk-new.png' alt='Screenshot showing the new data disk selection dialog'>

## 高级内存管理

在 Home Assistant OS 10 中，低内存设备通常会有更好的表现。首先，我们从 zram 迁移到了 zswap，这使我们可以将存储用作实际的交换空间。我们对内存管理进行了调优，以最大限度减少对存储的写入（防止 SD 卡和其他基于闪存的存储设备产生不必要的磨损）。

我们还提高了低内存情况下的可靠性和响应速度：Home Assistant OS 使用了一种名为 Multi-Gen LRU 的新内存管理机制，并配合颠簸预防功能。这使 Home Assistant OS 能够从低内存情况中快速恢复并保持响应。

一般来说，我们建议使用至少 1&nbsp;GB 内存的板卡，并确保内存使用率远低于 80%。您可以在**设置** > **系统** > **硬件**下监控整体内存使用情况。

## 更新的软件包

Home Assistant OS 使用最新发布的 Buildroot 2023.02 构建。它搭载了最新的长期支持 Linux 内核（6.1），这意味着驱动程序得到更新，设备支持更好。它使用最新版本的 Docker 23.0.3，这是我们为 Supervisor 和附加组件提供支持的容器引擎。最新版本的蓝牙软件包 BlueZ 5.66 包含多项错误修复，改善了与蓝牙设备的通信。Network Manager 1.40.16 已被证明与第三方 Thread 边界路由器（特别是 Apple 边界路由器）配合工作更加可靠。我们还专门针对 Thread 改进了 Home Assistant OS 上的 IPv6 邻居发现支持：Home Assistant OS 现在可以快速发现边界路由器从网络中消失，并在可用时使用替代的边界路由器。

希望您喜欢 Home Assistant OS 10.0！如果您有任何问题或反馈，请告诉我们。

_部分产品链接为联盟营销链接，通过这些链接购买产品时我们会获得少量佣金。_
