---
title: "Matter"
connectivity: matter
icon: "material-symbols:matter"
description: "Matter 是一项智能家居标准，让设备可以在多个平台上协同工作。它支持通过 Wi-Fi、以太网或 Thread 进行本地控制。"
related:
  - docs: /integrations/matter/
    title: Matter 集成
  - docs: /connectivity/thread/
    title: 关于 Thread
---

Matter 是一项面向家庭自动化产品和物联网（IoT）设备的新型智能家居连接标准，详见其[维基百科条目](https://en.wikipedia.org/wiki/Matter_(standard))。

Matter 的首个 1.0 版本于 2022 年 10 月发布。Matter 目前仍在智能家居市场逐步推广的过程中。由于承诺实现跨所有生态系统的互操作性，它获得了广泛关注。Google、Apple 和 Amazon 等最大的科技公司联合起来，在 CSA（[Connectivity Standards Alliance](https://csa-iot.org/)）的框架下开发了这项新的智能家居连接标准。已经活跃在家庭自动化市场的各大科技公司都宣布正在或将要开发兼容 Matter 的产品，并加入了开发工作。

Matter 产品在本地运行，并始终支持本地控制，设备控制无需任何互联网连接或云服务。从技术角度来看，你可以在不连接厂商专属云服务的情况下，将兼容 Matter 的设备与 Home Assistant 一起使用。不过，某些厂商可能要求你先创建账户，才能为某些产品启用 Matter 支持（尤其是作为家电出售的商业厂商自有品牌的网关/桥接器/集线器/控制器）。

与其他常见的基于无线电的 IoT 协议（如 Zigbee、Z-Wave 和 Bluetooth）不同，Matter 标准规范本身并不包含其专有的无线电协议或网络传输协议，而是一种在应用层**运行于**现有网络基础设施之上的服务控制协议，所有 Matter 设备都通过你现有的[局域网（即 Wi-Fi 和以太网等 LAN 网络）](https://en.wikipedia.org/wiki/Local_area_network)或 [Thread（低功耗无线个人区域网络）](https://en.wikipedia.org/wiki/Thread_(network_protocol))，使用基于标准 IP（IPv6）的通信方式，具体取决于设备类型。

Home Assistant 在 Matter 生态系统中是一个所谓的“_控制器_”，这意味着它可以控制基于 Matter 的设备。其他 Matter 控制器的例子包括 Google Nest 产品、Apple HomePod 音箱、Samsung SmartThings Station，以及一些较新的 Amazon Echo 设备。

本页将介绍 Matter 是什么、它与 Thread 的关系，以及 Matter 设备如何同时与多个平台协同工作。要添加 Matter 设备，请参阅[将 Matter 设备添加到 Home Assistant](/home-assistant/integrations/matter/#adding-a-matter-device-to-home-assistant)。

## Thread 与 Matter 有什么关系？

{% term Thread %} 是一种低功耗无线网状网络技术。它与 Zigbee 非常相似，但关键区别在于它是_可通过 IP 寻址的_，这使其成为 Matter 合适的传输协议选项。

下图展示了 {% term Matter %}、{% term Thread %} 和边界路由器的整体格局。Thread 边界路由器将流量从 Thread 网络中的设备转发到该网络之外的设备。

![image](/home-assistant/images/integrations/matter/matter_thread_infographic.png)

图片来自 Thread Group 的 [Thread Smart Home Fact Sheet](https://www.threadgroup.org/support#Resources)。

有关 Thread 的更多信息，请参阅 [Thread](/home-assistant/connectivity/thread/)。

### Thread 设备不一定支持 Matter

市面上许多设备使用 {% term Thread %} 进行无线电通信，并使用 Matter 作为控制协议。但这并非必然。一些基于 Thread 的设备支持 Apple HomeKit 或其他厂商专属的通信协议。

当你在设备上看到 Thread 标志时，不要想当然地认为它支持 Matter。请务必寻找 _Matter_ 标志本身（无论是在基于 Wi-Fi/以太网的设备上还是 {% term Thread %} 设备上），或厂商提供的任何其他确认该设备支持 Matter 的说明。

## 调试配对过程中使用的 Bluetooth

大多数（如果不是全部的话）符合 Matter 标准的设备都内置了 Bluetooth 芯片，以便于 {% term commissioning %}（调试配对）。Bluetooth 不是用来控制的，而是用于在开箱后或恢复出厂设置后配对设备。Home Assistant 控制器使用 Home Assistant Companion 应用进行 {% term commissioning %}。在调试配对期间，你需要将手机靠近设备。然后控制器会通过 Bluetooth 将你的网络凭据发送到设备。完成后，设备将通过其原生接口进行通信：Wi-Fi 或 Thread。

{% note %}
虽然你的 Home Assistant 服务器可能内置了可供控制器用来 {% term commission %} 设备的 Bluetooth 适配器，但 Home Assistant 并不会使用该适配器。这主要是为了避免与内置的 Bluetooth 集成产生问题，也因为把你的移动设备靠近 Matter 设备比把设备搬到服务器旁边更容易。
{% endnote %}

## Multi fabric：加入多个控制器

Matter 的一大特性是所谓的 _Multi Fabric_ 功能：你可以将同一设备加入多个控制器。例如，同时将其添加到 Google Home、Apple Home 和 Home Assistant。该标准规定，每个设备应至少能够同时支持 5 个不同的 fabric。

对于 Home Assistant 提供原生集成（带本地 API）的设备，Matter 可能不是最佳选择。Matter 作为一种通用标准，可能不具备产品专属协议所提供的细节功能。一个很好的例子是 Philips Hue：通过 Matter 通信只能提供对灯具的基本控制，而官方的 [Hue 集成](/home-assistant/integrations/hue)则带来了所有 Hue 独有的功能，例如（动态）场景或娱乐模式。
