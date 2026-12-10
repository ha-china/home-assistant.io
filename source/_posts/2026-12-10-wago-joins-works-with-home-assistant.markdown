---
layout: post
title: "WAGO 加入 Works with Home Assistant"
description: "探索 WAGO 加入该计划的六款全新 Matter 设备：本地控制的继电器和百叶窗控制器，为您的智能家居带来更大的灵活性。"
date: 2026-12-10 00:00:01
date_formatted: "December 10, 2026"
author: Miranda Bishop
comments: true
categories:
  - Works-with-Home-Assistant
og_image: /images/blog/2026-12-wago/art.webp
---
<img src="/images/blog/2026-12-wago/art.webp" alt="WAGO joins Works with Home Assistant" style="border: 0;box-shadow: none;">

Works with Home Assistant 迎来全新合作伙伴，我们欢迎 <a href="https://www.wago.com/global/" target="_blank" rel="noopener">WAGO</a> 加入该计划 🎉 这家德国电气连接与自动化专家为我们认证列表带来了六款基于 Matter 的设备——继电器和百叶窗控制器，每款均有 Thread 或 Wi-Fi 版本，为你的智能家居配置带来更多选择和灵活性。<!--more-->

## 一切早已注定

在任何开关或插座背后，你都会发现一束电线以及将它们固定在一起的东西。传统上那是一颗螺丝，拧紧在裸露的电线上。但螺丝安装缓慢，而且随着时间推移必然会松动。

1950 年，在柏林的一场牌局上，连襟 Heinrich Nagel 和 Friedrich Hohorst 听说了一项关于无螺丝连接器的专利，它改用*弹簧*来夹住电线。他们毫不迟疑地买下了这项专利，WAGO 于次年在德国明登成立，这家家族企业至今仍将总部设在那里。

WAGO 于 1977 年首创了 CAGE CLAMP，这种弹簧夹连接如今已成为行业标准。人们最熟悉的是随后推出的杠杆式连接器：抬起杠杆将其打开，放入电线，合上杠杆即可夹紧。无需工具，也无需回头重新拧紧。

尽管 WAGO 迄今为止的自动化业务主要集中在办公室和工厂的商业项目上，但今年该公司将这一专长带入了家庭。其智能家居产品系列名为"Home Automation"：专为电工和安装人员打造，但所有人都可以购买。对我们的社区而言，这意味着按照商业标准制造、本地运行的硬件，并且能够可靠地集成到你的 Home Assistant 配置中。

## 为选择而接线

加入该计划的全部六款 WAGO 设备均使用 [Matter](/integrations/matter/)，对于刚接触这一领域的人来说，它是由 <a href="https://csa-iot.org/" target="_blank" rel="noopener">Connectivity Standards Alliance</a> 开发的一种开放连接标准。它让不同品牌的设备能够在本地协同工作，没有生态锁定，也不依赖云端。

三款产品各有两种版本：一种用于 Wi-Fi，一种用于 Thread。如果你还不熟悉，Thread 是一种低功耗网状网络，添加某些设备——比如 Wago 的大多数设备——有助于扩展覆盖范围和可靠性。你需要一个 Thread 边界路由器才能将其接入 Home Assistant（如果你还没有，不妨看看 [Home Assistant Connect ZBT-2](/connect/zbt-2/) 😉）

我们乐于看到 WAGO 基于开放标准进行开发——每一位这样做的制造商都让我们的社区在如何搭建智能家居方面拥有更多话语权——这正是该计划存在的意义。

<div class="alert">
<p>"Home Assistant 社区展示了当智能家居技术围绕开放性、选择权和用户需求构建时所能实现的一切。这些原则与我们对 WAGO Home Automation 的愿景高度一致。通过将 WAGO Home Modules 与基于 Thread 的 Matter 相结合并加入 Works with Home Assistant 计划，我们正在帮助真正可互操作的智能家居更易于实现。"</p>
<em style="text-align: right; display: block;">—— Bennett Winkelmann，WAGO 住宅自动化产品线经理</em>
</div>

## 设备

除了智能家居连接性之外，电气安全与可靠性也至关重要。WAGO 将其在电气连接技术领域数十年的经验带入其 Home Automation 系列。这些模块通过 VDE 认证，并按照 IEC 62443-4-1 网络安全流程开发，将成熟的电气工程标准与现代智能家居技术相结合。

WAGO Home Relays 和 Home Blind Controls 结构紧凑、可暗装，因此能塞进开关、插座和百叶窗控制器背后。这意味着你的灯具、插座和百叶窗都成为 Home Assistant 可以控制的对象（而墙壁开关仍可照常使用，供那些只想手动按一下的人使用）。

<p class="img">
<img src="/images/blog/2026-12-wago/image2.webp" alt="The WAGO Home Relay: Little orange levers for a lot less hassle">
WAGO Home Relay：小小的橙色杠杆，省去大大的麻烦
</p>

Home Relay 16 A 专为承受较重负载而设计，包括插电式智能插座通常无法应对的较大电器（比如滚筒烘干机、洗衣机和电暖器）。Home Relay 6 A 用于较轻负载，并具有两个独立通道，因此一个设备可以同时控制两样东西：例如两条照明回路，或一个浴室风扇和一盏灯。而 Home Blind Control 可双向驱动电机，因此卷帘、百叶窗或遮阳篷可以按你选择的任何时间表开合——比如在午后阳光下关闭，或在破晓时打开。

以下是加入该计划的 WAGO 设备完整列表：

{% include integrations/device_list.html brand="wago" %}

与该计划中每一款认证设备一样，WAGO 的继电器和百叶窗控制器都经过了严格的内部测试，以确保它们符合我们对本地控制、隐私和可持续性的标准。该公司还承诺为我们的社区提供长期支持，并持续提供固件更新。而且 WAGO 已经说到做到：该公司根据测试反馈迅速添加了对按钮、开关和卷帘的支持——这正是我们一直希望在合作伙伴身上看到的积极协作！

你可以前往我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a>，查看通过该计划认证的全部本地优先、开放智能设备。

## 借助专业人士的一点帮助

智能家居功能并不一定需要彻底的电气改造。只要满足安装要求，全部六款 WAGO Home Modules 都可以安装在现有开关和插座背后。这让房主能够为现有电气装置添加智能控制，同时继续使用他们熟悉的墙壁开关。

这些设备采用简单的推入式和杠杆设计，实现免工具安装，而 WAGO 应用可以在任何东西装入墙内之前设置开关类型和卷帘行程时间。这些是面向安装人员的高级设置，而非日常控制，因此不在我们认证测试的范围内——但同样很方便。

其中一些设置不属于标准 Matter，这就是 WAGO 开发 WAGO 应用的原因。不过，在认证过程中，我们已将 WAGO 设备支持的所有当前配置添加到 Home Assistant，因此作为 Home Assistant 用户，你无需 WAGO 应用即可配置你的设备。

## 小小弹簧，成就大事业

我们很高兴 WAGO 加入该计划，并迫不及待想看到你用他们的设备系列接出什么。如果你想帮助更多像 WAGO 这样的合作伙伴加入，[Home Assistant Link](/link/)（原 Home Assistant Cloud）订阅可为你提供安全、远程的智能家居访问，并直接支持 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a> 扩展我们的计划。

加入的品牌越多，你就越有选择，可以完全按照自己喜欢的方式搭建智能家居——本地控制、隐私保护，还有一大群随时准备伸出援手的人 💪 欢迎加入社区，WAGO！

## 常见问题

问：如果我有某款设备未列在 Works with Home Assistant 下，这是否意味着它不受支持？

答：不是！这仅仅意味着它尚未经过我们团队的测试计划，或者不符合该计划的要求。它可能运行得非常好，只是会在之后被加入测试计划，或者它可能以我们目前未在该计划下测试的其他连接类型运行。

问：那么，Works with 计划的意义何在？

答：它突出展示了我们已知能与 Home Assistant 良好配合的设备，以及那些长期承诺持续支持这些设备的品牌。认证协议规定，设备必须具备你在 Home Assistant 中期望的功能，在本地运行而无需云端，并且将长期保持如此。

问：这些设备是如何测试的？

答：此列表中的所有设备均在生产环境中使用 Home Assistant Yellow Hub、作为 Thread 边界路由器的 Home Assistant Connect ZBT-2 以及我们[认证的 Matter 集成](/integrations/matter/)进行了测试。如果你有其他配置，那也没问题，但我们以这些配置进行测试，因为它们是我们的团队在生态系统中进行认证的最有效方式。

问：你们会将更多 WAGO 设备加入该计划吗？

答：当然！我们很高兴与 WAGO 团队建立紧密关系，共同推进任何即将发布的产品，或加入此处尚未列出的更多产品。
