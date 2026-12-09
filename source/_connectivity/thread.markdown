---
title: "Thread"
icon: "cbi:thread-net"
description: "Thread 是一种面向传感器和开关等设备的低功耗无线网状网络技术。设备使用 Matter 或 Apple HomeKit 等协议进行控制。"
related:
  - docs: /integrations/thread/
    title: Thread 集成
  - docs: /connectivity/matter/
    title: 关于 Matter
  - docs: /integrations/homekit_controller/#adding-a-homekit-device-through-thread
    title: 通过 Thread 添加 Apple HomeKit 设备
---

Thread 是一种面向物联网（IoT）设备的低功耗网状网络标准。低功耗这一特性对电池供电的智能家居设备非常重要。不过它的带宽也很低，因此非常适合那些不需要发送大量数据的应用场景，例如开关或运动传感器。

Thread 使用与 Zigbee 相同的 <abbr title="radio frequency">RF</abbr>（射频）技术（IEEE 802.15.4），但提供类似 Wi-Fi 的 IP 连接能力。与 Zigbee 不同的是，Thread 本身并不能控制设备：它只是一种通信协议。要控制 Thread 设备，需要一个更高层的协议：{% term Matter %} 或 Apple HomeKit。Thread 设备使用 IPv6 标准在网状网络内部和外部进行通信。

本页面介绍如何识别和添加 Thread 设备，以及可以使用哪些 Thread 边界路由器。要将 Home Assistant 变成 Thread 边界路由器，请参阅 [Thread](/home-assistant/integrations/thread/) {% term integration %}。

## 基于 Thread 的智能家居设备上的标志

如果你有一款基于 Thread 的消费类设备，通常会在包装上看到 Thread 标志。

<p class='img'><img width="200" src='/home-assistant/images/integrations/thread/thread-requires-border-router.png'></p>

"Built on Thread: requires border router"（基于 Thread 构建：需要边界路由器）标志表示 Thread 是该设备唯一支持的网络协议。你无法通过 Wi-Fi 与该设备通信。

此外，你还会在包装上看到 {% term Matter %} 或 Apple HomeKit 标志。

{% term Matter %} 和 Apple HomeKit 是智能家居协议。它们负责处理 Thread 凭据，并将你的 Thread 设备连接到 Thread 网络。要控制你的设备，需要一个智能家居协议。这两种家居自动化标准都受到 Home Assistant 的原生支持。

## 将基于 Thread 的设备添加到 Home Assistant

基于 Thread 的设备如何添加到 Home Assistant，取决于它所使用的家居自动化标准。

1. 如果你在设备包装上看到 {% term Matter %} 标志，请按照[将 Matter 设备添加到 Home Assistant](/home-assistant/integrations/matter/#adding-a-matter-device-to-home-assistant) 的步骤操作。

   <img src="/home-assistant/images/integrations/thread/matter_onpackbadge_logo.png"  width="200">

2. 如果你在设备包装上看到 Apple HomeKit 标志，请按照[将 HomeKit 设备添加到 Home Assistant](/home-assistant/integrations/homekit_controller/#adding-a-homekit-device-through-thread) 的步骤操作。

   <img src="/home-assistant/images/integrations/thread/apple-works-with-homekit-logo.png"  width="200">

## 关于 Thread 边界路由器

Thread 边界路由器是一种网络设备，它将 Thread 网状网络（由低功耗 IoT 设备组成）连接到其他 IP 网络，例如以太网或 Wi-Fi。

IoT 设备使用 Thread 边界路由器与网状网络之外的任何支持 IPv6 的设备通信。Thread 边界路由器通过 Wi-Fi 或以太网连接到你的网络，并使用其 <abbr title="radio frequency">RF</abbr> 射频芯片与 Thread 网状网络通信。<abbr title="Thread border router">TBR</abbr> 在你的本地网络和 Thread 网状网络之间路由数据包。边界路由器不会查看这些数据包的内容，只是转发它们。

Thread 边界路由器不控制设备。设备控制由应用层协议（如 Matter 或 Apple HomeKit）处理。

![image](/home-assistant/images/integrations/matter/matter_thread_infographic.png)

图片来自 Thread Group 的 [Thread Smart Home Fact Sheet](https://www.threadgroup.org/support#Resources)。它展示了 {% term Matter %}、{% term Thread %} 和边界路由器的整体格局。除了 Matter，这里也可能是其他协议，例如 HomeKit。

与其他协议不同，Thread 可以在单个网络中使用多个边界路由器。这可以扩大无线覆盖范围，并降低单点故障的风险。对于设备数量可能很多且分布范围较广的家居自动化场景来说，这非常理想。

### OpenThread 边界路由器

OpenThread 是 Thread 的开源实现，最初由 Google 发布。几乎所有市售的 Thread 边界路由器都基于该开源实现。然而，<abbr title="Thread border routers">TBR</abbr> 的配置并不属于 Thread 标准的一部分。这意味着 Google 和 Apple 的 <abbr title="Thread border routers">TBR</abbr> 实现由各自各自的生态系统进行设置和配置。

虽然 Home Assistant 可以*使用*任何边界路由器，但它只能*配置*和*控制*基于开源实现中提供的 REST API 构建的 OpenThread 边界路由器。**OpenThread Border Router** 应用就是基于这个开源 OpenThread 代码构建的，并且启用了 REST API。

## Thread 边界路由器设备列表

Home Assistant 可以充当 Thread 边界路由器。但它也支持第三方边界路由器。通常，Thread 边界路由只是智能家居设备的一项辅助功能。例如，Nest Hub（第 2 代）是一个智能显示屏、一个 Google Home 控制器和一个 Chromecast 目标设备，但同时也内置了 Thread 边界路由器。

目前，以下 <abbr title="Thread border router">TBR</abbr> 设备已知可与 Home Assistant 配合使用。
这些边界路由器可能需要 iPhone 或 Android 手机进行初始设置。具体要求取决于你的设备所使用的家居自动化协议（{% term Matter %} 或 Apple HomeKit）。在购买边界路由器之前，请查看相应流程中的前提条件：

- [将 Matter 设备添加到 Home Assistant](/home-assistant/integrations/matter/#adding-a-matter-device-to-home-assistant)
- [通过 Thread 添加 Apple HomeKit 设备](/home-assistant/integrations/homekit_controller/#adding-a-homekit-device-through-thread)

### Home Assistant

开箱即用时，Home Assistant Connect&nbsp;ZBT-1、[Connect&nbsp;ZBT-2](/home-assistant/connect/zbt-2/) 和 Yellow 运行的是 Zigbee，而不是 Thread。

- 如果你拥有 Home Assistant Yellow、Connect&nbsp;ZBT-1 或 [Connect&nbsp;ZBT-2](/home-assistant/connect/zbt-2/)，你可以使用它们的 Thread 射频。按照以下步骤[将 Home Assistant 变成 Thread 边界路由器](/home-assistant/integrations/thread/#turning-home-assistant-into-a-thread-border-router)。

### Google

- **显示屏**：Nest Hub（第 2 代）、Nest Hub Max
- **Wi-Fi 路由器**：Nest Wifi Pro（Wi-Fi 6E）、Nest Wifi
- **电视**：Google TV Streamer（4K）

### Apple

- **音箱**：HomePod（第 2 代）、HomePod mini
- **电视**：Apple TV 4K（第 3 代）Wi-Fi + Ethernet、Apple TV 4K（第 2 代）

### 其他

还有一些其他公司也提供具备边界路由器功能的设备，例如 Nanoleaf 或 Amazon。
