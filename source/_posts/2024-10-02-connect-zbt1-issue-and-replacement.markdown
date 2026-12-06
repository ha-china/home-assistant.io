---
layout: post
title: "Home Assistant Connect ZBT-1 issue and replacement"
description: "Through extensive testing, we’ve found a fault, but we’re setting up a replacement program."
date: 2024-10-02 00:01:01
date_formatted: "October 2, 2024"
author: Andy Gill
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2024-10-zbt1-issue/art.jpg
---
<img src='/images/blog/2024-10-zbt1-issue/art.jpg' alt="Home Assistant Connect ZBT-1 issue and replacement">

{% note %}
更换计划现已启动，请联系您购买设备的零售商申请更换。更换计划仅涵盖 2024 年 10 月之前购买的 ZBT-1 品牌设备，不包括 SkyConnect 品牌设备（[通过此图示](#do-i-have-a-zbt-1)确认您拥有的是哪种设备）。
{% endnote %}

我们发现 Home Assistant Connect ZBT-1 存在一个问题，影响了少数客户，原因似乎是首批生产批次中使用了有缺陷的部件，导致设备失效并完全无响应。我们希望确保每个人都能获得更换的 ZBT-1，并确保他们在未来很长时间内都能得到保障。

尽管 Home Assistant SkyConnect 在内部设计与 ZBT-1 完全相同，但**它不受影响**。问题不在于设计，而是这一特定生产批次中使用的有缺陷的稳压器导致了此问题。当 ZBT-1 插入某些 USB-A 端口时，稳压器可能会失效，使设备完全变砖。我们在本次及之前的生产批次中都采用了高质量的制造和质量控制。我们正在进行调查，以查明这种情况是如何发生的，最重要的是，避免未来再次发生任何类似的事情。

对于由此给您带来的不便，我们深表歉意。以下是我们调查的详细信息、设备受影响的情况以及更换计划。
- [背景](#background)
- [我拥有的是 ZBT-1 吗？](#do-i-have-a-zbt-1)
- [暂停销售](#pausing-sales)
- [更换计划](#replacement-program)
- [结语](#conclusion)

<!--more-->

## 背景

大约一个月前，有客户联系我们，反映我们最新（[最近更名](/blog/2024/06/13/zbt1-annoucement/)）的 Home Assistant Connect ZBT-1 无法被检测到，并且外壳出现变形。随后又报告了几起类似问题，我们开始与受影响的少数用户进行沟通，让他们把设备寄给我们进行测试。

<p class='img'><img src='/images/blog/2024-10-zbt1-issue/zbt1-issue.jpg' style='border: 0;box-shadow: none;' alt="ZBT-1 case deformation and faulty voltage regulator">红圈标出的是外壳上的变形，电路板上显示的是失效的芯片</p>

确实，设备完全无法工作，连接到任何设备上都无法被检测到。当我们打开它们时，发现稳压器已经损坏。虽然 SkyConnect 设备在长期使用后外壳也可能出现轻微变色，但这并不是故障的迹象，但上图中显示的外壳较深的变形表明 ZBT-1 已经过热并失效。我们所有的设备都通过了 CE 和 ROHS 认证，塑料外壳的设计也确保不会燃烧。这是该认证重要性的真实体现，也是我们采取这一步骤的原因。

我们更换了测试设备上的稳压器，设备便恢复了工作。我们找到了罪魁祸首，但它为什么会失效呢？如前所述，SkyConnect 的内部设计和制造工艺实际上与 ZBT-1 完全相同，而市面上数以万计的 SkyConnect 设备中，我们没有收到任何此类故障的报告。生产批次中总会存在一些差异，而在这一批次中，所采购的稳压器出了问题——我们正在对此进行调查。

我们花了几周时间才用自己的设备复现了这个问题。我们走过一些弯路，但最终发现该问题仅由某些设备触发，特别是某些台式电脑（在内部测试中，我们只发现一台台式电脑会导致此故障）。当设备仅连接到 Home Assistant Green、Raspberry Pi 甚至 Mac 时，我们没有观察到故障发生。如果您曾将 ZBT-1 插入其他设备，特别是台式电脑，而系统无法识别它，请检查它是否出现上图所示的变形。显然，我们希望您能够在任何硬件上使用该设备，即使这一生产批次中只有少数设备报告了问题，这对我们来说仍然是不可接受的。

## 我拥有的是 ZBT-1 吗？

<img src='/images/blog/2024-10-zbt1-issue/skyconnect-zbt1.png' style='border: 0;box-shadow: none;' alt="SkyConnect (left) and ZBT-1 (right)">
<p style="text-align: center; font-size: 0.9rem;">SkyConnect（左）和 ZBT-1（右）品牌设备，SkyConnect 不受此问题影响。</p>

## 暂停销售

我们已要求经销商暂停销售并退回所有库存。在接下来的一个月里，您会看到"缺货"横幅，如果您想为故障设备获取更换设备，在生产恢复之前将无法实现。

我们正在努力确保更换的 ZBT-1 在 11 月初发货。

## 更换计划

如果您购买了 Home Assistant Connect ZBT-1，我们正在制定更换计划。该计划将使 Nabu Casa 为经过验证的购买者免费提供更换设备，期限为 60 个月（5 年）。无论设备是否已失效，我们都会应要求提供更换。

尽可能可持续地做事是我们的核心价值观，这也是我们提供如此长保障期的原因。我们希望让拥有正常工作的 ZBT-1、且在可预见的未来不打算在其他系统中使用该设备的用户，能够安心地继续使用它。

{% note %}
截至 2024 年 10 月，所有已生产的 ZBT-1 品牌设备均被认为存在此缺陷。您可以通过查看设备背面的白色标签上是否有"ZBT-1"来确认您的设备是否为 ZBT-1（[通过此图示](#do-i-have-a-zbt-1)确认您拥有的是哪种设备）。无需测试您的设备是否受此缺陷影响。
{% endnote %}

如果设备正常工作，请将其保持插在正在使用的设备上，在需要更换之前无需担心。如果您需要或想要更换，请联系您购买设备的卖家，他们将安排退货流程和更换。更换设备预计在 11 月初到货，我们将优先处理设备无法正常工作的用户。

## 结语

对于给您带来的不便以及对智能家居造成的任何干扰，我们深表歉意。作为一个在家中也在使用 Zigbee 的人——许多智能设备都依赖它——我非常不希望它无法使用。

更糟糕的事情可能会发生，但这次事件确实是一次沉重的打击。我们在 Nabu Casa 的所有工作都是为了资助 Home Assistant 的开发并支持开放之家（Open Home）。这样的问题会占用我们的时间，剥夺用户获得新功能和优秀体验的机会。最终，我们将把这次挫折当作一个机会，来证明我们坚守自己的价值观，并做正确的事情。
