---
layout: post
title: "Raspberry Pi 5 support and more in Home Assistant OS release 12 & Supervisor update"
description: "HAOS 12 adds support for Raspberry Pi 5 and ODROID-M1S boards, with the Linux kernel updated to 6.6. Additionally, backups have become faster, and add-ons can now signal when they should not be auto-updated."
date: 2024-02-26 00:00:00
date_formatted: "February 26, 2024"
author: Stefan Agner
comments: true
categories: HAOS
og_image: /images/blog/2024-02-haos12/haos12.png
---
**TL;DR：** Home Assistant OS 12 增加了对 Raspberry Pi 5 和 ODROID-M1S 开发板的支持，Linux 内核更新至 6.6。此外，备份速度变得更快，附加组件现在可以标记自己不应被自动更新。

<p><img src='/images/blog/2024-02-haos12/haos12.png' class='no-shadow' /></p>

## Raspberry Pi 5

随着 Home Assistant OS 12 的发布，我们正式宣布支持 Raspberry Pi 5！在过去的几个月里，许多 Home Assistant OS 用户对预览版本进行了大量测试，在经历了最初一些与 Raspberry Pi 5 特有更新机制相关的小问题之后，如今一切已经稳定可靠。由于目前三分之一的 Home Assistant 用户都使用 Raspberry Pi 开发板作为其专用的 Home Assistant 系统，我们相信这一支持会让许多用户非常高兴！

与其他 Raspberry Pi 开发板相比，HAOS 不使用 U-Boot 作为额外的引导加载程序，而是利用 Raspberry Pi 内置的"tryboot"功能，在更新失败时自动回退到之前的版本。集成这一新的更新机制需要我们进行更长时间的测试。

在我们的测试中，Raspberry Pi 5 更高的 CPU 主频（最高 2.4GHz）使 Home Assistant 的运行明显比之前的 Raspberry Pi 开发板更加流畅。此外，一块提供 NVMe SSD 支持的 Raspberry Pi HAT 可以让你为 Raspberry Pi 扩展快速、可靠且高性价比的存储。我们建议使用 SD 卡作为启动介质，并使用[数据磁盘功能](/common-tasks/os/#using-external-data-disk)将大部分 Home Assistant 安装内容转移到 NVMe 上。这很容易设置，并能保证可靠的启动。

## ODROID-M1S

Raspberry Pi 5 并不是本次版本支持的唯一新开发板。我们很高兴地宣布，得益于 Tim Lunn（darkxst）的社区贡献，韩国厂商 Hardkernel 的受支持 ODROID 设备家族进一步壮大，他为 ODROID-M1S 实现了开发板支持。ODROID-M1S 是 Hardkernel 最新的单板计算机，与 Home Assistant OS 10 中已添加支持的 ODROID-M1 类似。这块新开发板提供更纤巧的外形、板载 4 或 8 GB 内存，以及内置的 64 GB eMMC 存储。Home Assistant OS 既可以从 SD 卡启动，也可以按照[文档](https://github.com/home-assistant/operating-system/blob/dev/Documentation/boards/hardkernel/odroid-m1s.md)中描述的步骤将系统刷写到 eMMC 存储上。虽然该开发板也有用于固态硬盘的 NVMe 插槽，但它不支持作为启动设备。不过，与 Raspberry Pi 5 一样，它仍然可以用作数据磁盘。

与它的大哥一样，ODROID-M1S 由四核 ARM Cortex-A55 驱动，但 ODROID-M1 搭载的 Rockchip RK3568 SoC（性能略强一些），而这块开发板采用的是 RK3566。一些好奇心较强的读者可能会注意到，这正是我们的 Home Assistant Green 上所使用的同一款处理器！虽然这两块开发板有诸多相似之处，但 Home Assistant Green 能为你提供开箱即用的无缝体验，让你在几分钟内完成智能家居的设置。不过 Home Assistant 也崇尚选择的自由，所以如果你更倾向于 DIY 方式，ODROID-M1S 或许正是适合你的选择。

## Linux 6.6

Home Assistant OS 12 现已搭载 Linux 内核 6.6！对于想在之前 6.1 内核所不支持的新硬件上运行 Home Assistant 的用户来说，这是个好消息。此次版本更新还让我们得以扩充受支持的 Wi-Fi 和蓝牙卡列表，包括你在新迷你 PC（Home Assistant OS 的热门平台）中可能见到的那些。在 Raspberry Pi（包括 Home Assistant Yellow 中的 CM4）上运行的用户可能会注意到，他们的内核版本仍然以 6.1 开头。这是因为我们使用的不是上游内核，而是由 Raspberry Pi 开发者维护的下游内核。不过该内核也已更新至最新的稳定版本，我们希望这能解决一些偶发的 bug。

Home Assistant OS 坚持使用 LTS（长期支持）内核，这类内核通常每年发布一次——与我们用于 Home Assistant OS 的基础系统 Buildroot 一样。这一次，我们略微提前了一些，因为通常内核更新会与 Buildroot 版本升级同步进行。但别担心，Buildroot 的更新也即将到来，我们预计会在未来几周内即将发布的某个 Home Assistant OS 小版本中包含这一更新。这将为本年度 Home Assistant OS 的春季大扫除画上句号，我们也将再次专注于新功能和改进！

## 更快的备份

Home Assistant Supervisor 和 Core 内置的备份功能已变得快得多。得益于 bdraco 的贡献，备份功能借助一个名为 isal 的库获得了更快的压缩速度，该库为压缩和解压提供了优化的底层函数。更重要的是，备份功能现在避免了中间拷贝，使其在较慢的存储介质上速度提升尤为明显。如果你之前因为备份太慢而使用未压缩备份，那么现在是时候重新尝试压缩备份了！😀

<p><img src='/images/blog/2024-02-haos12/supervisor-backup-speed-improvements.png' class='no-shadow' alt='Comparison of the speed of a 100MB backup on a Home Assistant Yellow, between Supervisor 2023.12.1 and 2024.02.0.' /></p>

Home Assistant OS 用户的备份功能是 Supervisor 的一部分。在过去几周的版本发布中，你应该已经逐步收到了这些改进。在撰写本文时，你的安装应该已经运行在内置所有这些改进的 Home Assistant Supervisor 2024.02.0 上。

## 更安全的附加组件自动更新

最后同样重要的是，Supervisor 为附加组件提供了自动更新标志。然而，根据附加组件更新的性质，新版本可能需要用户干预，或包含破坏性变更。附加组件开发者现在可以选择阻止自动更新到此类版本。启用自动更新的用户可能会在自动更新已开启的情况下仍然看到更新通知。这意味着附加组件的作者决定此特定更新不应被自动更新，而应由用户手动批准。

注意：我们一般不建议对附加组件使用自动更新，因为即使是安全的更新也可能干扰正常运行。例如，在自动更新像 Z-Wave JS 这样的附加组件期间，你的 Z-Wave 设备可能会在短时间内意外变为不可用。对于此类附加组件，更好的做法是每隔一段时间安排一些时间来维护你的 Home Assistant 系统，并批量更新你的附加组件。
