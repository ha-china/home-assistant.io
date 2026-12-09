---
layout: post
title: "Home Assistant 中的 Matter 工作坊公告"
description: "6月15日，我们将展示 Matter 的运作方式，并指导你完成设置。"
date: 2022-05-29 00:00:00
date_formatted: "May 29, 2022"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories:
- Announcements
og_image: /images/blog/2022-05-matter-in-home-assistant-workshop-announcement/social.png
---
<!--<img src='/images/blog/2022-05-matter-in-home-assistant-workshop-announcement/header.png' alt="Decorative header." class='no-shadow'>-->

<lite-youtube videoid="9fOHBl5w0_k" videotitle="Matter in Home Assistant workshop"></lite-youtube>

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/home-assistant/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时的 HACS。
{% endnote %}

## [工作坊说明可在此处找到。](/home-assistant/matter-june-22)

## [Home Assistant SkyConnect 意向登记表](/home-assistant/skyconnect-interest)

Matter 是一个新的[智能家居标准](https://csa-iot.org/all-solutions/matter/)，计划于今年秋季发布。在整个行业中，Hue、IKEA、Google 和 Apple 等公司正携手合作，试图一劳永逸地解决连接性、设置便捷性和互操作性问题。开发工作在[连接标准联盟](https://csa-iot.org/)（CSA）内进行，我们（[Nabu Casa](https://www.nabucasa.com））也是其参与成员之一。

<center><img src='/home-assistant/images/supported_brands/matter.png' alt='Matter logo' class='no-shadow'></center><br>

我们一直在努力为 Home Assistant 开发 Matter 支持。[Home Assistant Yellow](/home-assistant/yellow/) 集线器将配备一个支持 Thread 的无线电模块，这是与低功耗 Matter 设备通信所必需的。对于在没有此类无线电模块的设备上运行 Home Assistant 的情况（例如 Raspberry Pi），我们也准备了一些妙招。我们想展示我们正在做的事情，并让您可以进行测试。

**我们将于太平洋时间 6 月 15 日 12:00 / 欧洲中部时间 21:00 举办免费的 Home Assistant Matter 工作坊。**

工作坊将在 YouTube 上举行。[前往该页面设置提醒，以便在我们开始时收到通知。](https://www.youtube.com/watch?v=9fOHBl5w0_k)

工作坊将包含两个部分。在第一部分中，我们将介绍 Matter 是什么，以及它将如何在 Home Assistant 中工作。在第二部分中，我们将引导您如何为您的 Home Assistant 安装添加实验性的 Matter 支持，并集成您的第一个基于 Wi-Fi 的 Matter 设备。

工作坊是免费的，但如果您想跟着完成第二部分，需要准备以下几样东西：

- Home Assistant OS 8.0 或更新版本，仅限 64 位版本（x86-64 或 aarch64）。Matter 依赖于一个附加组件和蓝牙。
- 已安装 [Home Assistant Community Store](https://hacs.xyz/)
- Espressif ESP32-C3-DevKitM-1（[Mouser](https://www.mouser.com/ProductDetail/356-ESP32-C3DEVKITM1) 售价 9 美元，[Conrad](https://www.conrad.com/p/espressif-pcb-design-board-esp32-c3-devkitm-1-2490158) 售价 17 欧元）或 M5Stamp C3（[M5Stack](https://twitter.com/home_assistant/status/1531712479016890369) 售价 6 美元）
- 蓝牙。如果您使用 Raspberry Pi 运行 Home Assistant，那就没问题了。如果您使用的是 Home Assistant Blue 或其他没有蓝牙的设备，请购买一个 Home Assistant OS 支持的蓝牙 USB 适配器（[例如这一款](https://www.amazon.com/dp/B09DMP6T22)）。

即使您无法跟着操作，这仍将是一场内容丰富的活动！

_使用其他 Home Assistant 安装方式和其他开发套件也可以让实验性的 Matter 支持正常工作，但我们在工作坊中不会涉及这些内容。_
