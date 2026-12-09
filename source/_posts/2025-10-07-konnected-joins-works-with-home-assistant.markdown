---
layout: post
title: "Konnected 加入 Works with Home Assistant 计划"
description: "Konnected 将智能车库门开启器和报警面板带入该计划。"
date: 2025-10-07 00:00:01
date_formatted: "October 7, 2025"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2025-10-konnected/art.webp
---
<img src='/home-assistant/images/blog/2025-10-konnected/art.webp' style='border: 0;box-shadow: none;' alt="Konnected joins Works with Home Assistant">

[Works with Home Assistant](https://works-with.home-assistant.io/) 迎来了又一位新合作伙伴，该伙伴为该项目带来了首批车库门开启器和警报面板产品，所有这些产品内部都使用了 [ESPHome](https://esphome.io/)。[Konnected](https://konnected.io/) 以其设备而闻名，这些设备让您可以为已有的设备进行智能化改造，使您能够在 Home Assistant 中使用它们，并延长它们的使用寿命。<!--more-->

## 获取 Konnected

Konnected 在 Home Assistant 社区中早已声名远扬，因为他们多年来一直是社区的活跃成员。作为社区成员，他们深知将家中已安装的设备（无论是否智能）连接起来有多么困难。这就是为什么 Konnected 的第一款产品是他们的即插即用替换型警报面板板卡，它可以让您将使用了几十年的有线警报系统接入 Home Assistant。

社区面临的另一个挑战是车库门开启器（GDO），尤其是基于云端的产品。在 Home Assistant 的早期，社区摸索出了这些服务商的 API 并以此进行控制。一些制造商注意到了这一点，并[设置了障碍](/home-assistant/blog/2023/11/06/removal-of-myq-integration/)，阻止人们控制自己拥有的设备，还声称这是"未经授权的使用" 🙄。

社区自然感到愤怒，并做了折腾爱好者们在云端挡路时通常会做的事——他们开始折腾硬件。一个旨在夺回这些设备控制权的社区应运而生，最初的项目之一就是 ratgdo，Konnected 以此作为他们工作的基础。如今，得益于这些项目，已有多种优秀的开源工具可以控制大量此类 GDO，从 DIY 电路图到成品控制器应有尽有。Konnected 拥有一个可本地运行的开源解决方案，同时在外形和安全标准上也毫不逊色。更棒的是，Konnected 的设备已在 60 多个国家/地区有售。

对于使用 Konnected 已有相当长时间的用户来说，您会注意到他们曾有自己的集成，该集成[现已被弃用](/home-assistant/integrations/konnected/)，转而采用 ESPHome 固件，这样您始终可以轻松找到（或构建）所需的固件。他们甚至[在 GitHub 上公开了所有代码](https://github.com/konnected-io) 👏，这让社区能够帮助他们修复问题并添加功能。

<div class="alert">
<p>"我们自 2018 年以来一直是 Home Assistant 的用户，终于能正式加入 Works with Home Assistant 项目，我们感到非常兴奋。Konnected 与 Home Assistant 拥有许多相同的创立理念，包括我们对 100% 本地控制、开源固件以及高品质硬件的承诺，这些让您的家更智能、更安全，并让人人都能使用。"</p>
<em style="text-align: right; display: block;">- Konnected 创始人兼 CEO Nate Clark</em>
</div>

Konnected 是 [ESPHome](/home-assistant/integrations/esphome/)（Open Home Foundation 的一个项目）培育出全新开放家居项目生态系统的又一个例证。它完全本地运行，非常适合折腾爱好者，让您可以自己构建 DIY 智能家居设备（可以从我们的一个[现成项目](https://esphome.io/projects/)开始）。如果您有任何问题或意见，Konnected 自己也有一个活跃的[社区](http://community.konnected.io)。

创作者还可以利用它来制作预构建的即插即用产品，为用户提供真正无缝的体验。设备可以轻松被发现并添加到您的 Wi-Fi 网络和 Home Assistant 中，还支持在 Home Assistant 内一键更新。想了解更多关于 Konnected 如何使用 ESPHome 的信息，请关注 Nate 在 10 月 14 日下一场 [ESPHome 直播](https://www.youtube.com/watch?v=9YfRkqCdD4c)上的亮相！

请记住，[Open Home Foundation](https://www.openhomefoundation.org/) 的 ESPHome 等项目的开发得到了 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）订阅者以及所有购买 Home Assistant 硬件的用户的支持。虽然 Konnected 的所有设备都可以本地运行，但如果您对远程访问感兴趣，希望在外出时也能随时掌握家中安防状况，请了解一下 [Home Assistant Link](/home-assistant/cloud/)。

## 设备

<p class="img">
    <img src="/home-assistant/images/blog/2025-10-konnected/garage-door-opener.webp" alt="Konnected Smart Garage Door Opener blaQ">
    Konnected Smart Garage Door Opener blaQ
</p>

对于 Works with Home Assistant 项目的新用户来说，这是我们对经过团队测试的设备进行正式认证的一种方式，帮助您了解哪些设备可以与 Home Assistant 开箱即用。任何加入的公司还承诺提供长期支持和固件更新。Works with Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 运营，[Home Assistant Link](/home-assistant/cloud/) 订阅者的支持为这项工作提供了资金。这些产品均由 ESPHome 团队成员在他们自己的家中进行了测试，以确切了解它们的实际表现。

以下是 Konnected 认证设备的列表：

{% include integrations/device_list.html brand="konnected" %}

## 一起来 Konnect

改造旧的有线安防系统的一个好处是无需维护大量电池供电的传感器 🪫。Alarm Panel Pro 能够连接 12 个防区（安防术语，指单个或组合的传感器），还允许您连接键盘和警笛，并为需要 12V 供电的设备提供 12V 电源。它高度可定制，如果您需要[安装方面的帮助](https://support.konnected.io/)，也有充足的支持资源。您可以使用 12V 或以太网供电（PoE）为其供电，或者两者兼用！Alarm Panel Pro 专为全天候运行而设计，功耗极低。这也使其能够依靠他们的[备用电池](https://konnected.io/products/backup-battery)轻松运行数小时。

您可能还想知道为什么车库门开启器有两种不同的型号，这是因为每种型号支持不同的制造商。有一个[向导](https://konnected.io/collections/shop-now)可以帮助您确定哪种型号适用于您的开启器。Konnected GDO blaQ 和 White 加在一起，可以支持市面上一些最大的制造商，包括 Chamberlain、LiftMaster、Craftsman、Merlin、Genie、Stanley 等等。

即使由 Konnected 控制您的车库门开启器，您仍然可以使用附带的遥控器或原厂的应用程序（如果您喜欢那种折磨的话）。GDO White 配备内置光学激光传感器，可检测车库门是开还是关。GDO blaQ 提供对开启器的灯光和锁的控制，甚至可以部分打开门（适用于支持这些功能的开启器）。

正如我们在开头提到的，很高兴看到更多产品加入该项目，帮助人们充分利用他们已有的东西。Open Home Foundation 使命的重要组成部分就是智能家居的可持续性，而 Konnected 正在帮助我们的社区更长久地使用他们现有的安防和车库门系统。

## 常见问题

**问：如果我有一个未列在"Works with Home Assistant"下的设备，这是否意味着它不受支持？**

答：不！这只意味着它尚未经过我们团队的测试计划，或者不符合该项目的要求。它可能运行得非常好，只是尚未加入测试计划，或者它可能通过我们目前在该项目中不测试的其他连接方式工作。

**问：那么，Works with 项目的意义是什么？**

答：它突出展示了我们已知与 Home Assistant 配合良好的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须在 Home Assistant 中具备完整功能，无需云端即可本地运行，并且将长期保持这一状态。

**问：这些设备是如何测试的？**

答：此列表中的所有设备均使用配备 ESPHome 集成的标准 Home Assistant Green Hub 进行测试。如果您使用其他配置也没有问题，但我们以这些设备为测试基准，因为这是我们团队在生态系统内进行认证的最有效方式。

**问：你们会向该项目添加更多 Konnected 设备吗？**

答：为什么不呢！Konnected 也计划很快在 Matter 方面做一些令人兴奋的事情，因此我们期待在即将发布的产品上合作，或添加此处尚未列出的更多产品。
