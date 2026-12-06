---
title: "New Hass.io images, based on HassOS"
description: "We have released HassOS, a brand new operating system for the purpose of running Hass.io"
date: 2018-07-11 00:00:00
date_formatted: "July 11, 2018"
author: Pascal Vizeli
author_twitter: pvizeli
categories: Announcements
og_image: /images/blog/2018-07-hassio-images/blogpost.png
---
经过 4 个月的努力，我们很高兴地宣布基于 HassOS 的全新 Hass.io 镜像。HassOS 是我们专门为运行 Hass.io 而打造的全新操作系统。没错，它支持 Raspberry Pi 3 B+！

## 有什么新变化

我们基于 [Buildroot] 框架构建了 HassOS。该系统的设计重点是一个极其小巧、高效的操作系统，像 hypervisor 一样运行 Docker。它只安装了刚好够运行 Supervisor 的软件。我们还注重安全性，例如，系统中没有默认密码，并且我们使用 [AppArmor] 来保护 HassOS 上的应用程序和容器。

主要特性：

- 通过 [Rauc] 经由 USB 或互联网（OTA）进行安全可靠的更新
- 使用 LZ4 压缩的根文件系统和部分内存
- 只读根文件系统，专为在嵌入式系统上运行而设计
- 通过 Dbus 连接的主机服务
- 最新的 LT Linux 内核
- 最新的 Docker-ce 版本
- 完全支持 NetworkManager
- 使用 Bluez 提供蓝牙支持
- 支持多种不同的硬件

## 迁移

HassOS 的设计与 ResinOS 不同。因此，我们无法提供从旧的 ResinOS 系统到新的基于 HassOS 系统的 OTA 更新。

你需要执行以下步骤来完成升级：

1. 如果你安装了蓝牙附加组件，请将其移除，因为它已不再需要。
2. 为当前系统制作一个 Hass.io 快照，并将其下载到你的电脑上。
3. 下载最新的 [Hass.io 稳定版][installation]。
4. 使用 [balenaEtcher] 将下载好的 Hass.io 镜像烧录到你的 SD 卡上。
5. Raspberry Pi：如果你修改过 `config.txt`（位于启动分区中），那么你还需要将这些更改应用到 HassOS。**不要**只是将旧系统中的文件复制到 HassOS 中！请手动应用这些更改！
6. 如果你使用自定义网络配置，或者已配置 SSH 开发访问，你需要创建一个配置 [U 盘][USB stick]。将 resin-sample 复制到 U 盘上的 `network` 文件夹中，然后将其插入你的设备。
7. 将刚烧录好 HassOS 的 SD 卡放入你的设备，然后开机启动。
8. 使用 SSH 或 Samba 附加组件将快照复制到主机上。
9. 通过 Hass.io 面板恢复你的快照。
10. 完成！

## 未来

HassOS 是一个出色的基础系统，让我们可以着手将各种精彩的功能集成到 Hass.io 中（并将它们带到 UI 上）。例如，我们计划在 UI 中加入网络和蓝牙配置功能。我们的目标是打造一个功能齐全的中枢系统，让任何人都能使用 Home Assistant。

Hass.io API 十分丰富，我们也会将它的更多功能引入 Home Assistant。例如，可以让你监控附加组件甚至 Home Assistant 本身系统使用情况的传感器。

向所有为我们捐款购买硬件的人致以衷心的感谢！谢谢你们！我们已经开始让 HassOS 兼容各种硬件，目前的目标是每 7-14 天发布对新设备的支持，并一直坚持下去，直到支持所有主流 IoT 开发板。

欢迎随时加入这个项目，帮助我们改进文档，或参与其他能帮助我们前进的工作。

[Rauc]: Safe and Secure Updating
[Buildroot]: https://buildroot.org/
[AppArmor]: https://gitlab.com/apparmor/apparmor/wikis/home/
[USB stick]: https://github.com/home-assistant/hassos/blob/rel-1/Documentation/configuration.md#automatic
[installation]: /hassio/installation/
[balenaEtcher]: https://www.balena.io/etcher
