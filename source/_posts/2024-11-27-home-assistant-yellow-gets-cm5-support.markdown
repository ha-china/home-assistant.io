---
layout: post
title: "Home Assistant Yellow 在 HAOS 14 中获得 CM5 支持"
description: "我们已在 Home Assistant Yellow 上测试了 CM5，运行正常！但 CM4 依然很棒！"
date: 2024-11-27 00:00:00
date_formatted: "November 27, 2024"
author: Andy Gill
comments: true
categories: 
- HAOS
- Hardware
og_image: /images/blog/2024-11-cm5/art.jpg
---
<img src='/home-assistant/images/blog/2024-11-cm5/art.jpg' alt="Home Assistant Yellow in all its glory">

我们在两年多前推出了 [Home Assistant Yellow](/home-assistant/yellow/)，其设计理念是能够随着用户的需求而成长并扩展其功能。需要更多存储空间？加装一块 NVMe 硬盘。需要通过 Thread 使用 Matter 而不是 Zigbee？更换固件即可。

感谢 Raspberry Pi 向我们提供了早期样品，我们已经为 **Home Assistant Yellow 增加了对 Compute Module 5（CM5）的兼容性**，该支持将包含在 Home Assistant OS 14 中（同时还带来一些[其他硬件支持](#other-additions-to-haos-14)）。这为现有和未来的用户提供了一个在需要时获得更强性能的绝佳选择，但我们必须说明，对于大多数 Home Assistant 用户的需求来说，CM4 仍然绰绰有余。

作为 Open Home Foundation 的一部分，我们为智能家居中的隐私、选择和可持续性而奋斗。Yellow 实现了这三点，而这次公告只会让可用的选择更多、长期可持续性更好。

<!--more-->

## 使用计算模块

在设计 Yellow 时，为了让用户能够扩展设备的功能，我们选择了 Raspberry Pi 的 Compute Module 平台。它允许用户增加内存、添加 eMMC、内置蓝牙，甚至获得更快的速度 😉——而无需更换 Yellow——你只需要换一个新模块。这对产品在整个生命周期内的可维修性也非常有利。

虽然它是为 Compute Module 4（CM4）设计的，但我们一直希望它能兼容未来的后继产品。在过去几个月里，我们一直在更新固件并测试早期硬件，事实证明它确实是兼容的。由于 CM5 上的一些变化，安装方法比在 CM4 上稍微复杂一些，详情见下文。

## CM5 能带来什么

我必须承认，把玩最新最强的硬件是很有趣的（同时也会为被替换下来的硬件找到新用途——旧的 Pi 产品是很好的 [Wyoming 卫星](https://github.com/rhasspy/wyoming-satellite)）。在大多数使用场景中，比如运行自动化或连接一个普通家庭规模的设备，大多数用户不会察觉 Green、CM4 或 CM5 之间有任何区别。

对于某些高级用户的需求，CM5 可能会带来巨大的提升。一些 Pi 5 用户发现 ESPHome 编译时间有近 [3 倍的提升](https://www.youtube.com/watch?v=kaVND-M9pkA&t=415s)；在大型部署中，每台设备节省一两分钟真的会积少成多。CM5 相比 CM4 的另一个优势领域是，如果你完全在本地使用 [Assist](/home-assistant/voice_control/)，运行本地语音转文字处理时会表现更出色。

## 在 CM5 上安装

对于 Home Assistant Yellow，我们有两种方式将 Home Assistant OS 安装到计算模块上。一种非常简单快捷（使用 USB 2.0），另一种则更复杂（使用 rpiboot）。遗憾的是，由于 CM5 的固件差异，它无法从 USB 2.0 设备启动（不过设备启动后 USB 2.0 端口是可以正常工作的）。

如果你已经有一台运行 Home Assistant OS 的 Yellow，升级到 CM5 可以直接替换，但在某些情况下可能会更复杂：

- **带 NVMe 存储的 CM4 Lite（无 eMMC）**——更新到最新的 HAOS（14.0 或更高版本），关机，将 CM4 Lite 换成 CM5 Lite，就可以直接使用了。

- **带 eMMC 的 CM4（无论你是否使用 NVMe）**——下载 Home Assistant 的备份，关闭系统，然后使用 [rpiboot](https://support.nabucasa.com/hc/en-us/articles/25485061432093-Reinstall-the-Home-Assistant-Operating-System-on-Raspberry-Pi-CM5)（较复杂的安装方法）在 CM5 上安装 Home Assistant OS。安装完成后恢复备份。

- **搭载 CM5 的全新 Yellow**：你需要使用 [rpiboot](https://support.nabucasa.com/hc/en-us/articles/25606333033501-Home-Assistant-Yellow-Kit-with-CM5)（较复杂的安装方法）安装 Home Assistant。

有关如何设置 Home Assistant Yellow 的完整详情，请[访问我们的文档](https://support.nabucasa.com/hc/en-us/categories/24734575925149-Home-Assistant-Yellow)。

## CM4 依然出色

如果你已经拥有、或正打算购买搭载 CM4 的 Home Assistant [Green](/home-assistant/green/) 或 [Yellow](/home-assistant/yellow/)，两者都完全够用。三分之一的 Home Assistant 用户仍在使用 Pi 4 级别的硬件。

<img src='/home-assistant/images/blog/2024-11-cm5/analytics.png' style='border: 0;box-shadow: none;' alt="In our analytics Pi 4 class hardware is the most used SBC">

事实上，根据我们的[自愿参与的分析数据](https://analytics.home-assistant.io/)，使用 Pi 3 硬件的人比使用 Pi 5 硬件的人还多（当然，Pi 5 自[今年 2 月](/home-assistant/blog/2024/02/26/home-assistant-os-12-support-for-raspberry-pi-5/)起才获得官方支持）。Home Assistant 持续推出能在所有硬件上提升速度的更新，最近就有[更快的备份](/home-assistant/blog/2024/02/26/home-assistant-os-12-support-for-raspberry-pi-5/#faster-backups)和[重启](/home-assistant/blog/2024/03/06/release-20243/#home-assistant-boots-twice-as-fast)。这让人们能够将硬件使用更长时间，而这正是我们的最终目标 🌎。

CM4 不仅对大多数用户来说足够强大，而且还有很长的生命周期。Raspberry Pi 甚至确认他们将**[在 2034 年之前](https://www.raspberrypi.com/products/compute-module-4/?variant=raspberry-pi-cm4001000#:~:text=Obsolescence%20Statement)💪完全支持 CM4**，并会继续生产。

## HAOS 14 的其他新增内容

说到新支持的硬件，我们发布的 Home Assistant OS 14 不仅将支持 CM5，还将支持 Hailo-8 AI 加速器。这是 [Raspberry Pi AI Kit](https://www.raspberrypi.com/documentation/accessories/ai-kit.html) 中所使用的 AI 加速器，也是上个月[发布](https://www.raspberrypi.com/news/raspberry-pi-ai-hat/)的更强大的 Raspberry Pi AI HAT+ 所使用的加速器，后者专为 Raspberry Pi 5 设计。使用 Pi 5 的用户现在可以将 AI 处理任务（如物体或人员检测）卸载到这个高效的附加组件上。

## 结语

让我们无比自豪的是，时至今日，Home Assistant Yellow 仍然是高级用户的最佳选择之一。我们很期待看到用户如何利用 CM5，也很高兴看到 CM4 在长期支持下继续成为一个出色的选择。
