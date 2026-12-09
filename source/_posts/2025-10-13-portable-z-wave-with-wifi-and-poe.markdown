---
layout: post
title: "随处连接 ZWA-2：通过 Wi-Fi 或 PoE 使用 Z-Wave"
description: "隆重推出 Portable Z-Wave，这是一款实验性固件，让您可以通过内置 Wi-Fi 使用 Z-Wave，甚至还能添加 PoE。"
date: 2025-10-13 00:00:01
date_formatted: "October 13, 2025"
author: Keith Burzinski
comments: true
categories: Z-Wave
og_image: /images/blog/2025-10-z-wave-portable/art.png
---
<img src='/home-assistant/images/blog/2025-10-z-wave-portable/art.png' style='border: 0;box-shadow: none;' alt="Portable Z-Wave">

上个月，我们发布了 [Home Assistant Connect ZWA-2](/home-assistant/blog/2025/08/13/home-assistant-connect-zwa-2)，这是我们对最佳 Z-Wave 适配器的诠释。[从](https://www.theverge.com/tech/759542/home-assistant-connect-zwa-2-z-wave-long-range-antenna)[各方](https://www.xda-developers.com/home-assistant-connect-zwa-2-review/)[评测](https://youtu.be/vEsLghjVCo4?si=qSnGQ9aso8ZBGGiF)[来看](https://youtu.be/AyE0_6N21h4?si=TuuZ_O4yZLcP40oT)，我们似乎达到了目标 😎。今天，我们宣布推出一款全新的实验性固件，让你能用这款终极 Z-Wave 适配器做更多事情。

我是 [Keith](https://github.com/kbx81)，[Nabu Casa](https://www.nabucasa.com/) 的高级软硬件工程师，你可能也通过 ESPHome 项目的工作认识我。如果你还不了解，Nabu Casa 是 Open Home Foundation 的商业合作伙伴，也是帮助打造官方 Home Assistant 硬件的组织。

在发布期间，我们经常收到的一条反馈是，人们希望能更灵活地放置 Connect ZWA-2——通常是在远离 Home Assistant 系统的地方。这并非易事（详见下文），但我们成功构建了一个解决方案，让你可以把它放在任何有网络连接的地方。

这款实验性固件不仅能让你利用 Connect ZWA-2 内置的 Wi-Fi 芯片，还能配合其他硬件来实现呼声很高的 PoE。🎉 这款新固件之所以成为可能，是因为 Connect ZWA-2 所基于的第二代平台在设计上是开放的，允许你对所拥有的设备进行改造和扩展。每一件 Home Assistant 硬件都体现了 Nabu Casa 和基金会不断进化的理念，随设备发布的软件只是一个起点。每当我们想到一个很酷的新功能，我们都会携手把它加进来。

如果你想[立即开始将 Connect ZWA-2 用于 Portable Z-Wave](https://toolbox.openhomefoundation.org/home-assistant-connect-zwa-2/)，请访问[基金会所有基于网络的工具的全新主页](https://toolbox.openhomefoundation.org/)。请注意，这是**实验性**功能，我们建议你通读这篇博客，以了解它的工作原理和局限性。你也可以观看[即将举行的 ESPHome 直播](https://www.youtube.com/watch?v=vJw4zu7AasE)，届时我们将深入探讨这项新技术。 <!--more-->

## 快速上手

<p class="img">
    <img src="/home-assistant/images/blog/2025-10-z-wave-portable/poe-adapter.jpg" alt="Home Assistant Connect ZWA-2 connected to a Waveshare ESP32-S3-ETH">
    Home Assistant Connect ZWA-2 连接到 Waveshare ESP32-S3-ETH
</p>
<div class="alert">
注意：此固件为实验性固件。如果你追求最稳定的 Z-Wave 体验，请不要使用它。
</div>

要通过本地网络使用 Connect ZWA-2，你可以使用以下两种配置之一：

- **Wi-Fi** \- 新固件将安装到 Connect ZWA-2 上，并使用其内置的 Wi-Fi 芯片通过网络进行通信。  
- **PoE** \- 新固件将安装到一块[支持以太网供电（PoE）的外部开发板](https://www.amazon.com/dp/B0DKJ5VXC9)上；Connect ZWA-2 将使用其原厂固件，并通过 USB 插入这个新设备。

首先，在安装此新固件之前，请务必[备份你的 Z-Wave 网络](/home-assistant/integrations/zwave_js/#backing-up-your-z-wave-network)，并确保你的 Home Assistant 实例运行 2025.10.2 或更高版本。只有在完成这些步骤之后，才应使用 [Portable Z-Wave 工具箱网站](https://toolbox.openhomefoundation.org/home-assistant-connect-zwa-2/)。工具箱的向导将引导你完成安装设备并将其连接到网络的整个过程。安装完成后，它应该会加入你的网络，并被 Home Assistant 中的 ESPHome 和 Z-Wave 集成同时发现。

这款固件在我们的实验室和家庭环境中已被证明运行良好，但现实世界是另一回事；你的本地网络和 Z-Wave 网络的表现可能会有所不同。因此，我们正在寻求你的反馈。如果你尝试了它，请通过在下方留言告诉我们你的体验——无论好坏，无论简短还是冗长。我们非常想知道如何以及在哪些方面可以改进它\！

## Portable Z-Wave 实验

在发布任何硬件产品之前，我们都会尽量让尽可能多的测试人员拿到预生产批次——他们大多是来自社区的爱好者和动手达人，当然，他们往往做的第一件事就是拿出螺丝刀把它拆开（公平地说，它的设计就是易于打开——没有胶水，没有卡扣）。当他们看到 Connect ZWA-2 的内部时，立刻就发现了一颗 ESP32 芯片，既兴奋又困惑。它最初只是作为 USB 控制器而加入的，是的，对于这个特定任务来说，ESP32-S3 有点大材小用，但我们想给这个设备留出成长的空间。这就引出了我们今天与你分享的实验……

### 让设备组网

当你将 Z-Wave 适配器与依赖 Z-Wave JS 附加组件的 Home Assistant 一起使用时，它们通过 USB 使用一种专用的 Z-Wave 串口协议进行通信。是的，从技术上讲，可以通过网络运行这种 Z-Wave 串口协议（serial-over-IP），但我们的测试表明，它并不像我们期望的那样可靠或易用。Z-Wave 串口协议的某些部分对延迟（延时）敏感，特别是对 Z-Wave 数据包的确认。如果你的网络繁忙，对某个关键数据包处理缓慢，你的 Z-Wave 设备连接可能会超时并失败。这可能导致 Z-Wave 设备通信停滞，甚至完全中断。

要让 Z-Wave 通过网络工作，我们需要在实际设备上处理对延迟敏感的部分；其余一切都可以通过网络转发。这正是 [ESPHome](https://esphome.io/) 发挥作用的地方：它是面向具备网络功能的微控制器的开源软件，运行在 ESP32 设备上。我们在 Connect ZWA-2 中内置了一颗 ESP32，它拥有处理这项任务的算力（以及 Wi-Fi 天线）。

为了实现这一切，我们[为 ESPHome 添加了 Z-Wave 支持](https://next.esphome.io/components/zwave_proxy/)，使其能够与 Z-Wave 芯片通信。随后，我们添加了让 Home Assistant 和 Z-Wave JS 通过 ESPHome 与 Z-Wave 适配器通信的能力。由于这项工作是开源的，它不应仅限于我们的 Connect ZWA-2。理论上，它应该能与任何连接到 ESP32 的经过认证的 Z-Wave 适配器配合工作。不过，在支持其他适配器之前，我们希望先确保它在 Connect ZWA-2 上运行稳定。

<p class="img">
    <img src="/home-assistant/images/blog/2025-10-z-wave-portable/with-wifi.png" alt="Home Assistant Connect ZWA-2 using the built-in Wi-Fi chip">
    Home Assistant 通过 ZWA-2 集成的 Wi-Fi 芯片连接。
</p>

<p class="img">
    <img src="/home-assistant/images/blog/2025-10-z-wave-portable/with-poe.png" alt="Home Assistant Connect ZWA-2 using POE via an adapter">
    Home Assistant 通过 PoE 模块连接到 ZWA-2。
</p>

ESPHome 在内部处理串口消息确认，然后利用其 API（特别是其 [Protobuf 实现](https://developers.esphome.io/architecture/api/)）通过网络发送消息，比 serial-over-IP 更可靠。即使你的家庭网络因流量激增而不堪重负，ESPHome 也能为你保驾护航，保持你的 Z-Wave 网络稳定。这并不是说它对性能没有影响，但影响可能比你想象的要小——甚至可能小到你察觉不到\！

### 性能

Wi-Fi 非常方便，但价值百万美元的问题是：**它会对你的 Z-Wave 网络产生什么影响？**为了找到答案，我们运行了一些基准测试，看看 Portable Z-Wave 与 USB 连接相比表现如何。

与直接串口（USB）连接相比，当数据包通过本地网络路由时，在 Home Assistant/Z-Wave JS 与你的 Z-Wave 网络之间传输*确实*需要更长时间。在只有低到中等负载的网络上，额外的延迟非常小，通常察觉不到。话虽如此，如果你的网络压力很大或 Wi-Fi 信号较差，你应该预料到数据包传输需要更长时间，这可能导致可感知的延迟。它仍然可以控制你的灯光和其他设备，但可能会慢一点。以下是一些数字，展示了我们在测试环境中能够实现的典型延迟：

| 连接类型 | 最小 (ms) | 最大 (ms) | 平均 (ms) |
| :---- | :---- | :---- | :---- |
| USB | 4 | 9 | 5.36 |
| Ethernet | 15 | 32 | 25.14 |
| Wi-Fi | 15 | 92 | 29.16 |

你的结果可能会有所不同，尤其是在不太理想的条件和环境中。例如，如果你把 Connect ZWA-2 放在 Wi-Fi 连接非常差的位置，你可能会注意到设备状态与实际不符或其他异常行为。避免使用 VPN 或其他复杂的网络路由或配置，因为这会增加延迟。另外，不必担心 Wi-Fi 会干扰你的 Z-Wave 网络，因为它们工作在完全不同的射频频段上，互不影响。我认为只要有一点常识，你就能找到一个绝佳的位置，既能获得出色的 Wi-Fi 连接，[又能很好地优化你的 Z-Wave 网络](https://support.nabucasa.com/hc/en-us/articles/28670284336925-Finding-an-installation-location-for-the-Home-Assistant-Connect-ZWA-2)。

## 致谢

这个项目由 Nabu Casa 与 Open Home Foundation 的以下人员合作完成。如果没有 [Home Assistant Link 订阅者](/home-assistant/cloud/)（前身为 Home Assistant Cloud）以及关心 Z-Wave 并购买了 Home Assistant Connect ZWA-2 的用户的支持，这一切都不可能实现。谢谢你们\！

感谢 Z-Wave JS 的创始人 Dominic 迅速加入这个项目，为 Z-Wave JS 添加支持，并构建了浏览器安装工具。

感谢 Nick 和 Jesse 对 ESPHome 实现的支持。

感谢 Steven 制作全新的 Open Home Foundation 工具箱网站，使这个实验的安装变得简单。

## 常见问题

**问：Portable Z-Wave 实验仅限于 Home Assistant Connect ZWA-2 吗？**

答：理论上，它应该能与其他 Z-Wave 适配器配合工作，但到目前为止我们只在 ZWA-2 上进行了测试。相关代码是 [ESPHome 2025.10](https://next.esphome.io/components/zwave_proxy/)、Home Assistant 2025.10.2 和 Z-Wave JS v15.15.0 的一部分。我们选择 Home Assistant Connect ZWA-2 作为首款支持的设备，因为它已经内置了 ESP32-S3。如果你想用你喜欢的 Z-Wave 适配器尝试一下，你应该先[看看我们针对 ZWA-2 的 ESPHome 配置](https://github.com/esphome/zwa-2)（需要修改的应该只有[厂商 ID 和产品 ID](https://github.com/esphome/zwa-2/blob/main/home-assistant-zwa-2-poe/home-assistant-zwa-2-poe.yaml#L43-L46)，以匹配你的 Z-Wave 适配器）。

**问：Portable Z-Wave 实验仅限于 Home Assistant 吗？**

答：不是。它是为直接与 Z-Wave JS 配合工作而设计的。如果你使用 Z-Wave JS v15.15.0，无论是独立运行还是搭配其他智能家居平台，你都可以使用它\！将 Z-Wave JS 配置为连接到 `esphome://<IP OF THE ZWA-2>`。

**问：我可以使用以太网而不是以太网供电吗？**

答：可以。将以太网供电注入器与 [Waveshare ESP32-S3-ETH 开发板](https://www.amazon.com/dp/B0DKJ5VXC9)结合使用。
