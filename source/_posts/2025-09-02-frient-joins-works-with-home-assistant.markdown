---
layout: post
title: "Frient 加入 Works with Home Assistant"
description: "时隔许久，又有更多 Zigbee 设备加入该计划，涵盖从电能表监测到烟雾报警器的各类产品。"
date: 2025-09-02 00:00:01
date_formatted: "September 2, 2025"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2025-09-frient/art.webp
---
<img src='/home-assistant/images/blog/2025-09-frient/art.webp' style='border: 0;box-shadow: none;' alt="Frient joins Works with Home Assistant">

本周我们迎来了新朋友 frient，他们为我们带来了丰富的 Zigbee 设备产品线，加入[Works with Home Assistant 计划](https://works-with.home-assistant.io/)。每款设备都经过我们团队的测试，确保它们能为 Home Assistant 提供最佳体验。[Frient](https://www.frient.com/) 的产品在欧洲各地广泛销售，以其时尚、低调的设计而闻名，深受用户喜爱，具有很高的"家居认可度"。<!--more-->

## 我们最新的朋友

frient 品牌总部位于丹麦，由 Onics（前身为 Develco Products）开发，在 Zigbee 设备领域拥有多年经验。Frient 将其成熟的技术带入 Works with Home Assistant 计划，同时带来了几乎能融入任何家庭的丹麦设计。

最近的 Works with 合作伙伴为 Home Assistant 带来了 Z-Wave、Matter 甚至蓝牙设备，但距离 Zigbee 专用设备加入该计划已经过去_好几年_了 😅。Zigbee 是 Home Assistant 中最流行的开放协议之一，如今有数十万用户在使用它。这是一项经过验证的技术，可直接连接到 Home Assistant，无需云端或 Wi-Fi 连接。Zigbee 是一种网状协议，部分设备可充当中继器，随着更多设备的加入，网络会不断加强。它从零开始就是为智能家居而构建的，并经过优化，可为设备提供超长（有时长达数年）的电池续航。

<div class="alert">
<p>"加入 Works with Home Assistant 计划对 frient 来说是一个值得骄傲的里程碑。它体现了我们对开放、以用户为中心的智能家居体验的坚定承诺，并确保我们的产品与市场上最受信赖的平台之一无缝集成。对 Home Assistant 用户而言，这意味着更多的选择和灵活性——对 frient 而言，这巩固了我们作为互联智能家居领域关键参与者的地位。"</p>
<em style="text-align: right; display: block;">- frient 国际业务发展经理 Martin Langballe</em>
</div>

要在 Home Assistant 中开始使用 Zigbee，您只需要一个 Zigbee 适配器或"加密狗"，例如 [Home Assistant Connect ZBT-1](/home-assistant/connectzbt1/)（哇，我们在 2022 年发布了它，不知道什么时候才会推出继任者？😉）。将适配器插入 Home Assistant 系统的 USB 端口后，系统应会发现该设备并添加 [ZHA 集成](/home-assistant/integrations/frient/)。设置完成后，您就可以开始向 Zigbee 网络添加设备了。我们甚至添加了一个很酷的[新可视化功能](/home-assistant/blog/2025/06/11/release-20256/#making-sense-of-bluetooth)，让您可以看到 Zigbee 设备之间如何相互交互。

ZHA 是在 Open Home Foundation 的支持下构建的，甚至有一名全职开发者（[@puddly](https://github.com/puddly)）致力于改进它并帮助认证新的 Works with 合作伙伴设备。您的支持让这一切成为可能，无论是通过 Home Assistant Link（前身为 Home Assistant Cloud）订阅还是购买官方硬件。

## 设备

<p class="img">
<img src='/home-assistant/images/blog/2025-09-frient/energy-usage-data.webp' style='border: 0;box-shadow: none;' alt="A frient device attached to a energy meter">
当您的能源公司不提供原始用量数据时，总有别的办法 😉
</p>

您可能不知道，Works with Home Assistant 与其他认证计划的不同之处在于，产品会经过严格的内部测试，确保它们开箱即用、与 Home Assistant 无缝协作。加入的任何公司还承诺提供长期支持和固件更新，同时在 Home Assistant 社区中发挥积极作用。Works with Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 运营，[Home Assistant Link](/home-assistant/cloud/) 订阅者的支持为这项工作提供了资金。

我们的团队与 frient 进行了深入合作，确保以下产品能与 Home Assistant 无缝协作。

{% include integrations/device_list.html brand="frient" %}

这是 frient 产品线中很重要的一部分，提供能源监测、设备控制、安全与安防传感器。frient IO Module 是首款获得认证的 Zigbee 模块，可用于将电动百叶窗或车库门等低压非智能设备转变为可由 Home Assistant 控制的设备。

这里有一些很棒的设备，可用于构建更可持续的智能家居。Electricity Meter Interface 2 LED 让您可以从电表中获取数据并记录到 Home Assistant 中。另一个可持续性方面的亮点是，他们在可行的情况下使用 AA 和 AAA 电池，这意味着您可以使用充电电池，而不必不断购买和回收纽扣电池。

我还私心地很高兴看到一些出色的英国专用设备加入该计划，例如 frient Smart Siren 同时提供英国和欧盟版本。

## 永远的好朋友

经过多年的等待，很高兴看到 Zigbee 迎来一些高质量的 Works with Home Assistant 认证设备。Frient 在这次发布中投入了大量心血，并且是我们工作和社区的热情支持者。还有更多令人兴奋的 Zigbee 进展即将到来，敬请期待！

## 常见问题

**问：如果我有一款设备未列在"Works with Home Assistant"之下，这是否意味着它不受支持？**

答：不！这只是意味着它尚未经过我们团队的测试流程，或者不符合该计划的要求。它可能运行得很好，只是会在稍后加入测试流程，或者它可能通过我们目前在该计划中不测试的其他连接类型工作。

**问：那么，Works with 计划的意义是什么？**

答：它突出展示了我们已知能与 Home Assistant 良好协作的设备，以及那些对持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须在 Home Assistant 中具备完整功能，无需云端即可本地运行，并将长期保持这一状态。

**问：这些设备是如何测试的？**

答：此列表中的所有设备均使用配备 ZBT-1 和 ZHA 集成的标准 HA Green Hub 进行测试。我们尚未使用 Zigbee2MQTT 测试这些设备，因此建议您查看其[设备兼容性文档](https://www.zigbee2mqtt.io/supported-devices/#v=Frient)。如果您使用其他 Hub、Zigbee 适配器或集成，也没有问题，但我们针对这些进行测试，因为它们是我们团队在生态系统内进行认证的最有效方式。

**问：你们会向该计划添加更多 frient 设备吗？**

答：为什么不呢！我们非常高兴能与 frient 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的更多产品。
