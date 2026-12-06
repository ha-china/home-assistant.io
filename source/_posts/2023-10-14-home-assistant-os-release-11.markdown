---
layout: post
title: "Home Assistant OS 11: Low-latency scheduler and VM snapshot improvements"
description: "Home Assistant OS 11 released with low-latency scheduler enabled and VM snapshot improvements on KVM/Proxmox."
date: 2023-10-14 00:00:00
date_formatted: "October 14, 2023"
author: Stefan Agner
comments: true
categories:
  - Announcements
---
Home Assistant OS 11 没有什么重大或炫目的功能可以重点介绍。相反，它包含许多小的改进和亮点。蓝牙使用量的增加暴露了 Home Assistant OS 中的不少问题，其中一些我们仍在处理中。Home Assistant OS 10 的主要问题之一是由 Linux 内核蓝牙协议栈本身在处理蓝牙广播时的一个 bug 引起的。在社区的帮助下，我们成功复现并定位了该问题，并向蓝牙开发者提供了必要的线索。这不仅为 Home Assistant OS 和 Supervised 用户，也为整个 Linux 社区带来了蓝牙协议栈的修复 🎉（详见 issue https://github.com/home-assistant/operating-system/issues/2535）。

我们还改进了随 Home Assistant OS 11 一起提供的着陆页。当用户首次启动全新安装的 Home Assistant OS 时，会看到这个着陆页。它采用了与 Home Assistant Core 引导流程相同的新外观，并在引导阶段跟踪问题，如果在这个关键的设置阶段出现错误，会自动显示。

<img src='/images/blog/2023-10-14-home-assistant-os-11/home-assistant-os-11-landing-page.png' alt='Screenshot of the new Home Assistant landing page'>

Home Assistant OS 11 附带的新着陆页

本月，我们 Nabu Casa 的 Home Assistant OS 团队迎来了一位新成员：随着 [Jan Čermák](https://github.com/sairon) 的加入，我们将有更多精力来实现新功能，并处理社区报告的问题。欢迎 Jan！

最后：Home Assistant OS 11 将预装在下一批 Home Assistant Green 中 🎉

尽情享受最新版本的 Home Assistant OS 吧！

Stefan

<!--more-->

- [Linux 的可抢占内核配置](#linux-preemptible-kernel-configuration)
- [VM 文件系统冻结会被转发给 Home Assistant](#vm-filesystem-freeze-is-being-relayed-to-home-assistant)
- [Docker 和 containerd 升级](#docker-and-containerd-upgrades)
- [Home Assistant OS 11 的更多亮点](#more-highlights-in-home-assistant-os-11)


## Linux 的可抢占内核配置
我们全面采用了 Linux 的可抢占内核配置。其结果是，即使在繁忙的系统上（例如由于缓慢的 I/O 操作），延迟也会更低，使您的智能家居响应更加迅速。

## VM 文件系统冻结会被转发给 Home Assistant
VM 文件系统冻结（由 VM 快照触发）对于基于 Proxmox（或其他基于 KVM 的 VM）的更高级设置来说是一个非常实用的功能。
如今，Home Assistant 的 recorder 集成底层使用一个数据库（默认为 SQLite）。当 Home Assistant 进行备份时，Supervisor 会在复制数据库文件之前通知数据库引擎（目前，这已针对 SQLite 和 MariaDB 实现）。到目前为止，这对 VM 文件系统冻结并不起作用。有了该通知，数据库引擎可以采取必要的步骤，确保在备份发生之前数据库文件处于一致状态。
然而，在使用 VM 快照功能创建快照时，数据库并不知道这一点，快照最终可能会包含不一致的数据库状态。在恢复快照时，数据库可能能够也可能无法从该不一致状态中恢复。这可能导致 recorder 数据部分甚至全部丢失。
在 Home Assistant OS 11 中，在基于 Proxmox/KVM 的 VM 上使用快照功能时，文件系统冻结现在会被转发给 Home Assistant。Home Assistant 随后会使用与备份相同的通知机制。这确保了 VM 快照始终是一致的，使您的智能家居系统的回滚更加可靠。

## Docker 和 containerd 升级

在此版本中，Home Assistant OS 采用了最新版本的 Docker（v24.0.6）和 containerd（v1.7.6），确保更好的性能和容器管理。我们还改进了 containerd 配置，移除了不必要的组件。这样，containerd 使用的 CPU 和内存资源更少，确保整体性能更好。

## Home Assistant OS 11 的更多亮点

- **一致的网络接口命名**：在基于 Arm 的开发板上，网络名称现在基于设备树进行枚举。这意味着第一个以太网设备将不再命名为 eth0，而是命名为 end0。之前使用的相同网络配置会自动应用到具有新名称的网络接口上。
**这可能是一个破坏性变更 ⚠️**：如果您在自定义脚本或自动化中使用了以太网接口的名称，您将需要调整为新名称（如网络设置中所示）！
- **蓝牙改进**：更新到较新版本的 BlueZ，修复蓝牙 LE 广播停滞 bug，并优化蓝牙设备缓存管理。
- **改进的内核配置**：我们改进的内核配置旨在提升 Docker 的 overlayfs 性能，使容器操作更加流畅。
- **支持 Home Assistant Green 上的 LED 控制**：Home Assistant Green 正面的三个 LED 现在可以通过硬件设置进行控制。
- **调整后的开发工作流程**（我个人最喜欢的，不过我可能有偏见 😉）：我们调整后的开发工作流程支持更多增量变更，并融入了更多自动化。这将使开发者更容易开发和改进 Home Assistant OS。
