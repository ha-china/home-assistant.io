---
layout: post
title: "Shelly 加入 Works with Home Assistant 计划"
description: "提供专为 Z-Wave 打造的丰富开关与继电器选择。"
date: 2025-07-29 00:00:01
date_formatted: "July 29, 2025"
author: Miranda Bishop
comments: true
categories: Works-with-Home-Assistant
og_image: /images/blog/2025-07-shelly/art.jpg
---
<img src='/home-assistant/images/blog/2025-07-shelly/art.jpg' style='border: 0;box-shadow: none;' alt="Shelly joins Works with Home Assistant">

我们非常高兴地欢迎 [Shelly](https://www.shelly.com/) 加入 [Works with Home Assistant](https://works-with.home-assistant.io/) 计划！Shelly 在我们的生态系统和智能家居领域都早已声名远扬，因此能够正式认证他们的部分 Z-Wave 设备，实在令人欣喜。

他们的改造型智能开关和继电器非常适合将各种"非智能"设备（如灯具或吊扇）转变为可以用全新"智能"方式轻松控制的设备。此外，获得 Works with 认证意味着这些产品经过了全面测试，确保它们能为 Home Assistant 带来最佳体验。

丰富而复杂的设置和功能（例如能耗监测）使它们深受社区中从事高级智能改造的用户喜爱，比如连接旧车库门或电动百叶窗。这些产品是让非智能设备免于被丢弃、继续服役多年的绝佳选择。
<!--more-->

## 从 A 到 Z-Wave

Shelly 于 2017 年在保加利亚创立，多年来一直是社区的中坚力量。他们最初凭借可轻松本地使用的 WiFi 智能开关和继电器而闻名，如今已提供种类繁多的智能设备及多种连接方式。在首批 Works with Home Assistant 认证产品中，重点完全放在 [Z-Wave](/home-assistant/integrations/zwave_js/) 产品线上。

如果你还不熟悉 Z-Wave，它是一项成熟的低功耗无线技术，专为智能家居而设计。它使用的射频频段与 WiFi 完全不同，因此受干扰的可能性更小。这一频段使其更擅长穿透厚墙并进行远距离通信——随着最近 [Long Range](https://z-wavealliance.org/what-is-z-wave-long-range-how-does-it-differ-from-z-wave/) 版标准的推出，它们的[通信距离更远了](/home-assistant/blog/2024/05/08/zwave-is-not-dead/#range-testing-our-z-wave-stick-prototype)。

鉴于我们专注于本地控制，Z-Wave 设备是想要摆脱云端的理想之选。Home Assistant 将通过 [Z-Wave JS 附加组件](https://github.com/hassio-addons/addon-zwave-js-ui)（另一个出色的 Open Home Foundation 项目）充当你的 Z-Wave 控制器。因此，你只需要一个 Z-Wave 适配器即可配合这些设备使用。_如果你还没购买适配器，不妨先等等再按下购买按钮_ 😉。

Shelly 与我们一样重视互操作性，其产品采用多种协议，并在全球范围内销售。这些产品对注重能耗的用户也极有帮助：它们功耗低、具备电量计量功能，并且由于安装在现有开关后面的墙体内，可以轻松融入你现有的家居装饰。

<p class='img'><img src='/home-assistant/images/blog/2025-07-shelly/pm-mini.webp' style='border: 0;box-shadow: none;' alt="Shelly Wave PM Mini in hand showing small size">Mini？这东西简直小到极致！</p>

## 积极参与

我们有幸多次见到 Shelly 团队，他们还非常热心地在我们一年一度的"State of the Open Home"活动上展示了[拉斯维加斯黑帮博物馆如何使用 Shelly 和 Home Assistant](https://www.youtube.com/live/o4Vctz1_KYE?t=6897s)。今年 5 月，他们更进一步，在南佛罗里达州承办了我们的一场[社区日](/home-assistant/blog/2025/06/24/community-day-2025-wrap-up/)活动。看到加入"Works with"计划的合作伙伴不仅将其视为贴在包装盒上的徽章，而是真正将其视为与这个出色社区互动并做出贡献的宝贵机会，实在令人振奋。

<div class="alert">
    <p>"我们的许多用户已经依赖 Home Assistant 来驱动他们的智能家居，我们也切身体会到本地控制、隐私和灵活性对他们有多么重要。通过加入 <i>Works with Home Assistant</i> 计划，我们进一步践行了对开放、可靠智能家居解决方案的承诺。随着即将推出的 <strong>Shelly Wave Long Range</strong> 设备——提供最远达 <strong>1 公里</strong> 的无线覆盖——我们正在突破智能家居技术所能实现的边界。结合 Home Assistant 强大的平台，这将成为 <strong>市场领先的解决方案</strong>，能够覆盖 <strong>当今其他生态系统无法企及的使用场景</strong>。我们正在携手构建智能家居的未来：开放、强大，并足以应对现实世界的需求。"</p>
<em style="text-align: right; display: block;">- Shelly 首席技术官 Leon Kralj</em>
</div>


## 设备

你可能还不知道，Works with Home Assistant 与其他认证计划的不同之处在于，产品会经过严格的内部测试，确保开箱即用、无缝运行。加入的公司还承诺提供长期支持和固件更新，并在 Home Assistant 社区中发挥积极作用。Works with Home Assistant 由 [Open Home Foundation](https://www.openhomefoundation.org/) 运营，[Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）订阅者的支持为这项工作提供了资金。

**哪些设备已获得认证？**

{% include integrations/device_list.html brand="shelly" %}

Shelly Wave Pro 1PM 安装在接线盒中，其余设备则安装在标准插座、开关或设备后面。这意味着它们是改造现有设备的超高性价比方式，进而减少电子垃圾。Mini 系列非常小巧（废话），因此应该能装进家中大多数狭小的空间，即使是低矮的安装位置也不在话下。Shelly Wave 1PM Mini 是世界上最小的 Z-Wave 智能开关。在世界某些地区，你可能需要由合格电工进行专业安装，因此请务必查看你所在地区的规定。如果你是一位自信的 DIY 爱好者，Shelly 网站上有许多[实用指南](https://kb.shelly.cloud/knowledge-base/installation-guides)，可以指导你自行安装。

## 第一波，而非最后一波

这些设备是 Shelly 首批加入该计划的产品，但绝不会是最后一批，我们期待着 Z-Wave Long Range 带来的众多激动人心的新进展。请密切关注我们即将发布的硬件公告，它将与我们的 Z-Wave 合作伙伴完美配合。

再次感谢你的支持（通过订阅 [Home Assistant Link](/home-assistant/cloud/) 和[购买官方硬件](https://www.nabucasa.com/#:~:text=the%20first%20boot.-,Official%20Home%20Assistant%20hardware,-Get%20the%20best)），这让 Open Home Foundation 得以建立这些合作伙伴关系，并认证新设备加入 Works with Home Assistant。

### 常见问题

**问：如果我有一款设备未列在"Works with Home Assistant"之下，这是否意味着它不受支持？**

答：不！这只意味着它尚未经过我们团队的测试排期，或者不符合该计划的要求。它可能运行良好，只是会在稍后加入测试排期；也可能它使用的是其他连接类型，而我们目前未在该计划下进行测试。它也可能缺少 Home Assistant 中我们正在努力添加的某项功能。

**问：那么，Works with 计划的意义何在？**

答：它突出展示了我们已知能与 Home Assistant 良好配合的设备，以及那些为持续支持这些设备做出长期承诺的品牌。认证协议规定，设备必须在 Home Assistant 中良好运行、无需云端即可本地工作，并且长期保持如此。

**问：这些设备是如何测试的？**

答：此列表中的所有设备均使用标准 HA Green Hub、一个 Z-Wave 适配器以及我们的 [Z-Wave 集成](/home-assistant/integrations/zwave_js/)进行测试。如果你使用其他集线器/适配器/集成也没有问题，但我们以这些配置进行测试，因为这是我们团队在生态系统内进行认证的最有效方式。

**问：你们会向该计划添加更多 Shelly 设备吗？**

答：当然会。Shelly 拥有庞大的产品线，并将不断扩充其 Z-Wave Long Range 设备列表。我们相信，源源不断的新设备会让我们的测试人员忙个不停。
