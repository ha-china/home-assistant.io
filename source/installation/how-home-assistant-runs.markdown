---
title: "Home Assistant 的运行方式"
description: "Home Assistant 全天候运行在您家中的独立系统上。了解原因、相关要求、可用的系统，以及如何在这些系统上安装 Home Assistant。"
---

Home Assistant 运行在您家中的独立系统上，日夜不停。它连接您的设备、运行您的自动化，并保存传感器的历史记录。您通过其他设备来使用它。例如，您可以使用手机、挂在墙上的平板电脑或笔记本电脑。您可以在浏览器或 [Home Assistant Companion 应用](https://companion.home-assistant.io/)中打开它。

Home Assistant 在本地运行，因此即使断网，使用本地协议的自动化和设备仍能继续工作。依赖厂商云端的设备仍需要互联网连接。您的数据保存在家中。若要在外出时使用 Home Assistant，请设置[远程访问](/home-assistant/docs/configuration/remote/)。

## 一个全天候保持开启的系统

Home Assistant 全天候控制您的家。例如，它在日落时打开门廊灯，或在漏水传感器检测到水时向您发送通知。如果运行 Home Assistant 的系统被关闭或进入休眠，这些都不会发生。手机上的 Companion 应用无法接管，因为它只显示和控制 Home Assistant 所做的事情。

这就是为什么运行 Home Assistant 的系统需要全天候保持开启。一个小巧、安静的设备很适合这个用途。例如，您可以使用 [Home Assistant Green](/home-assistant/green/) 或 Raspberry Pi。

## 无需屏幕

运行 Home Assistant 的系统不需要显示器、键盘或鼠标。您只需将其连接电源和家庭网络。然后在同一网络上的另一台设备的浏览器中打开 Home Assistant。

如果可以，请使用以太网线将系统连接到路由器。以太网比 Wi-Fi 更可靠。安装指南使用以太网连接来设置系统。

## 一个专用于 Home Assistant 的系统

推荐的运行 Home Assistant 的方式是 {% term "Home Assistant Operating System" %}。它是一个完整的操作系统。除了 Home Assistant 本身，它还提供用于更新、备份和 {% term apps %} 的工具。当您将其直接安装到设备上时，该设备硬盘上的所有内容都会被擦除；在虚拟机中，则只有虚拟机的磁盘会受到影响。

您可以通过以下方式之一运行 Home Assistant OS：

- 在一台只运行 Home Assistant 的设备上。
  - 例如，Home Assistant Green、Raspberry Pi，或一台不再用于其他用途的迷你电脑。
- 在一台您还用于其他用途的计算机上的虚拟机中。
  - 此时 Home Assistant OS 只使用虚拟机，而不是整台计算机。但计算机仍需全天候保持开启。

Home Assistant 不是像其他软件那样安装在 Windows 或 macOS 上的应用。要使用您的 Windows 或 Mac 计算机，您需要在其上的虚拟机中运行 Home Assistant OS。

还有 {% term "Home Assistant Container" %}，它可以在您自己的 Linux 系统上与其他软件并行运行。它不支持应用（apps）。关于区别，请参阅[关于安装类型](/home-assistant/installation/#about-installation-types)。

## 可以运行 Home Assistant 的系统

最快的入门方式是 Home Assistant Green，它已预装 Home Assistant。您也可以使用已有的硬件。

您可以在以下系统上运行 Home Assistant。每个链接都指向相应的安装指南。

- [Home Assistant Green](/home-assistant/green/)。
- [Home Assistant Yellow](/home-assistant/installation/yellow/)。
- 配备至少 2&nbsp;GB 内存和至少 32&nbsp;GB SD 卡的 [Raspberry Pi](/home-assistant/installation/raspberrypi/) 4 或 5。
- 一块 [ODROID](/home-assistant/installation/odroid/) 开发板，例如 ODROID-N2+ 或 ODROID-M1。
- 一台配备可在 UEFI 模式下启动的 64 位 Intel 或 AMD 处理器的[迷你电脑或其他计算机](/home-assistant/installation/generic-x86-64/)。
  - 最近 10 年内制造的大多数计算机都可以做到。安装指南会介绍如何开启 UEFI 模式。
- 一台配备至少 2&nbsp;GB 内存和 2 个虚拟处理器的虚拟机。
  - 对大多数家庭来说，4&nbsp;GB 内存和 4 个虚拟处理器的效果更好。
  - 您使用虚拟化软件创建虚拟机。例如，您可以使用 VirtualBox、KVM、Proxmox、VMware 或 Hyper-V。具体步骤请参阅 [Linux](/home-assistant/installation/linux/)、[macOS](/home-assistant/installation/macos/)、[Windows](/home-assistant/installation/windows/) 或[其他系统](/home-assistant/installation/alternative/)。
- Home Assistant Container，运行在您自己的、装有 Docker 的 [Linux](/home-assistant/installation/linux/) 系统上。

## 安装 Home Assistant 的方式

安装 Home Assistant 的方式取决于所用的系统。对于大多数系统，您使用 Home Assistant OS 镜像。镜像是一个包含完整操作系统的单个文件。

- Home Assistant Green 已预装 Home Assistant。您只需连接电源和网络。
- 对于 Raspberry Pi、ODROID 或迷你电脑，您需要将 Home Assistant OS 镜像写入其存储设备。例如，您可以使用 Raspberry Pi Imager。您所用系统的安装指南中有具体步骤。
- 对于虚拟机，您需要下载适用于您的虚拟化软件的 Home Assistant OS 镜像，并用它创建虚拟机。

安装完成后，对于 Home Assistant OS，请在同一网络上的设备的浏览器中打开 `homeassistant.local`。对于 Home Assistant Container，请打开 `http://YOUR_HOST:8123`，其中 `YOUR_HOST` 是运行容器的主机名或 IP 地址。然后，[创建您的账户并设置 Home Assistant](/home-assistant/getting-started/onboarding/)。
