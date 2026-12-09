---
layout: post
title: "Aeotec 加入 Works with Home Assistant"
description: "漏水、烟雾、霉菌风险和敞开的门：Aeotec 的 9 款新认证设备加入该计划，实现本地看护，Z-Wave Long Range 覆盖距离可达 1 km 😮"
date: 2026-11-18 00:00:01
date_formatted: "November 18, 2026"
author: Jacqueline Ajayi
comments: true
categories:
  - Works-with-Home-Assistant
og_image: /images/blog/2026-11-aeotec/art.webp
---
<img src="/home-assistant/images/blog/2026-11-aeotec/art.webp" alt="Aeotec joins Works with Home Assistant" style="border: 0;box-shadow: none;">

准备好迎接经久耐用的设备吧，因为本月 <a href="https://aeotec.com/" target="_blank" rel="noopener">Aeotec</a> 加入了 Works with Home Assistant 🎉 自 2006 年以来一直致力于打造 Z-Wave 和智能家居技术，我们最新的合作伙伴为该计划带来了 9 款认证设备。从传感器和警报器到开关和烟雾探测器升级版——更不用说 8 系列全新的 Z-Wave Long Range 设备了——有*大量*精彩内容值得介绍 📡<!--more-->

## 你好，伙伴！

Aeotec 对 Home Assistant 社区来说并不陌生，这是有充分理由的。他们于 2006 年以 Aeon Labs 之名创立于硅谷，二十年来一直致力于打造 Z-Wave 及其他智能家居硬件。2016 年，Aeon Labs 更名为 Aeotec。后来，Aeotec 与 Z-Wave Europe 合并，打造了一个在三大洲设有办事处并拥有专业知识的物联网（IoT）巨头，进一步扩展并加速了创新。

你可能知道他们是 Samsung SmartThings 网关背后的官方硬件合作伙伴，但 Aeotec 的设备远不止于任何一个平台。他们不将你锁定在封闭的生态系统中，而是基于 Z-Wave、Zigbee 和 Matter 等开放连接标准进行开发，让你可以自行选择搭建智能家居的最佳方式——这正是我们始终乐于在合作伙伴身上看到的！

Aeotec 最新的设备旨在借助 Z-Wave Long Range（稍后详述）让您的智能家居覆盖更远。但许多 Home Assistant 社区成员多年来一直在通过 [Z-Wave 集成](/home-assistant/integrations/zwave_js/)使用 Aeotec 设备，因此这次认证与其说是初次介绍，不如说是一次迟来的握手。我们非常高兴能将其正式化 🎉

<div class="alert">
<p>"在 Aeotec，我们始终是与社区一起打造产品，而不仅仅是为社区打造产品。智能家居爱好者从一开始就塑造了我们的设备，我们深感有责任为他们提供完美的体验。Home Assistant 是该社区最重要的支柱之一，因此成为 Works with Home Assistant 计划的一员对我们意义重大。我们承诺，每一款 Aeotec 设备都能可靠、开放地运行，并完全符合用户的期望。"</p>
<em style="text-align: right; display: block;">— Aeotec 欧洲总裁 Denis Paetz</em>
</div>

## 远距离骑士

如果你对 [Z-Wave](/home-assistant/integrations/zwave_js/) 还不熟悉，这里先简单介绍一下。Z-Wave 是专为智能家居设计的低功耗无线标准。它拥有自己较低的频率——远离 Wi-Fi、Zigbee 和 Thread 共用的拥挤频段——从而减少干扰，实现更可靠的连接。标准 Z-Wave 组成网状网络，由市电供电的设备中继信号，并帮助电池供电的设备节省电量。

Aeotec 的 8 系列和 SmokeShield 采用了不同的路线——[Z-Wave Long Range](/home-assistant/integrations/zwave_js/)，这是该标准的最新成员。它不使用网状网络，而是采用星形网络：每个设备直接与你的适配器通信（可以说它们是单打独斗…… 😉）。这使得视距范围内的覆盖距离可达 1 公里，而标准 Z-Wave 约为 300 米，因此车库里的 <a href="https://aeotec.com/products/water-sensor-8/" target="_blank" rel="noopener">Water Sensor 8</a> 或花园棚上的 <a href="https://aeotec.com/products/door-window-sensor-8/" target="_blank" rel="noopener">Door Window Sensor 8</a> 无需中继器即可保持连接。直接连接还使传感器响应更灵敏，并且更省电池。而且还有很大的扩展空间，单个网络最多可容纳 4,000 台设备，而标准 Z-Wave 为 232 台。

## 合适的装备与好的伙伴

要使用 Aeotec 的 Z-Wave Long Range 设备（目前在美国和欧盟有售），你需要一个兼容的适配器，例如 [Home Assistant Connect ZWA-2](/home-assistant/connect/zwa-2/)。使用较旧的适配器，Aeotec 的设备仍然可以工作，但只能作为普通 Z-Wave 设备在你的网状网络中运行，没有额外的覆盖距离。无论哪种方式，一切都通过 [Z-Wave 集成](/home-assistant/integrations/zwave_js/)在 Home Assistant 中本地运行，由 <a href="https://zwave-js.github.io/zwave-js/#/" target="_blank" rel="noopener">Z-Wave JS</a> 提供支持，这是一个由 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a> 管理的开源驱动程序。

Aeotec 作为 <a href="https://z-wavealliance.org/" target="_blank" rel="noopener">Z-Wave Alliance</a> 的成员，也帮助塑造 Z-Wave 本身，并且本次发布的五款 Z-Wave Long Range 设备全部通过了联盟认证。此外，Aeotec 还直接与 Silicon Labs 合作，该公司制造 Aeotec Long Range 设备内部的 Z-Wave 芯片，这就说到了设备本身。

## 设备

从地下室到天花板（一直到后门），Aeotec 新认证的设备帮助你在问题失控之前发现隐患，捕捉漏水、管道冻结、烟雾等。设置 Z-Wave 设备的安全连接也毫不费力：SmartStart 是 Z-Wave 的一项功能，只需快速扫描设备的二维码即可将其添加到你的网络中，完成配对。然后，S2——Z-Wave 内置的加密技术——从设备加入的那一刻起，保护设备发送的所有信息的隐私。

<p class="img">
<img src="/home-assistant/images/blog/2026-11-aeotec/image2.webp" alt="There’s a new sheriff on the windowsill, and a deputy on the shelf: Aeotec’s Door Window Sensor 8 (left) and MultiSensor 8.">
窗台上有新警长，架子上有副警长：Aeotec 的 Door Window Sensor 8（左）和 MultiSensor 8。
</p>

以下是加入该计划的所有 Aeotec 设备的汇总：

{% include integrations/device_list.html brand="aeotec" %}

准备好探索其余的产品系列了吗？前往我们完整的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a>，查看该计划提供的所有产品。

## 额外的努力

与该计划中的每款认证设备一样，我们的内部团队对 Aeotec 的每款设备进行了测试，以确保它们符合我们在本地控制和隐私方面的核心要求。Aeotec 还承诺提供长期支持和固件更新，因此你可以确信你的设备在未来几年内保持强劲运行。

Z-Wave Long Range 让你的传感器覆盖更远，而 <a href="https://www.nabucasa.com/link/" target="_blank" rel="noopener">Home Assistant Link</a>（前身为 Home Assistant Cloud）则让它们随时随地为你服务——让你在外出时也能检查漏水或未上锁的门。更棒的是，每笔订阅都直接资助 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a>——运营 Works with Home Assistant 的非营利组织，帮助我们扩展该计划，并吸引更多像 Aeotec 这样的合作伙伴加入。

## 长久相伴

凭借覆盖更远的设备以及持续支持的承诺，Aeotec 为该计划带来了覆盖范围和持久力。每款 Aeotec 设备都基于开放标准在本地运行，让你的智能家居保持私密，并且放入什么设备的选择权牢牢掌握在*你*手中。你们中的许多人多年来一直信赖 Aeotec，我们迫不及待想看看你们将他们的最新产品系列发挥到什么程度。欢迎加入，Aeotec，让我们携手走得更远 🤝

## 常见问题

问：如果我有一款设备未列在 Works with Home Assistant 下，这是否意味着它不受支持？

答：不！这只是意味着它尚未经过我们团队的测试计划，或者不符合该计划的要求。它可能运行得很好，但会在稍后加入测试计划，或者它可能在不同的连接类型下工作，而我们目前不在该计划下测试该类型。

问：那么，Works with 计划的意义是什么？

答：它突出展示了我们已知与 Home Assistant 配合良好的设备，以及承诺长期保持对这些设备支持的品牌。认证协议规定，设备必须具备你在 Home Assistant 中期望的功能，在无需云端的情况下本地运行，并且将长期保持如此。

问：这些设备是如何测试的？

答：此列表中的 Z-Wave 设备是在 Intel NUC（一款紧凑型迷你 PC）上运行的 Home Assistant Container 中，使用 Home Assistant Connect ZWA-2 适配器和 [Z-Wave 集成](/home-assistant/integrations/zwave_js/)进行测试的。Zigbee 设备是单独测试的，通过 Home Assistant Connect ZBT-2 适配器和 [Zigbee Home Automation](/home-assistant/integrations/zha/) 集成加入临时 Zigbee 网络。如果你设置了不同的网关或适配器，那也没问题，但我们针对这些进行测试，因为它们是我们团队在生态系统内认证设备的最有效方式。

问：你们会向该计划添加更多 Aeotec 设备吗？

答：为什么不呢！我们非常高兴与 Aeotec 团队建立密切的关系，共同合作即将发布的产品，或添加此处尚未列出的更多产品。
