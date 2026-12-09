---
layout: post
title: "Home Assistant 中的能源管理"
description: "监控您的能源使用情况，转向可持续能源并节省开支。"
date: 2021-08-04 00:01:00
date_formatted: "August 4, 2021"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories:
- Announcements
og_image: /images/blog/2021-08-energy/social.png
---
_TL; DR：我们正在添加能源管理功能，[它非常棒](https://demo.home-assistant.io/#/energy)。我们创建了两款用于读取电表的产品：适用于 P1 端口的 [SlimmeLezer](https://www.slimmelezer.nl) 和适用于活动指示灯的 [Home Assistant Glow](https://github.com/klaasnicolaas/home-assistant-glow)。大多数[现有的能源集成](/home-assistant/integrations/#energy)都已升级以兼容此功能。_

<img src='/home-assistant/images/blog/2021-08-energy/social.png' style='border: 0;box-shadow: none;'>

世界正处于气候危机之中。全球变暖已成为现实，天气也变得越来越难以预测。我们的生活方式需要改变，在各个层面上都需要改变。我担心的是，世界会在不可逆转的损害已经造成之后，才迟迟着手解决气候危机。

因此，我们希望借助 Home Assistant 尽自己的一份力量来应对气候危机，并帮助你也这样做。应对气候危机的一部分，就是确保我们的住宅具有能源效率，并使用低碳能源。

从今天开始，Home Assistant 将正式支持家庭能源管理。我们的能源管理功能将帮助用户监控能源使用情况、向可持续能源过渡并节省开支。

<p class='img'>
<img src='/home-assistant/images/blog/2021-08-energy/architecture.png' alt='Diagram how both home automation and energy management use the same data.'>
家庭自动化和能源管理都建立在了解设备运行状况的基础之上
</p>

## 能源管理与 Home Assistant 的背景

Bill Gates 最近接受了 Marques Brownlee（MKBHD）的采访，谈到了为什么需要智能住宅来打造智慧城市，以及这一切如何始于家庭中的能源管理。这段采访只有 3 分钟，值得一看：

<div class="videoWrapper">
  <iframe width="853" height="480" src="https://www.youtube-nocookie.com/embed/ccnlAVDXd7k?start=978" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
</div>

在能源管理方面，Home Assistant 不会拥有所有答案，至少不会马上拥有。但我们有两个关键优势，使我们成为你进行能源管理的完美平台选择：

第一，我们完全开放。这意味着任何人都可以使用 Home Assistant 的[源代码](https://github.com/home-assistant/core)或[其收集的数据](https://data.home-assistant.io/)，并以此构建任何东西。我们已经看到这种情况正在发生：[欧洲公民能源合作社联合会](https://www.rescoop.eu/)正在使用 Home Assistant 构建[为社区量身定制的能源管理软件](https://www.rescoopvpp.eu/blog/presenting-the-cofy-box)。我们是一个丰富生态系统的一部分，其中有许多不同的方式，全都与 Home Assistant 相连。

第二，我们拥有一个充满热情的全球社区，社区成员希望把自己的家打造成最好的样子。这个社区围绕构建和分享自己的软硬件而运转，以实现他们的目标。通过实验和迭代，我们将能够随着时间推移不断改进能源管理，使其符合我们的需求——没有需要讨好的投资者。

说到你的家，Home Assistant 是管理它、弄清楚什么有效什么无效的最佳平台。

<!--more-->

## 能源仪表盘

今天发布的 [Home Assistant Core 2021.8](/home-assistant/blog/2021/08/04/release-20218/) 包含了一个新的能源仪表盘（[演示](https://demo.home-assistant.io/#/energy)）。其目标是让用户能够非常轻松地了解自己的能源使用情况。该仪表盘的设计让你可以一目了然地查看今天的用电情况，还可以按小时细分，查看什么时间发生了什么。它还包含一些指标，帮助你了解自己对电网的依赖程度，以及添加储能设备是否能改善你的情况。

<p class='img'>
<img src='/home-assistant/images/blog/2021-08-energy/sidebar-widgets.png'>
（上图）从不同角度查看你的用电情况，有助于你更好地了解自己的能源使用<br>
（下图）能源使用图表按小时显示你从电网使用了多少能源、你生产了多少能源，以及其中多少能源回馈到了电网。
<img src='/home-assistant/images/blog/2021-08-energy/energy-usage.png'>
</p>


用户将能够一目了然地看到家中使用了哪些能源。这些信息包括从电网获取的电力的碳强度，这要感谢 [electricityMap](https://www.electricitymap.org/)。

如果用户拥有太阳能电池板，他们可以设置 [Forecast.Solar](https://www.forecast.solar) 集成，从而一目了然地看到今天的发电量情况。这使用户能够安排何时为电动汽车充电或额外加热水。

<img src='/home-assistant/images/blog/2021-08-energy/solar-production.png' style='border: 0;box-shadow: none;'><br>

能源管理很复杂，因此我们确保能源设置尽可能简单易用。我们还提供了[文档](/home-assistant/docs/energy/)，进一步解释各种不同的概念。

用户只需配置自己的用电和发电情况，剩下的就交给 Home Assistant。Home Assistant 可以从任何受支持的硬件（如智能电表、逆变器、CT 钳形表、脉冲监测器和智能插座）获取能源数据。

<p class='img'>
<img src='/home-assistant/images/blog/2021-08-energy/config-dialogs.png'>
配置分为不同的部分。
</p>

## 硬件

Home Assistant 不依赖任何厂商，也不存在厂商锁定。你可以使用任何你想要的硬件。我们已经升级了许多[现有的能源监控集成](/home-assistant/integrations/#energy)，使其可以与能源管理开箱即用。

除了支持现有集成之外，我们还创建了两个开源硬件项目，帮助你将能源数据接入 Home Assistant。

### Slimme Lezer

荷兰、比利时和卢森堡的大多数电表上都有一个 P1 端口。该端口提供实时的用电统计数据。

我们与 [Marcel Zuidwijk](https://www.zuidwijk.com) 合作设计并开发了 [SlimmeLezer](https://www.slimmelezer.nl)。这款基于 [ESPHome](https://esphome.io) 的产品可以让所有 P1 数据即时在 Home Assistant 中可用。使用 DSMR v5 协议的 P1 端口还可以直接为该设备供电，因此你不需要外部电源。SlimmeLezer 的固件完全开源。

[购买 SlimmeLezer](https://www.slimmelezer.nl)

[GitHub 上的 SlimmeLezer](https://www.github.com/zuidwijk/dsmr/)

![SlimmeLezer 连接到智能电表的照片](/home-assistant/images/docs/energy/slimmelezer.jpg)

### Home Assistant Glow

大多数电表在消耗固定数量的电能时会闪烁一盏小灯。Home Assistant Glow 会监测这盏灯，并将其作为用电传感器接入 Home Assistant。

Home Assistant Glow 由 [ESPHome](https://esphome.io) 驱动。固件和外壳都完全开源，按照随附的指南自己动手制作也相对简单。

Home Assistant Glow 由 [Klaas Schoute](https://github.com/klaasnicolaas) 设计和开发，是他在 [Nabu Casa](https://www.nabucasa.com) 实习期间的工作成果之一。

[GitHub 上的 Home Assistant Glow](https://github.com/klaasnicolaas/home-assistant-glow)

![Home Assistant Glow 连接到电表的照片](/home-assistant/images/docs/energy/home-assistant-glow.jpg)

### 这仅仅是个开始

今天，我们随 Home Assistant 2021.8 发布了能源管理的第一个版本。我们有许多想法，将在接下来的几个版本中陆续添加。

如果你有兴趣提供帮助，欢迎随时到[我们的 Discord 服务器](/home-assistant/join-chat)上的新频道 #devs_energy 看看。

### 为高级用户带来的新可能

每个家庭都不同，每个用户的需求也各不相同。Home Assistant 的能源管理功能是使用现有的 Home Assistant 构建模块创建的：Lovelace 和数据存储。这意味着我们的高级用户可以选择构建自己的仪表盘，并使用能源仪表盘中[他们喜欢的组件](/home-assistant/dashboards/energy/)。

除此之外，高级用户还可以使用 Home Assistant 新增的[长期统计数据](/home-assistant/dashboards/statistics-graph/)。这些数据让你可以轻松地长期监控大多数传感器数据，而不仅仅是能源数据。

### 感谢社区

我们的家庭能源管理功能已经开发了六个多月，世界各地许多人和公司都为它的成功做出了贡献。

我们升级了 Home Assistant 存储数据和渲染图表的方式，并改进了许多其他部分。我们还扩展了 ESPHome 中的传感器模型，并添加了新功能，使创建能够与能源管理开箱即用的设备成为可能。这是许多人付出大量努力的成果，我为我们所取得的成就感到非常自豪。

这证明了开源是有效的：当你把一群对某件事充满热情的人聚集在一起时，就能创造出伟大的东西。

我要特别感谢 [Klaas Schoute](https://github.com/klaasnicolaas)，他在 [Nabu Casa](https://www.nabucasa.com) 实习期间启动了最初的研究。他调研了现有的解决方案，创建了自己的解决方案（[Home Assistant Glow](https://github.com/klaasnicolaas/home-assistant-glow)），对 20 位 Home Assistant 用户进行了深入访谈，创建了仪表盘的最初迭代版本，并将新的数据源集成到 Home Assistant 中（[forecast.solar](/home-assistant/integrations/forecast_solar/)）。谢谢你，Klaas！

![Klaas 的草图之一](/home-assistant/images/blog/2021-08-energy/klaas-prototype.png)

### 支持我们的工作

如果你喜欢我们正在做的事情，并希望为我们的工作提供资金支持，请订阅 [Home Assistant Link](https://www.nabucasa.com)（前身为 Home Assistant Cloud）。
