---
layout: post
title: "FireAvert joins Works with Home Assistant"
description: "Meet FireAvert: the first fire-safety stove and appliance shutoffs to join Works with Home Assistant. Locally controlled, cloud-free, and built to protect."
date: 2026-07-28 00:00:01
date_formatted: "July 28, 2026"
author: Miranda Bishop
comments: true
categories:
  - Works-with-Home-Assistant
og_image: /images/blog/2026-07-fireavert/art.webp
---
<img src="/images/blog/2026-07-fireavert/art.webp" alt="FireAvert joins Works with Home Assistant" style="border: 0;box-shadow: none;">

敲响警钟吧，因为 Works with Home Assistant 迎来了我们最新的合作伙伴：<a href="https://fireavert.com/" target="_blank" rel="noopener">FireAvert</a>！🎉 作为消防安全领域的专家，FireAvert 的使命是保护您和您的家免受危险。他们为该项目带来了首批燃气和电器自动断电装置，随之而来的还有满满的安全感。<!--more-->

## 有烟的地方，就有 FireAvert

正如前消防员 Peter Thorpe 深知的那样，一时的疏忽就可能让厨房陷入火海。在近二十年的服役生涯中目睹同样的惨剧一再上演后，他明白必须做点什么。于是他创立了 FireAvert，首款产品是适用于电灶的 Auto Stove Shutoff。

早在 <a href="https://www.youtube.com/watch?v=-g9Xt_IYACU" target="_blank" rel="noopener">FireAvert 的路演</a> 引起 <a href="https://www.sharktankblog.com/business/fireavert/" target="_blank" rel="noopener">Shark Tank</a> 关注之前，这款设备就已经声名鹊起，而且理由充分。人们常说无风不起浪，但多年的职业经验告诉 Thorpe，在厨房里，事实并非总是如此。在火焰真正燃起之前，烟雾可能早已积聚——而这正是 FireAvert 断电装置发挥作用的时间窗口。通过监听标准的烟雾报警器，该设备会在警报响起时自动切断炉灶电源——在火势蔓延之前就从源头切断热量。

<div class="alert">
<p>"很高兴看到 FireAvert 加入 Home Assistant 社区。智能家居不应仅仅是便利——它们还应帮助家庭变得更安全。这正是生态系统所需要的创新。"</p>
<em style="text-align: right; display: block;">- Chasen Tolbert，FireAvert</em>
</div>

自创立以来，FireAvert 的产品线已扩展至燃气灶和小型电器断电装置（比如微波炉、空气炸锅、电热盘），因此无论您厨房里最容易被遗忘开启的是什么，都有对应的断电装置。而且随着 Z-Wave 版本的推出，将这份保护直接融入您的 Home Assistant 设置变得前所未有的简单。

## 同频共振

加入该项目的 FireAvert 断电装置采用 [Z-Wave](/integrations/zwave_js/) 技术。为不熟悉的读者简单介绍一下：Z-Wave 是一种开放的智能家居协议，允许您的设备跨品牌相互通信，而不会将您锁定在单一生态系统中。它还是一种网状网络，每个设备都为其他设备中继信号，从而扩大覆盖范围，增强您家中的连接。

虽然 Z-Wave 并非 FireAvert 最初产品线的一部分，但从那时起，我们很高兴看到该公司通过生产采用开放标准的断电装置，并通过 <a href="https://z-wavealliance.org/" target="_blank" rel="noopener">Z-Wave Alliance</a> 认证，将本地控制作为优先事项。我们于 2025 年在圣地亚哥的一次联盟会议上首次见到 FireAvert 团队，从一开始就显而易见，我们志同道合：都致力于打造无需云端即可保护家庭安全的开放、可互操作的智能家居技术。

<p class='img'><img src="/images/blog/2026-07-fireavert/image2.webp" alt="FireAvert automatic shutoffs for electric and gas stoves">
FireAvert 电灶和燃气灶自动断电装置
</p>

## 固若金汤

需要注意的是，FireAvert 的断电装置并非完全依赖 Z-Wave 来完成工作，即使您的网络完全中断，它们也会继续保护您的厨房。这种安全保障对任何人来说都令人安心，对于需要照顾他人或家中有年迈亲属的人来说更是如此。

同样，FireAvert 的断电装置不依赖电池运行：只需将炉灶或小型电器插入断电装置，再将装置插入墙壁插座即可——一切就绪。只要您的电器有电，断电装置就在值守。FireAvert 在关键之处为这种可靠性提供保障：所有四款设备均享有终身保修，并经过 CSA 和 UL 标准的独立测试——确认硬件符合严格且公认的电气安全要求。

## 设备

与 Works with Home Assistant 项目认证的每款设备一样，FireAvert 的断电装置也经过了我们内部团队的严格测试，以确保符合我们在本地控制和隐私方面的核心要求。

看看哪些设备达到了标准：

{% include integrations/device_list.html brand="fireavert" %}

但这不仅仅是把设备加进列表——我们的社区是我们一切工作的引擎，通过加入社区，FireAvert 承诺提供长期支持，确保其设备在您的设置中持续顺畅运行。

## 壮大队伍

虽然项目中已经有经过认证的供水断水装置，但炉灶断电装置尚属首次，为 Home Assistant 用户带来了全新的安全技术类别。这正是我们乐于看到的那种创新：为我们的社区提供更多方式，让他们按照自己的意愿管理智能家居。

这种扩展是 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a>——Works with Home Assistant 项目的运营方——的核心理念：让智能家居保持本地化、私密和安全。如果您希望看到更多像 FireAvert 这样专注于安全的合作伙伴加入该项目，请考虑订阅 [Home Assistant Link](/cloud/)（前身为 Home Assistant Cloud）或购买官方硬件，例如 [Home Assistant Connect ZWA-2](/connect/zwa-2/)。每一份支持都有助于我们为所有人扩展和维护该项目 ⚒️。

## 整装待发，随时响应

为保护社区而生，FireAvert 与我们的社区是天作之合。我们非常高兴他们加入行列，也很期待 Home Assistant 用户能够为他们的智能家居，以及生活在其中的家人和宠物增添又一道防线。前往我们的 <a href="https://works-with.home-assistant.io/certified-products/" target="_blank" rel="noopener">认证设备列表</a>，探索保护您家庭安全的全部设备。

## 常见问题

问：如果我有一款设备未列入 Works with Home Assistant，这是否意味着它不受支持？

答：不！这只意味着它尚未经过我们团队的测试流程，或者不符合该项目的要求。它可能运行良好，只是会在稍后被加入测试流程，或者它可能通过我们目前在该项目中未测试的其他连接类型工作。

问：那么，Works with 项目的意义何在？

答：它突出展示了我们已知与 Home Assistant 配合良好的设备，以及承诺长期为这些设备提供支持的品牌。认证协议规定，设备必须具备您在 Home Assistant 中所期望的功能，无需云端即可在本地运行，并且将长期保持这一状态。

问：这些设备是如何测试的？

答：此列表中的所有设备均使用标准的 Home Assistant Green Hub 进行测试，以 Home Assistant Connect ZWA-2 作为 Z-Wave 适配器，并使用我们的 Z-Wave 集成。如果您使用其他集线器/适配器/集成也没有问题，但我们以这些设备为测试基准，因为它们是我们团队在生态系统内进行认证的最有效方式。

问：你们会向该项目添加更多 FireAvert 设备吗？

答：为什么不呢！我们非常高兴能与 FireAvert 团队建立紧密的合作关系，共同推进即将发布的产品，或添加此处尚未列出的其他产品。
