---
layout: post
title: "Home Assistant 正式支持 Matter"
description: "Home Assistant 获得认证，同时也是任何开源项目的强大工具"
date: 2025-03-10 00:00:01
date_formatted: "March 10, 2025"
author: Marcel van der Veldt
comments: true
categories: 
  - Announcements
  - Matter
og_image: /images/blog/2025-03-matter-certification/art.jpg
---
<p><img src='/home-assistant/images/blog/2025-03-matter-certification/art.jpg' alt="Home Assistant is officially matter certified" class='no-shadow' /></p>

Home Assistant 中的 Matter 已正式获得认证！🎉 连接标准联盟（CSA）已认证 [Home Assistant](https://csa-iot.org/csa_product/home-assistant/) 和 [Open Home Foundation Matter Server](https://csa-iot.org/csa_product/open-home-foundation-matter-server/)，这是首个获得该认证的开源项目。认证证明了开源项目在提供最佳智能家居体验方面，可以与大型科技公司比肩，甚至更胜一筹。

Home Assistant 作为 [Open Home Foundation](https://www.openhomefoundation.org/) 的一部分，坚信开放标准。这些标准体现了我们在智能家居中对选择、隐私和可持续性的价值观。当一个标准得到良好支持时，消费者就能接触到种类繁多的智能家居设备，这些设备在未来很长时间内都能正常工作，这对可持续性大有裨益。最棒的是，它们可以在本地运行，让你的智能家居数据留在你的家中。

所有这些好处促使我们将开放标准认证[纳入我们的路线图](/home-assistant/blog/2024/06/12/roadmap-2024h1/#open-standards-certified-quality)。Home Assistant 对 Matter、Zigbee 和 Z-Wave 的实现已经处于行业领先地位，因此明确传达这一点、让用户放心我们提供真正的兼容性，是顺理成章的事。这次最新的认证不仅对 Home Assistant 意义重大，请继续阅读，了解它如何帮助任何想要使用 Matter 的开源项目。

<!--more-->

## Matter 至关重要

<p class="img"><lite-youtube videoid="rEugjMk-4II" videotitle="State of Matter 2024"></lite-youtube>我们 2024 年的直播深入讲解了 Matter</p>

Matter 是最新的智能家居开放标准，旨在连接和控制智能家居设备，而不受设备制造商或你希望使用哪个生态系统来控制的限制。与我们支持的其他开放标准一样，它可以完全在本地控制，这意味着这些设备不依赖云端即可工作。连接标准联盟（CSA）是 Matter 标准背后的机构，代表其众多成员。他们负责认证设备，并制定设备协同工作的规则。

如果你对 Matter 不太熟悉，我不感到意外。尽管它的采用率正在增长，但它也才诞生[几年时间](https://csa-iot.org/newsroom/matter-arrives/)。智能家居领域最重要的公司都已加入这一标准，但支持仍在不断增长并趋于一致。如果它能兑现承诺，任何智能家居产品都应该能与你所选的生态系统协同工作，这让我们对其未来充满乐观。

越来越多的 Matter 设备进入市场，如果你正在购买新的智能设备，那么拥有一个 Matter 设备只是时间问题 😉。到目前为止，Matter 设备甚至已成为我们 [Works with Home Assistant](https://partner.home-assistant.io/) 计划的一部分。[Aqara 是第一个](/home-assistant/blog/2024/09/03/aqara-joins-works-with-home-assistant/)携 Matter 设备加入我们计划的品牌，我们亲自测试了这些设备，以确保它们在 Home Assistant 中提供尽可能好的体验。今年，我们预计会有更多 Matter 设备加入该计划，很快就会有更多更新。

从技术角度来看，Matter 非常有趣——它可以同时与不同的智能家居系统协同工作。它还将设备的连接和通信方式分离开来，使其能够通过 Wi-Fi、以太网和 [Thread](/home-assistant/integrations/thread/)（一种面向智能设备的新型网状网络技术）连接到设备。请阅读我们的 [State of Matter 博客](/home-assistant/blog/2024/01/25/matter-livestream-blog/)，或观看 Paulus 在 [the Vergecast Matter Holiday Spec-Tacular](https://youtu.be/0Y75XEXAXfY?si=nSDpP6THkWhkARuc&t=3493) 上的亮相，以更深入地了解这一标准。

## 认证带来了什么

<p class="img"><img src='/home-assistant/images/blog/2025-03-matter-certification/ha-matter.png' alt="Home Assistant Matter certification"/>嗯，这有点……太棒了</p>

首先，从易用性角度来看，对你来说不会有任何变化。我们一直是最先采用最新 Matter 版本的用户，目前提供的是可用的最高版本。我们将以同样的速度持续改进 Matter Server 和 Matter 集成，确保 Matter 规范中的所有设备类型都能与 Home Assistant 完美配合——只是从现在起，它会带上这个认证徽章。

[Open Home Foundation Matter Server](https://csa-iot.org/csa_product/open-home-foundation-matter-server/) 现在是官方受信任/认证的软件组件，而 [Home Assistant](https://csa-iot.org/csa_product/home-assistant/) 是经过认证的"用户界面组件"（关于这一区别的更多信息见下文）。这使我们能够通过徽标清晰地展示这一点，并被列在 Matter 网站上。对于新的 Home Assistant 用户来说，这有助于建立信心，让他们知道这是一种受支持的使用 Matter 的方式。同样，对于不太了解 Home Assistant 的品牌来说，这些参考信息可能会出人意料地有帮助，我们的目标是让更多品牌在开发时以 Home Assistant 为目标。获得认证的另一个便利之处是，可以更多地参与新设备和 SDK 版本的预测试，这将有助于后续的开发。

### 为什么是两项认证（以及服务器附加组件）

<p class="img"><img src='/home-assistant/images/blog/2025-03-matter-certification/ohf-matter.png' alt="Open Home Foundation Matter Server is certified"/>乐趣太多，所以我们做了两次</p>

如果你对我们为什么同时认证 Home Assistant 和 Open Home Foundation Matter Server 感到困惑，这有几个法律/程序上的原因，但也带来了一些实用的好处。我们将服务器作为独立组件进行认证，以便任何项目都可以使用它。每个使用它的项目（包括 Home Assistant）都必须经过认证流程，确认其将经过认证的组件作为"用户界面组件"使用。Open Home Foundation Matter Server 的认证意味着它能与其他 Matter 设备正确连接和通信，而 Home Assistant 的认证则关乎能够展示 Matter 商标。

这种分离很重要，因为这意味着我们不需要在每次更新 Home Assistant 时都重新认证。这样，我们可以在软件和认证两个层面上将 Matter 相关的后端保持隔离。这也是为什么我们需要继续将 Open Home Foundation Matter Server 作为附加组件提供，而不能将其内置到 [Home Assistant Core](/home-assistant/installation/#about-installation-methods) 中。

## 认证之路

获得 Matter 认证并非易事。当我们开始认证时，整个流程是为测试和认证设备而设计的，而不是为 Matter 控制器，更不用说完全基于软件（且开源）的控制器了。我们选择与 [Resillion](https://www.resillion.com/services/conformance-interoperability/wireless-product-testing/matter-certification/) 合作进行认证。他们是一家位于比利时的测试与认证机构，在认证 Matter 产品方面拥有丰富经验。他们执行正式测试并将结果提交给 CSA。我们共同合作编写了数千行测试脚本，确保尽可能多的测试用例实现自动化。

<p class="img"><img src='/home-assistant/images/blog/2025-03-matter-certification/lab.jpg' alt="Marcel van der Veldt at the Resillion lab"/>我参观 Resillion 实验室时，自带了实验服</p>

我们非常感谢 Resillion 接受这一挑战。我们不仅是他们认证的首个控制器，还涵盖了 Matter 1.3 规范中的所有设备类型。这对所有参与者来说都是一项巨大的工程，但现在这些测试脚本已经存在，每个新版本只需少量更新；我们可以在需要重新认证时随时复用它们。

<div class="alert">
    <p>"在 Resillion，我们大力支持互联家庭技术中的互操作性，并通过保证、安全和创新来帮助这项技术为每个人服务。对我们来说，这不仅是为 Home Assistant 开源项目做出贡献的绝佳方式，作为在自己家中运行 HA 活跃实例的项目爱好者，我们也借此升级了自己的 Home Assistant 实例并加入了 Matter。</p>
    <p>"开发一个利用完整 Matter 1.3 功能集的控制器，为推进 HA 和 Matter 提供了绝佳机会，我们期待支持所开发的代码库，并为开放的智能家居做出进一步贡献。"</p>
    <em style="text-align: right; display: block;">- Jan Claes，Resillion 测试服务主管 - C&I Global</em>
</div>

这是又一个只有依靠用户订阅 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）的支持才可能实现的例子。认证对任何其他开源项目来说都非常困难，但我们既有资金打造出色的服务器，也有资金支付所需的测试费用。现在这个开源实现已经存在，任何想要添加 Matter 支持的项目都可以使用。

## 未来 Matters

在我们持续改进 Matter 实现的同时，Matter 标准本身也在不断演进。尽管它在过去一年取得了进展，但仍有挑战需要克服。Matter 完全构建在 IPv6 之上，而它的推广正暴露出当今网络硬件对 IPv6 支持的糟糕状况。此外，由于它是一个复杂的标准，向普通用户解释 Thread 和 Fabric 等概念可能比较困难，但希望未来用户无需成为专家，也能在家中充分利用 Matter。

有人可能称 Matter 为取代所有其他标准的智能家居标准，但我们相信多种标准都有存在的空间，每种标准都能提供其独特的优势。我们专注于为所有本地智能家居标准提供最高水平的支持（[认证其他标准已列入我们的路线图](/home-assistant/blog/2024/11/15/roadmap-2024h2/#open-protocols)），并确保它们在未来很长时间内都能正常工作，这对消费者的选择和可持续性都大有裨益。

随着 Home Assistant 的成长并迈出认证等重要步伐，我们在行业中获得的公信力也越来越多——这是一个良性循环，帮助我们和 Open Home 项目持续改进。感谢你的支持，帮助我们实现这一切 🙏。

**立即体验 Home Assistant 中的 Matter：**
[<img src='https://my.home-assistant.io/badges/config_flow_start.svg' style='border: 0;box-shadow: none;' alt="!Open your Home Assistant instance and show the dashboard of an add-on.">](https://my.home-assistant.io/redirect/config_flow_start?domain=matter)
