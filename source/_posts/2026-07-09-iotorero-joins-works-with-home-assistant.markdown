---
layout: post
title: "IoTorero 加入 Works with Home Assistant"
description: "首批预刷写 ESPHome 的智能插座和继电器正式加入 Works with Home Assistant。来认识一下：IoTorero！"
date: 2026-07-09 00:00:01
date_formatted: "July 9, 2026"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2026-07-iotorero/art.webp
---
<img src="/home-assistant/images/blog/2026-07-iotorero/art.webp" alt="IoTorero joins Works with Home Assistant" style="border: 0;box-shadow: none;">

"Works with Home Assistant"计划本月火力全开，我们迎来了新合作伙伴 <a href="https://www.athom.tech/" target="_blank" rel="noopener noreferrer">IoTorero</a>！🎉 作为预刷机智能家居硬件领域的专家，IoTorero 为该计划带来了首批支持 ESPHome 的智能插头和继电器（而且不止于此）。<!--more-->

## IoTorero 登场

如果你曾在网上浏览过预刷机的智能家居产品，很可能已经见过 IoTorero。如果还没有，那就让我们来介绍一下吧！这家公司成立于 2020 年（前身为 Athom Technology），从一开始就一直在钻研 <a href="https://esphome.io/" target="_blank" rel="noopener noreferrer">ESPHome</a>。他们的新名字致敬了物联网（IoT），但与那些在断网或公司关闭服务器后就无法工作的普通 IoT 设备不同，IoTorero 坚持使用开源固件。

其他智能设备运行的是厂商编写的软件，这些软件经过调优以与 Home Assistant 良好配合，从而获得该计划的认证。而 IoTorero 更进一步，确保他们的产品对所有人开放：他们所有七款认证设备都预刷了 ESPHome，这意味着无需任何安装——设备开箱即可集成到你的 Home Assistant 设置中。而且由于他们的设备是真正开放的，你随时都可以按自己的需求进行调整和定制。

<div class="alert">
<p>"自 2020 年创立以来，IoTorero（Athom Technology）一直致力于开源智能家居硬件产品的研发与制造。我们为 Home Assistant 用户提供预刷 ESPHome 固件的高品质设备。通过加入 Works with Home Assistant 计划，我们确保客户能够完全放心地选购我们的产品。"</p>
<em style="text-align: right; display: block;">- IoTorero 首席技术官兼联合创始人 Aiden Tang</em>
</div>

这种开放精神也延续到了去年的社区日（Community Day），IoTorero 捐赠了一批样品供与会者试用——我们非常乐见这样的举动，这也体现了他们对支持我们社区的重视程度 💪。这种精神同样体现在他们对待代码的方式上：IoTorero 维护着一个公开的 <a href="https://github.com/athom-tech/esp32-configs" target="_blank" rel="noopener noreferrer">GitHub 仓库</a>，其中包含所有设备的配置，任何人都可以免费学习或在此基础上进行开发。

说到社区，<a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener noreferrer">Open Home Foundation</a> 旗下 ESPHome 等项目的开发，离不开 Home Assistant Link（前身为 Home Assistant Cloud）订阅者以及所有购买 Home Assistant 硬件的用户的支持。虽然 IoTorero 的所有设备都可以在本地工作，但如果你对远程访问感兴趣——例如在远处查看用电量或打开车库门——请了解一下 [Home Assistant Link](/home-assistant/cloud/)。

## 恰逢其时（Io Time）

对于新手来说，ESPHome 是一个强大的平台，它让智能家居设备完全通过内部芯片在本地运行，无需云端。由于 IoTorero 的设备出厂即预刷固件，你无需学习如何构建或编译固件，就能获得全部本地化能力。而且它*刚刚*迎来了一次重大升级。ESPHome 团队最近发布了 <a href="https://esphome.io/blog/2026/07/02/unbox-your-creativity-with-esphome-2026-6-0/" target="_blank" rel="noopener noreferrer">全新 UI 和设备构建器（Device Builder）</a>，用可视化工作区取代了旧版仿代码编辑器的仪表盘，可以在你构建时建议组件和布局。

由于 IoTorero 的设备出厂即预刷固件，无需提前做任何设置：只需连接设备，它们就会像其他设备一样出现在 Home Assistant 中，随时可以从你常用的仪表盘进行控制和自动化。如果你想更进一步，ESPHome 设备构建器随时可用：它让你可以重命名设备或调整配置，而无需接触任何代码……除非你想这么做。无论你是刚入行的新手还是经验丰富的老手，这都意味着更少的猜测（和更多的乐趣！）。

## 设备

每一款获得 Works with Home Assistant 认证的设备都要经过我们的内部测试流程，对照本地控制、隐私和长期支持等核心要求进行检查——而 IoTorero 在各方面都达到了这一标准。他们的设备还拥有 <a href="https://devices.esphome.io/made-for-esphome/" target="_blank" rel="noopener noreferrer">Made for ESPHome</a> 认证，这是一项独立的徽章计划，也是任何 ESPHome 设备加入 Works with Home Assistant 的前提条件。

以下是 IoTorero 认证设备的完整列表：

{% include integrations/device_list.html brand="iotorero" %}

可持续性是 Open Home Foundation 的核心原则之一，IoTorero 的 ESP32-C3 插头就是这一原则在实践中的绝佳范例。它们能把普通电器变成智能且可测量的设备，全部四种地区版本都能监测电压、电流、功率和总用电量——让你轻松发现能源浪费，减少家庭碳足迹，还能节省账单。

功率监测迷你继电器（Power Monitoring Mini Relay）则将同样的便利带到了硬接线场景中。它只有火柴盒大小，小到可以藏在墙壁开关后面或橱柜内部，专为开关控制、车库和电器自动化以及其他标准插头无法覆盖的本地智能家居工作流而设计。

## 代理优势

IoTorero 设备的另一个巧妙之处在于，它们还可以充当蓝牙代理。这意味着它们能够接收附近低功耗蓝牙（BLE）设备的信号并转发给 Home Assistant，从而扩展你的蓝牙覆盖范围，而无需额外购买专用设备。Open Home Foundation 最近的博客文章 <a href="https://www.openhomefoundation.org/blog/proxy-all-the-things-no-device-left-behind/" target="_blank" rel="noopener noreferrer">Proxy all the things: no device left behind</a> 解释了为什么这一点如此重要：把日常硬件变成其他设备的"桥梁"，意味着能从已有的设备中获得更多价值，而不是为每项任务都购买新设备。少买一个设备，也就少一件电子垃圾 ♻️。

## 老朋友，新徽章

作为 ESPHome 最早的采用者之一，IoTorero 完全配得上我们的正式徽章认证，我们非常高兴能把他们的设备带给 Home Assistant 社区——经过测试、获得认证，让从开箱到实现自动化的过程更加顺畅。请前往我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener noreferrer">认证设备列表</a>，查看 IoTorero 设备的完整阵容，以及所有兼容 Works with Home Assistant 的产品。

## 常见问题

问：如果我有一款设备未列入 Works with Home Assistant，这是否意味着它不受支持？

答：不是！这只意味着它尚未经过我们团队的测试流程，或者不符合该计划的要求。它可能运行得很好，只是会在稍后被加入测试计划；也可能它使用的是我们目前在该计划中尚未测试的其他连接类型。我们不会认证任何依赖云端控制的设备。

问：那 Works with 计划的意义是什么？

答：它突出展示了我们已知与 Home Assistant 配合良好的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须具备你在 Home Assistant 中所期望的功能，能够在无需云端的情况下本地运行，并且能够长期保持这一状态。

问：这些设备是如何测试的？

答：此列表中的所有设备均使用标准的 [Home Assistant Green](/home-assistant/green/) 作为集线器，并通过 [ESPHome 集成](/home-assistant/integrations/esphome/)进行测试。如果你使用的是其他配置也没有问题，但我们以这些设备为测试基准，因为这是我们团队在本生态系统中进行认证的最有效方式。

问：你们会向该计划添加更多 IoTorero 设备吗？

答：为什么不呢！我们非常高兴能与 IoTorero 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的更多产品。
