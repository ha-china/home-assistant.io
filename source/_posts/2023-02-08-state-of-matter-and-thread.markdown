---
layout: post
title: "Matter & Thread: where we’re at"
description: "Matter 与 Thread 现状更新，以及我们接下来的计划"
date: 2023-02-08 00:00:00
date_formatted: "February 8, 2023"
author: Paulus Schoutsen
comments: true
categories: Technology
---
Home Assistant 在 Matter 和 Thread 方面有很多进展。要跟上所有这些变化并不容易，因此我们想借此机会写一篇更新，介绍当前的状态以及我们接下来的计划。

摘要：

- Matter 已经可以工作，包括通过 Apple 和 Google 的 Thread 边界路由器连接的 Thread 设备。
- Home Assistant 中的 Thread 边界路由器已经可以运行，但要到下一个版本 Home Assistant 2023.3 才会集成。
- 我们扩展了 Matter 和 Thread 的文档，涵盖了最常见的问题，并加入了如何将 Matter 设备添加到 Home Assistant 的视频。
- 使用 [Home Assistant Yellow][yellow] 集线器的用户可以启用实验性的 Thread 边界路由器。
- 使用其他系统的用户可以通过 [Home Assistant SkyConnect][skyconnect] 获得 Thread 边界路由器。
- 宣布推出 [SL Web Tools][sl-web-tools]。它允许用户使用浏览器更新基于 SiLabs 芯片的 Zigbee/Thread 适配器，例如 Home Assistant SkyConnect。
- 我们正在开源我们的[自动化构建脚本][sl-builder]，用于为基于 SiLabs 芯片的 Zigbee/Thread 适配器创建可复现的固件构建。

<lite-youtube videoid="8y79Kq3QfCQ" videotitle="Add Matter device via iOS app in Home Assistant"></lite-youtube>

## Matter

[Matter][matter] 是一种新的本地运行的智能家居标准。它的首个版本于去年年底发布，目前正在被整个行业逐步采用。我们一直在努力使其与 Home Assistant 协同工作。

如今，Home Assistant 可以控制大多数 Matter 设备的基本操作。你可以添加基于 Wi-Fi 和 Thread 的设备，最常见的设备类型都能正常工作。Matter 桥接器尚不支持——这将在 Home Assistant 2023.3 中加入。

<!--more-->

Home Assistant 中的 Matter 实现构建在由连接标准联盟（CSA）成员开发的开源 Matter SDK 之上。这也是为 Google 和 Apple 产品提供 Matter 功能的同一 SDK。作为该联盟的成员，我们正在合作进一步改进这个 Matter SDK，使其成为我们 Matter 支持的坚实基础。

与这篇博文一起，我们对[我们的 Matter 文档][matter]发布了一次重大更新。我们添加了配有视频的说明，介绍如何将 Matter 设备与 Home Assistant 配对，以及如何将 Matter 设备从 Apple Home/Google Home 共享到 Home Assistant。

<lite-youtube videoid="-B4WWevd2JI" videotitle="Share Matter device from Google Home to Home Assistant"></lite-youtube>

## Thread

[Thread][thread] 是一种低功耗网状网络标准，允许用户在家庭网络中连接他们的设备。它使用与 Zigbee 相同的射频技术，但提供类似 Wi-Fi 的 IP 连接。Matter 支持 Thread 作为低功耗和电池供电设备的连接选项。

与这篇博文一起，我们对[我们的 Thread 文档][thread]发布了一次更新。我们解释了构成 Thread 网络的不同部分，以及如何在家中创建一个 Thread 网络。

<p class='img'>
<img src='/home-assistant/images/blog/2023-02-08-state-of-matter-and-thread/android-thread.png' alt='Screenshot of a Google prompt if Home Assistant can access network credentials.'>
Google Android 会询问你是否要将 Google Thread 凭据与 Home Assistant 共享。
</p>

随着用户在家中购买更多支持 Thread 的产品，他们最终可能会拥有多个 Thread 网络。由于一个 Thread 设备只能与单个 Thread 网络通信，因此能够统一你的 Thread 网络非常重要。

即将推出的 Home Assistant Thread 面板的目标是让你管理你的 Thread 网络，并帮助你将它们合并为一个。这是与 Home Assistant Companion 应用合作完成的，使我们能够在 Apple/Google 与 Home Assistant 之间同步 Thread 网络。

我们创建了这个面板的原型，你可以[在这里试用][thread-mockup]。

<p class='img'>
<a href="https://www.figma.com/proto/DDz0MNwzzxjJdeEHCamQi1/Thread?node-id=68:2863&scaling=scale-down&page-id=68:2862&starting-point-node-id=68:2863" target="_blank"><img src='/home-assistant/images/blog/2023-02-08-state-of-matter-and-thread/thread-mockup.png' alt='Screenshot of a Thread panel mockup.'></a>
Thread 面板原型的截图。 <a href="https://www.figma.com/proto/DDz0MNwzzxjJdeEHCamQi1/Thread?node-id=68:2863&scaling=scale-down&page-id=68:2862&starting-point-node-id=68:2863" target="_blank">打开原型</a>
</p>

## 用于 Thread 和 Matter 的硬件

Matter 和 Thread 都是正在进入主流市场的技术。这两种技术都有很多复杂的组成部分。我们高度依赖 Google、Apple 以及 CSA 其他成员所做的工作，使这些技术能够被 Home Assistant 用户使用（谢谢！）。

Google 和 Apple 已更新其产品以支持 Matter 和 Thread。然而，重要的是我们能够独立运行。Home Assistant Yellow 和 Home Assistant SkyConnect 包含可以同时运行 Zigbee 和 Thread 的射频芯片。我们正在努力使这种多协议支持对所有 Home Assistant 用户可用。

### Home Assistant Yellow

[Home Assistant Yellow][yellow] 是我们对完美家庭自动化集线器的诠释。它由 Raspberry Pi Compute Module 4（CM4）驱动，如果你需要更多内存，可以进行升级。而且如果存储空间不足，它还有插入硬盘的空间。[而且它是开放硬件。][yellow-docs]

<p class='img'>
<img src='/home-assistant/images/blog/2021-09-home-assistant-yellow/overview.png' alt='Overview of Home Assistant Yellow features.'>
</p>


在射频连接方面，它包含一个 Silicon Labs 模块，开箱即用地设置为提供 Zigbee。在最新的 Home Assistant 2023.2 版本中，你可以将 Home Assistant Yellow 变成 Thread 边界路由器。这可以通过在 {% my hardware title="**Settings** > **Hardware**" %} 中启用我们的实验性多协议支持并点击 Configure 来完成。

目前，一旦启用多协议支持，就无法将其禁用。我们很快会提供一种禁用多协议支持的方法，让用户在遇到问题时可以回滚。

Home Assistant Yellow 最初于 2021 年 10 月通过众筹推出。我们一直忙于生产，上个月已向所有原始支持者和大部分预购用户交付。

这就是为什么今天，我们很高兴地宣布 RaspberryPi.dk 将成为我们在 Crowd Supply 之外的第一家经销商，开始销售 Home Assistant Yellow。这些设备已经生产完毕，目前正在运往他们那里的船上。所有型号都可以在[他们的网站上预订][rpidk]。

一旦芯片短缺情况允许，将会有更多经销商加入！

### Home Assistant SkyConnect

Home Assistant 讲究选择自由。你不必局限于在官方硬件上运行它，你可以使用自己的硬件。事实上，Raspberry Pi 设备是迄今为止运行 Home Assistant 最受欢迎的平台，但有一个问题：它们缺乏任何智能家居射频连接。

我们创建了 [Home Assistant SkyConnect][skyconnect] 来提供缺失的智能家居连接。它包含一个与 Home Assistant Yellow 同系列的芯片。它开箱即用地设置为提供 Zigbee。在最新的 Home Assistant 2023.2 中，并且在使用 Home Assistant OS 时，你可以将 Home Assistant SkyConnect 变成 Thread 边界路由器。这可以通过在 {% my hardware title="**Settings** > **Hardware**" %} 中启用我们的实验性多协议支持并点击 Configure 来完成。

<p class='img'>
<img src='/home-assistant/images/connectzbt1/connectzbt1_isometric.png' alt='Picture of a Home Assistant SkyConnect.'>
</p>

Home Assistant SkyConnect 于 2022 年底通过我们的经销商网络推出（在[我们的网站][skyconnect]上点击"购买"）。许多经销商很快就卖断了货，但大多数应该很快会收到新库存。

与今天的博文一起，我们对 [SkyConnect 文档网站][skyconnect-docs]推送了一次重大更新，包括关于如何从其他 Zigbee 适配器迁移的教程。

## SiLabs multi-flasher 与 SL Web Tools

我们的使命是构建开放家居（Open Home）：一个提供隐私、选择自由和可持续性的智能家居。我们努力的一部分是构建工具，帮助其他创作者制作项目和产品，以进一步推动开放家居事业。

作为这项工作的一部分，两年前我们构建了 ESP Web Tools。它通过允许任何 ESP32/ESP8266 项目在其主页上提供简单的网页安装器，彻底改变了 DIY 固件世界，让用户可以直接从浏览器开始使用。它已被所有优秀的项目采用，包括 [Tasmota]、[WLED] 和 [ESPresense]。自 ESP Web Tools 推出以来，我们就一直希望将其扩展到更多设备。

今天我们宣布推出 [SL Web Tools][sl-web-tools]。它允许用户直接从浏览器管理使用 SiLabs 芯片的 Zigbee/Thread 适配器上的固件，无需终端或编译。这使任何创作者都能为其用户提供简单的固件更新，并让实验性更新可供测试，以快速修复错误。

要查看它的实际效果，SL Web Tools 已被添加到 [Home Assistant SkyConnect 文档][skyconnect-docs]中。

SL Web Tools 由我们新的开源 Python 包 [`silabs-universal-flasher`][sl-flasher] 提供支持。我们使用 [Pyodide] 在浏览器中运行它。

<lite-youtube videoid="-88K23e8XYw" videotitle="SL Web Tools: upgrading Zigbee firmware in the browser"></lite-youtube>

## 为 Silicon Labs 芯片构建固件

为 SiLabs 芯片编译固件可能是一件痛苦的事情。很难追踪不同的版本、你的补丁集以及不同的芯片。我们是自动化的拥护者，因此我们创建了一个自动化构建系统，为 Home Assistant Yellow 和 Home Assistant SkyConnect 创建可复现的固件构建。

我们将其开源，以便其他创作者更容易向其用户提供最新的固件。结合 SL Web Tools，我们提供了一个完整的方案，让其他创作者能够向其用户提供最新的固件更新。

[在 GitHub 上查找该仓库。][sl-builder]

[matter]: /integrations/matter
[rpidk]: https://raspberrypi.dk/en/?s=home+assistant+yellow&post_type=product
[skyconnect-docs]: https://skyconnect.home-assistant.io
[skyconnect]: /skyconnect
[sl-builder]: https://github.com/NabuCasa/silabs-firmware-builder
[sl-flasher]: https://github.com/NabuCasa/universal-silabs-flasher
[sl-web-tools]: https://github.com/NabuCasa/sl-web-tools
[thread-mockup]: https://www.figma.com/proto/DDz0MNwzzxjJdeEHCamQi1/Thread?node-id=68:2863&scaling=scale-down&page-id=68:2862&starting-point-node-id=68:2863
[thread]: /integrations/thread
[yellow-docs]: https://yellow.home-assistant.io/documentation/
[yellow]: /yellow
[Pyodide]: https://pyodide.org/en/stable/
[Tasmota]: https://tasmota.github.io/install/
[WLED]: https://install.wled.me/
[ESPresense]: https://espresense.com/firmware
