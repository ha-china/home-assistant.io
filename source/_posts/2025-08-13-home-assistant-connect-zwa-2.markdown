---
layout: post
title: "Z-Wave 重生：Home Assistant Connect ZWA-2"
description: "隆重推出将 Z-Wave 设备连接到 Home Assistant 的终极方式"
date: 2025-08-13 00:00:01
date_formatted: "August 13, 2025"
author: Paulus Schoutsen
comments: true
categories:
- Announcements
- Z-Wave
- Hardware
og_image: /images/blog/2025-08-home-assistant-connect-zwa-2/art.webp
---
<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/art.webp' style='border: 0;box-shadow: none;' alt="Z-Wave reborn - Home Assistant Connect ZWA-2">

隆重推出 [Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2/)，这是将 Z-Wave 设备连接到 Home Assistant 的终极方式。凭借其优化的天线以及与 Home Assistant 的无缝集成，对于如今使用 Z-Wave 的任何人来说，这都将是一次重大升级。

如果你还没有使用 Z-Wave，现在是重新审视它的时候了，因为 Connect ZWA-2 是一个与众不同的产品。它或许正是你触及家中那些难以覆盖的角落……甚至更远地方所需要的。Connect ZWA-2 支持 Z-Wave Long Range，这一对标准的现代化演绎带来了卓越的覆盖范围，以及响应更快、更省电的设备。每个家庭都不同，但我们的测试人员已经在他们曾经认为不可能的地方成功建立了连接。

加入智能家居覆盖范围的革命，仅需 **69 美元或 59 欧元**（这是建议零售价，实际价格因零售商而异）。欲了解快速详情、规格参数和购买渠道，请访问我们的 [Home Assistant Connect ZWA-2 页面](/home-assistant/connect/zwa-2/)。它现已开售。请继续阅读，了解这次终极 Z-Wave 升级背后的故事。

<a href="/home-assistant/connect/zwa-2" style="display:block;text-align:center;"><img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/buy.webp' style='border: 0;box-shadow: none;' alt="Buy the Home Assistant Connect ZWA-2"></a>
<!--more-->

## 我们热爱开放标准

开放标准让你可以将设备直接连接到 Home Assistant，实现本地、私密的控制，并且即使制造商消失，这些设备也能继续工作多年。为了让连接这些标准的过程尽可能无缝，我们喜欢打造自己的硬件。

2022 年底，我们推出了 [Home Assistant Connect ZBT-1](/home-assistant/connectzbt1/)（前身为 SkyConnect），这是一款支持 Zigbee 和 Thread 的 USB 适配器。它让这两种协议的入门变得容易得多，其销售收入也帮助资助了 Home Assistant 的开发。我们知道下一个要攻克的标准是 Z-Wave，在又推出了几款硬件（[Home Assistant Green](/home-assistant/green) 和 [Voice Preview Edition](/home-assistant/voice-pe/)）之后，我们终于有时间把它做对了。

### 为什么选择 Z-Wave？

如果你刚接触 Z-Wave，它相对于其他开放标准的关键优势在于使用 sub-GHz 无线电波，这种电波更擅长穿透厚墙并覆盖大面积住宅。虽然 Wi-Fi、蓝牙、Zigbee 和 Thread 都在同样拥挤的空域（2.4 GHz）中竞争，但 Z-Wave 在自己安静得多的频段（865-926 MHz）中运行。Z-Wave 的覆盖范围已经很出色，而其新的 [Z-Wave Long Range 变体](https://z-wavealliance.org/what-is-z-wave-long-range-how-does-it-differ-from-z-wave/)更是在此基础上更进一步……_不过这个稍后再说_。

由于该标准已有二十多年的历史，它有充足的时间来打磨各种细节，同时还有超过 4,500 款经过认证的设备可供选择。我们的自愿统计数据表明，如今有超过 130,000 个 Home Assistant 家庭正在使用 Z-Wave。多家 [Works with Home Assistant](https://works-with.home-assistant.io/) 合作伙伴正在打造出色的 Z-Wave 产品，包括 [Zooz](/home-assistant/integrations/zooz/)、[Shelly](/home-assistant/integrations/shelly_zwave/)、[Ultraloq](/home-assistant/integrations/ultraloq/)、[Leviton](/home-assistant/integrations/leviton_z_wave/) 和 [Homeseer](/home-assistant/integrations/homeseer/)。你还可以去任何本地市场，购买任何能用的 Z-Wave 智能设备，无论多旧，它仍然可以连接到 Home Assistant！

## Connect ZWA-2 深度解析

自 Connect ZBT-1 发布以来，我们在硬件方面学到了很多，我们也知道自己可以为 Home Assistant 上的 Z-Wave 注入新的活力。打造这款设备是我们升级 Connect 平台并确立**第二代**产品的开端，其核心是打造性能最强、最开放的设计。这就是为什么这款 Connect ZWA-2 直接跳到了_二_代！

### 要么做大，要么回家

为了实现最强性能，我们深知必须抛弃"棒状"外形。这种外形从来都不理想，因为 USB 端口会产生大量干扰。我们甚至在 Connect ZBT-1 中附赠了一根 USB 延长线，并敦促用户使用它，以便让设备远离嘈杂的组件。这次我们没有做棒状设备，而是打造了一个_适配器_，它包含一根优化的独立天线和一个底座，通过 USB 线连接到你的 Home Assistant 系统。

<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/precisely-engineered.webp' style='border: 0;box-shadow: none;' alt="Comparison of the Home Assistant Connect ZWA-2 antenna to other Z-Wave antennas, showing the size difference">

我们不是在弥补什么；大天线确实能带来大不同。首先，你需要一根尺寸与波长匹配的天线。由于 Z-Wave 工作在 sub-GHz 频段，这意味着天线必须比普通 Wi-Fi 天线更长（大约 33 厘米或一英尺是最佳长度）。

你不仅需要优化天线，还需要优化设备的底座（也称为_接地平面_）。我们的硬件专家深入研究了其中涉及的所有物理学原理，结果不言自明。简单来说，通过选择合适的天线与底座比例，两者协同工作，最大限度地提升信号的覆盖范围和可靠性。

虽然一些 Z-Wave 适配器可能声称凭借其邮票大小的天线就能达到最大发射功率，但这有时会伴随大量干扰。我们已经通过工程设计解决了这个问题。Connect ZWA-2 可以响亮而清晰地"说话"🗣️，更重要的是，它还是一个出色的"倾听者"👂。

### 摆放位置至关重要

拥有一根经过优化的大天线固然很好，但摆放位置几乎同样重要。它坚固的底座和长度可观的 USB 线让它可以被放置在合适的位置。再也不用让一个晃来晃去的加密狗藏在服务器机柜后面了。我们甚至内置了一个加速度计，以确保人们将天线竖直摆放，这能保证设备处于天线的最佳覆盖区域。如果你把它侧放，它顶部的状态灯会轻微闪烁提醒你。

### 支持所有 Z-Wave

Connect ZWA-2 内部采用最新的 Z-Wave 800 芯片，支持所有 Z-Wave 设备。我们还通过了 Z-Wave 认证，让你更加安心。这一点，加上 Home Assistant 业界领先的 Z-Wave 软件，意味着 Z-Wave 从未如此出色。在你的经过认证的智能设备上，你可能会看到 Security 2 (S2)、SmartStart、Z-Wave Plus 或 Z-Wave Plus V2——别担心，我们全都支持。我们支持的一项让人非常兴奋的新功能是 Z-Wave Long Range👇。

### 走得更远

<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/supports-all-devices.webp' style='border: 0;box-shadow: none;' alt="Isometric view of the Home Assistant Connect ZWA-2 revealing the internal PCB featuring the Z-Wave 800 chipset">

将 Z-Wave 的天然优势与优化的天线相结合，已经为我们带来了令人印象深刻的覆盖范围，但我们更进一步。我们为 Connect ZWA-2 增加了 Z-Wave Long Range，这可能是 Z-Wave 迄今为止最重大的更新之一。

<div class="alert">
    <p><strong>Z-Wave Long Range</strong><br> Long Range 不使用网状网络（mesh），即设备之间相互中继消息以到达集线器。相反，每个设备直接与你的集线器通信，这带来了一些好处。它运行在与普通 Z-Wave 相同的频率上，但功率更高，并采用了新技术，使其覆盖更远、支持更多设备、响应更快、更省电。目前，它仅在欧洲和北美可用，兼容设备的种类也在不断增长。这只是冰山一角；欲了解这项出色技术的更多信息，请阅读 Z-Wave Alliance 的朋友们带来的 <a href="https://z-wavealliance.org/what-is-z-wave-long-range-how-does-it-differ-from-z-wave/" target="_blank">完整解析</a>。</p>
</div>

Z-Wave Long Range 与众不同，因此需要独立的网络。Connect ZWA-2 可以**同时**运行 Z-Wave 和 Z-Wave Long Range。当你向 Home Assistant 添加支持 Long Range 的设备时，设置向导会让你选择使用哪个网络。这样，你就能两全其美：为旧设备提供强大的网状网络，为支持新技术的最新设备提供 Long Range 的超远覆盖。

### 到底能有多远？

<p class="img">
<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/zwa-2-prototype-testing.webp' style='border: 0;box-shadow: none;' alt="Dominic with our stick prototype alongside DrZWave with the controller reference design. Uwe is on the other bridge, 0.7 miles away">
看到背景中的那座桥了吗？我们的原型机连接到了远在那边的设备。
</p>

人们使用 ZWA-2 已经取得了令人惊叹的成绩：

- 你可能已经在我们[之前的一篇博客](/home-assistant/blog/2024/05/08/zwave-is-not-dead/#range-testing-our-z-wave-stick-prototype)中见过我们的覆盖范围测试。此后，我们优化了设计，实现了 1.5 公里（0.9 英里）的视距覆盖 🤯。这还是在不太理想的条件下（下雨天、在车内）完成的，我们认为还可以更远。

- 认证工程师表示这是"她见过的最佳覆盖范围"。

- 另一项测试中，它通过 Z-Wave Long Range 穿越了好几层混凝土楼板进行通信。

- 拥有户外灯具和室内砖墙的测试人员表示，这是他们第一次与设备建立可靠的连接。

- 有趣的 Long Range 用例包括在_收到邮件_时通知你的智能邮箱，以及安装在花园大门上的门磁传感器。

每个家庭和每套环境都不同，所以我们无法确切地说你的设备能覆盖多远。我们能说的是，我们测试过的其他产品都无法与 Connect ZWA-2 的表现相提并论。

### 为 Home Assistant 而生

<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/plug-and-play.webp' style='border: 0;box-shadow: none;' alt="Home Assistant Connect ZWA-2 connected to a Home Assistant Green">

每当我们打造新硬件时，都会同步加强软件开发。你可能已经注意到 Home Assistant 的 Z-Wave 功能得到了大量改进。所有 Z-Wave 用户都能从中受益，而购买 Connect ZWA-2 的用户也在帮助资助这项开发。

Connect ZWA-2 是为 Home Assistant 而打造的，因此上手非常简单。我们将 Connect ZWA-2 打造为支持所有地区，无论你从哪里购买。当你插入 Connect ZWA-2 时，它会使用你在 Home Assistant 系统中配置的位置自动检测并设置你的地区。

我们构建了便捷的向导，帮助你设置第一个 Z-Wave 网络并指导你添加新设备。向导还能帮助你在几次点击之内从大多数 Z-Wave 适配器快速迁移到 Connect ZWA-2。我们还可以直接在 Home Assistant 中更新 Connect ZWA-2 的固件，并一键对 Z-Wave 设备进行无线（OTA）固件更新。

### 内置 ESP

<p class="img">
<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/zwa-2-pcb.webp' style='border: 0;box-shadow: none;' alt="Front and back of the PCB outside the shell of the Home Assistant Connect ZWA-2">
帮你省去拆开它的功夫；这是 PCB 的正面和背面。
</p>

一如既往，我们将 Connect ZWA-2 设计得易于打开。只需取下橡胶脚垫并拧下四颗十字螺丝，没有任何胶水或卡扣阻碍。如果你真的打开它，会看到一个熟悉的身影：ESP32-S3。我们将其用作 USB 控制器，它并不运行 ESPHome。是的，它确实有一个"Wi-Fi 天线"，但我们没有使用它。我们提供了大量易于访问的引脚/焊盘、开源固件文件、解锁的引导加载程序以及完善的文档，欢迎随意折腾。我们还会提供所有文件，让你可以 3D 打印外壳。

### 融入家居

<img src='/home-assistant/images/blog/2025-08-home-assistant-connect-zwa-2/in-the-home.webp' alt="Home Assistant Connect ZWA-2 sitting on a shelf next to a plant and some books">

要让一个 33 厘米（1 英尺）长的物件在家中显得如此低调，绝非易事。我们以蜡烛为原型设计了它的外观，甚至将天线顶部用作状态指示灯。其高品质注塑外壳手感上乘，并沿用了我们造型时尚的 Voice Preview Edition 的许多设计元素。

## 加入智能家居覆盖范围的革命

去年，我们在一篇博客中宣称"[Z-Wave 并未消亡](/home-assistant/blog/2024/05/08/zwave-is-not-dead/)"，而这款硬件正是这一信念的证明。即使新技术每周都在涌现，经过时间考验的技术仍有创新空间。我们将永远支持尊重你的隐私、让你无需云端即可控制设备、并让你家中已有的设备继续运行多年的技术。

在一篇关于 Z-Wave 适配器的 1600 字长文之后，我们显然为自己打造的产品感到非常自豪，并期待看到人们用这件倾注心血的作品创造出什么惊人的东西。所以，无论你是 Z-Wave 老手，还是只是对酷炫新技术感兴趣，今天就来看看 [Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2/) 吧。
