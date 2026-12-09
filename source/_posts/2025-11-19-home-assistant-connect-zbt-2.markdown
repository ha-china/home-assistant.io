---
layout: post
title: "精益求精：Home Assistant Connect ZBT-2"
description: "我们发布最新硬件，帮助将 Zigbee、Thread 或 Matter 设备连接到 Home Assistant。"
date: 2025-11-19 00:00:01
date_formatted: "November 19, 2025"
author: Paulus Schoutsen
comments: true
categories:
- Announcements
- Zigbee
- Hardware
og_image: /images/blog/2025-11-home-assistant-connect-zbt-2/art.webp
---
<img src='/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/art.webp' style='border: 0;box-shadow: none;' alt="The best gets better - Home Assistant Connect ZBT-2">

有了 Home Assistant Connect ZBT-2，入门 Zigbee 或 Thread 变得前所未有的简单。这款 USB 适配器只需插入你的 Home Assistant 系统，即可开启一个充满智能设备可能性的世界。凭借精心调校的天线和下一代芯片，对于任何希望将 Zigbee、Thread 或 Matter 设备直接连接到 Home Assistant 的人来说，这都是一次巨大的飞跃。

对于所有 Zigbee 爱好者来说，这可能是你今年能做出的最佳升级。我们榨干了这项技术的每一分潜力，让它拥有尽可能最佳的覆盖范围、速度和稳定性。对于 Thread 爱好者（*没错，这个酷炫的昵称是我刚想出来的* 😎）也是如此，它能让 Matter 或 [ESPHome Thread](https://esphome.io/components/openthread/) 连接坚如磐石。你可以选择让 Connect ZBT-2 专用于运行 Zigbee 或 Thread 网络，它会为该协议提供最佳体验（如果这些名字对你来说听起来像新的流媒体服务，请查看下方的说明）。

如果你还是那种同时使用三个不同集线器的人，你还在等什么……等又一次大型服务器宕机搞垮你的智能家居吗？今天就抛弃那些云端集线器，夺回你的隐私。额外的好处是，你的设备可能会获得更多控制选项、更好的覆盖范围和更强的韧性。

即日起发售，售价 49 美元和 45 欧元起（这是建议零售价，实际价格因零售商而异）。由 Nabu Casa 和 Open Home Foundation 设计和制造，每一次购买都有助于资助 Home Assistant 的开发。如需快速了解规格、详情和购买渠道，请访问我们*精美的* [Home Assistant Connect ZBT-2 页面](/home-assistant/connect/zbt-2)。

<a href="/home-assistant/connect/zbt-2#buy" style="display:block;text-align:center;">
    <img src='/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/buy.webp' style='border: 0;box-shadow: none;' alt="Buy the Home Assistant Connect ZBT-2">
</a>
<!--more-->

<br>

{% details "What are Zigbee, Thread, and Matter?" %}

简而言之，它们都是开放标准，可以让智能设备直接与你选择的智能集线器（如 Home Assistant）通信。我们热爱开放标准，因为它们不依赖云端，这意味着你的设备在家中完全由你掌控，即使制造商厌倦了支付服务器费用，也不会有设备变成"砖头"的风险。此外，与 Home Assistant 一起使用时，你的智能家居数据永远无需离开你的家，这对隐私总是更有利的。

**Zigbee** 是一项无线标准，近二十年来一直是智能家居技术的基石，拥有来自 Philips Hue、IKEA、Aqara、Sonoff、[frient](/home-assistant/blog/2025/09/02/frient-joins-works-with-home-assistant/) 和 [ThirdReality](/home-assistant/blog/2022/10/13/third-reality-partner/) 等品牌的数千种设备。你家里很可能已经有一些这样的设备，它们配有各自的集线器，坦白说这些集线器只是在占用额外空间，因为一切都直接连接到 Home Assistant 会更好 😉。

**Matter** 是全新的重要标准——[其技术非常前沿](/home-assistant/connectivity/matter/#what-does-thread-have-to-do-with-matter)，而且发展迅速。它可以使用 Wi-Fi 与设备通信，但如果设备是电池供电的，它可能会改用 **Thread**。使用 Thread 的 Matter 设备正变得越来越好，其中许多已获得 [Works with Home Assistant](https://works-with.home-assistant.io/) 认证，包括来自 [Nuki](/home-assistant/blog/2025/07/03/nuki-joins-works-with-home-assistant/)、[Eve](/home-assistant/blog/2025/04/29/eve-joins-works-with-home-assistant/)、[MotionBlinds](/home-assistant/blog/2025/03/27/motionblinds-joins-wwha/) 和 [Aqara](/home-assistant/blog/2024/09/03/aqara-joins-works-with-home-assistant/) 的设备。

无论你将 Connect ZBT-2 设置为使用 Zigbee 还是 Thread，都不会出错，因为这两种标准都拥有几乎能满足所有智能家居需求的设备。两者都能为设备提供出色的电池续航，减轻 Wi-Fi 的负担，而且与直觉相反的是，[设备越多](/home-assistant/connectivity/zigbee/#using-router-devices-to-add-more-devices)，覆盖范围和稳定性反而可能越好。

{% enddetails %}

## 站在巨人的肩膀上

2022 年，我们发布了 [Home Assistant Connect ZBT-1](/home-assistant/connectzbt1/)（最初名为 [SkyConnect](/home-assistant/blog/2024/06/13/zbt1-annoucement/)），这是 Connect 产品线的首款产品，也是我们的首款 USB 适配器。Connect ZBT-1 的设计初衷是成为将 Zigbee 设备连接到 Home Assistant 的最简单、最稳定的方式。它还附带 Thread 连接支持，这在当时是非常新的技术。这么多年过去了，它仍在持续获得软件支持，并深受社区喜爱。

<div class="contain">
    <img src="/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/zbt-1-x-zbt-2.webp" alt="The Connect ZBT-1 next to the Connect ZBT-2" style="width:100%;max-width:700px;">
</div>

Connect ZBT-1 的销售帮助资助了 Home Assistant 的开发，我们也从中学到了许多，这些经验影响了它的下一代产品。然而，尽管我们非常喜爱小小的 Connect ZBT-1，今天我们要说再见了。我们**现已停止生产 Connect ZBT-1**，但软件支持将继续。如果你仍在使用 Connect ZBT-1，预计它在未来很长一段时间内都会继续正常工作。

如果你想用 Connect ZBT-2 升级你的 Zigbee 网络，别忘了你可以继续使用 Connect ZBT-1 来初步体验 Thread 的世界——[切换运行模式](https://support.nabucasa.com/hc/en-us/articles/26124710072861-Switching-from-Zigbee-to-Thread-support-on-Home-Assistant-Connect-ZBT-1)非常简单。

## 全面升级

与前代产品相比，这个版本升级了一切。首先，我们把产品编号从 ZBT-1 翻倍到了 ZBT-2……这已经好上 2 倍了！但肯定不止于此。

### 带天线的设计

首先，为了达到巅峰性能，我们摒弃了小巧的"棒状"外形。小型 USB 棒虽然方便，但 USB 接口和附近的电子元件会产生干扰，削弱信号。对于 Connect ZBT-1，我们建议使用 USB 延长线，让适配器远离噪声源。

<div class="contain">
    <img src="/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/antenna-upgrade.webp" alt="Diagram of the how the ZBT-1 antenna compares to the new antenna of the ZBT-2" style="width:100%;max-width:700px;">
    天线从别针大小 🧷 变成了汤匙大小 🥄
</div>

有了 Connect ZBT-2，我们从根本上解决了这个问题。它现在是一个独立的天线和底座，针对 Zigbee 和 Thread 进行了完美调校，因此更容易正确摆放。更大的天线不仅擅长向更远的设备广播信号，也擅长监听来自远处设备的微弱信号。我们甚至优化了充当"接地平面"的底座，从而提升天线的性能。它附带一根 1.5 米（4.9 英尺）的 USB 线，让你可以将其放置在合适的位置以避免任何干扰。

### 四倍的速度

Connect ZBT-2 内部搭载的是 Silicon Labs MG24，这是一款先进的 Zigbee/Thread 片上系统。与 Connect ZBT-1 中使用的 MG21 相比，它带来了更高的处理能力和对微弱信号更好的灵敏度。

<div class="contain">
    <img src="/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/4x-speed.webp" alt="Comparison of the speed (in terms of baud rate) between the ZBT-1 and ZBT-2" style="width:100%;max-width:700px;">
    波特率越高越好 😜
</div>

我们还借此机会将芯片的内部通信速度提升了四倍——将波特率从 115,200 bps 提高到 460,800 bps。在我们的测试中，我们看到了设备响应速度的持续提升。不要指望你的设备开启速度快四倍，但在同时开启多个设备时，你会感受到差别。

### 为 Home Assistant 而生

充分利用这些性能非常简单，因为我们始终致力于让 Home Assistant 硬件极易上手。只需使用随附的线缆将设备插入 Home Assistant 系统上的空闲 USB 接口，设置向导就会引导你完成一切。这一切之所以如此顺畅，是因为将 Zigbee 和 Thread 构建到 Home Assistant 中的同一批人也参与了 Connect ZBT-2 的开发。

你可以在几分钟内启动新的 Zigbee 或 Thread 网络，或者使用我们改进的迁移工具迁移现有网络。这是一次非常轻松的升级，大多数适配器只需点击几下即可完成迁移。最棒的是，每个升级到新适配器的 Home Assistant 用户都将受益于这些新的迁移工具。这只是硬件销售如何助力提升我们软件开发水平的又一个例子。

### 兼容性与灵活性

Home Assistant Connect ZBT-2 支持 Zigbee 3.0（是的，我们也在研究 Zigbee 4.0 支持），并紧跟 Thread 的快速发展。我们已测试它与 ZHA、zigpy-cli、[Zigbee2MQTT](https://www.zigbee2mqtt.io/guide/faq/#how-do-i-migrate-from-one-adapter-to-another)、matter.js 和 OpenThread Border Router 配合良好，让你可以灵活选择管理网络的方式。

如果是 Zigbee 认证设备或使用 Thread 的 Matter 认证设备，它应该开箱即用。Home Assistant 已经拥有世界上最广泛的兼容性列表之一，我们的社区在每次新版本发布时都在不断扩展它。对于支持该功能的品牌，设备还支持无线（OTA）固件更新。

*请注意：* Connect ZBT-2 一次只能使用一种协议，也就是说你必须选择 Zigbee 或 Thread 之一。我们过去曾对[同时运行两者](/home-assistant/connectzbt1#:~:text=What%20is%20the%20current%20state%20of%20multiprotocol%20support%3F)进行过大量测试，发现由于一系列原因，它就是无法良好运行。

### 第二代的强大实力

我们的第二代 Connect 产品线产品都以开放和高性能为核心，而实现这一承诺的一项新增功能就是我们加入了 ESP32 芯片。Connect ZBT-2 包含一颗 ESP32-S3 作为其 USB 控制器，这对这项工作来说有点大材小用，但却开启了无限可能。

ESP32 设备不仅为我们的团队所熟知，也为社区所熟知。这意味着任何人都可以更改该芯片上的固件，并可能解锁酷炫的新功能。例如，我们最近发布的 <a href="/home-assistant/connect/zwa-2">Connect ZWA-2</a> 就使用同一款芯片来支持[实验性固件](/home-assistant/blog/2025/10/13/portable-z-wave-with-wifi-and-poe/)，从而增加新功能。这并不是说我们会对 Connect ZBT-2 做完全相同的事情；而是想说我们第二代产品的潜力是无限的。它出厂自带的固件只是一个开始，我们正在酝酿一些关于下一步可以做什么的酷炫想法。

### 开放式设计

<div class="contain">
    <img src="/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/open-design.webp" alt="A look inside the ZBT-2 showing the illustrated PCB and components" style="width:100%;max-width:700px;">
    看看那些外露的引脚和焊盘 🤤
</div>

当我们说开放时，我们是认真的。从物理层面来说，Connect ZBT-2 很容易打开，因为没有卡扣或胶水，只有一些可爱的标准十字螺丝。电路板上有精美的丝印，解释了所有芯片、外露引脚和焊盘。

引导加载程序是解锁的，我们构建的所有固件都是开源的，可以修改。我们还[建立了一个新网站](https://toolbox.openhomefoundation.org/)，可以轻松刷入官方固件，并在未来尝试新固件。如果你想折腾这些，我们还将提供 PCB 和外壳文件。开放让我们的产品变得更好……这是字面意义上的，因为我们的社区帮助我们发现并修复错误。

### 为什么选择 USB？

在你到评论区询问以太网供电（PoE）之前……我们完全同意它很酷，但这次我们并没有选择这个方向。是的，PoE 已经变得更容易使用，如果实现得当，其性能可以相当不错（我们对 Connect ZWA-2 的测试显示[速度损失相当小](/home-assistant/blog/2025/10/13/portable-z-wave-with-wifi-and-poe/#performance)）。Connect ZBT-2 专注于易用性和纯粹的性能。话虽如此，基金会里有很多 PoE 爱好者，而且产品销售有助于资助开发，所以谁知道呢，也许我们会找到一种让所有人都满意的方法。

### 别把它藏起来

<div class="contain">
    <img src="/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/dont-hide-it.webp" alt="The Home Assistant Connect ZBT-2 device placed next to a stack of books on a black side table, next to a large green houseplant." style="width:100%;max-width:700px;">
</div>

大多数其他 USB 适配器都被设计成藏起来的样子，垂挂在服务器机柜后面。一方面，天线朝向非常重要，但另一方面，酷炫的科技应该展示出来！我们将 Connect ZBT-2 设计为可以自豪地展示的样子，顶部甚至会像蜡烛一样亮起——正好赶上节日 🕯️。

## 一切相加

<div class="contain">
    <img src="/home-assistant/images/blog/2025-11-home-assistant-connect-zbt-2/visual-map-before-after.webp" alt="A comparison between the ZBT-1 and ZBT-2 on the Zigbee network visual map" style="width:100%;max-width:700px;">
    这不是科学，只是一个网络升级前后的有趣对比，直连数量增加了约 60% 🤩
</div>

[Nabu Casa](https://www.nabucasa.com/) 是制造所有官方 Home Assistant 硬件的商业合作伙伴，它将这款设备的制造做到了极致。当你把对 Connect ZBT-2 所做的每一项小改进加在一起时，就会带来可观的性能提升，同时保持了前代产品坚如磐石的稳定性口碑。更重要的是，每一次购买都有助于支持 Open Home Foundation 并资助 Home Assistant 的开发。升级你的智能家居从未如此美好！

## 你还在等什么？

用一款以开源为核心、性能最大化、而且颜值在线的适配器，充分发挥你智能家居的潜力。[Home Assistant Connect ZBT-2](/home-assistant/connect/zbt-2) 即日起开售，一如既往，感谢你对 Home Assistant 的支持！
