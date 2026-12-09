---
layout: post
title: "Happy 12th Birthday, Home Assistant!"
description: "今年我们将分享一些来自社区的故事，以及一些关于我们成长的数据。"
date: 2025-09-17 00:00:01
date_formatted: "September 17, 2025"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Missy Quarry
comments: true
categories: Announcements
og_image: /images/blog/2025-09-12th-anniversary/art.webp
---
<img src='/home-assistant/images/blog/2025-09-12th-anniversary/art.webp' style='border: 0;box-shadow: none;' alt="Home Assistant 12th Anniversary">

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/home-assistant/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时 HACS 的情况。
{% endnote %}

每年九月，我们都会庆祝 Home Assistant 在 2013 年第一个 PR 的周年纪念——在我们 12 岁生日之际，我们将再次全力聚焦社区。上个月，我们征集了 Home Assistant 如何帮助你的故事，今天我们将展示我们最喜欢的作品！我们还将回顾过去一年项目中所有令人惊叹的里程碑，这要归功于大家的贡献，同时也会介绍社区即将迎来的新事物。<!--more-->

## 这是一项集体努力

当我（Missy Quarry）于 2024 年 2 月加入担任社区与社交媒体经理时，我对像 Home Assistant 这样规模的开源项目如何管理社区还很陌生。在过去的 18 个月里，我看到了来自各行各业的 Home Assistant 社区成员——无论是 DIY 爱好者，还是只想在家中做些小改进的人——都以自己的方式做出贡献。通过分享你们的故事并激励他人，你们帮助了这个项目成长。在我们的 12 岁生日之际，我想庆祝这些贡献，无论其规模或复杂程度如何。😌

在开始庆祝你们所有精彩的贡献以及它们如何塑造 Open Home Foundation 管理的项目之前，我有几份生日礼物要送给你们。🎁

首先，我很高兴与大家分享我们的[新社区网站](/home-assistant/community)！目前，它只是一个可以轻松查找社区信息的简单中心，但我们预计在未来几个月（左右）会不断演进。你可以在上面找到我们官方社区平台的链接、活动信息以及聚会的详情，包括作为主办方如何报销某些费用。未来，我还希望加入我们所知的各地区域社区的链接，并展示更多我今天分享的这类故事。

*觉得这个新页面缺少了什么吗？[告诉我](mailto:community@openhomefoundation.org)！*

接下来，我们一直在努力在更开放的环境中进行开发。去年九月，我重新设计了 Discord 服务器，并将*开发者*分类设为需要角色才能访问。这使得在开放环境下开发变得更加困难，因为频道被角色隐藏了，所以我们要做出改变。

从本周起，开发者分类对所有成员**只读**。想一窥 Home Assistant 的未来吗？前往 [#projects 频道](https://discord.com/channels/330944238910963714/1346914401508392980)，看看贡献者们在讨论什么！想加入并贡献你的反馈或技能吗？我为该频道创建了[一个信息帖](https://discord.com/channels/330944238910963714/1346952081881436331)，说明如何为自己分配 Developer 或 Designer 角色，从而解锁在帖子中发言的能力。

现在让我们来看看那些提交的故事吧……🤩

## 幸福美满

在我看来，Home Assistant 最棒的地方在于它的灵活性——你可以将如此广泛的设备集成进来，并利用它们的数据打造独一无二的居家体验。这正是我想听听你们——社区成员们——如何在自己的家中使用它来造福自己的原因。以下是我最喜欢的几个提交的故事——希望其中之一能启发你的下一个项目。✨

- [一项提升"家庭认可度"的咖啡自动化](https://jordan.roher.me/projects/home-automation/)。☕️ Jordan 制作了一个早晨自动化，避免咖啡研磨机磨掉他早晨的好心情。

- u/katschung 通过[创建一个复古游戏风格的平面图仪表盘](https://www.reddit.com/r/homeassistant/comments/1hrkku1/pokemon_style_floorplan/)，帮助女朋友完全接受了 Home Assistant。🕹️

- Sythsaz 使用 Home Assistant 确保他们的狗狗按时进食。🐾 "*我做到了让狗粮自动给兽医发邮件，然后把邮件回复放到我的日历上，这样我就知道一袋狗粮能吃多久，还会把收据存到 Google Drive。*"

- 受 [PowerDisplayESPHome](https://github.com/johannyren/PowerDisplayESPHome/tree/main) 启发，JannickBlmndl [制作了一个 LED 矩阵](https://gitlab.com/JannickBlmndl/ESPHome-Dynamic-Prices-LEDMatrix)，通过能源灵活性帮助他们的家庭更加可持续。它显示来自其能源供应商的实时电价。📊

- 澳大利亚墨尔本的 [Tano Spirits](https://www.youtube.com/@TanoSpirits) 受新加坡一家小型酿酒公司的启发，使用 Home Assistant 自动化他们的日本烧酒酿酒厂。🍻

- 几年前，HillPhantom 发现 Home Assistant 对他来说还不够成熟。但在过去一年里，他已将 Ollama 与他的 Home Assistant Voice Preview Edition 配合使用，并一直在编写关于如何在 Home Assistant 中制作自己的[毫米波雷达传感器](https://www.youtube.com/watch?v=Gb-4l93st8A)的指南。👋🏻

- 在短短几周内，Pieter van Kampen 最近将 190 个支持语音控制的设备和来自他 KNX 家庭的 1200 多个活跃实体集成进来，创建了 30 多个自动化，涵盖从修剪草坪到根据太阳位置和强度控制窗帘的一切。🪟

- MB 在儿子出现睡眠问题后，使用 Zigbee 按钮帮助为儿子的医生收集数据。这为医生开始探究病因提供了极好的参考，他们甚至在进一步评估期间远程使用了该系统。📈

- Graham Hosking（在我们之前）将自动化提升到了另一个层次，推出了他的 [AI Automation Suggester](https://github.com/ITSpecialist111/ai_automation_suggester) 和 [Automation Inspector](https://github.com/ITSpecialist111/Automation-Inspector)。它通过帮助想出新颖巧妙的自动化来减轻你大脑的负担！🤖

- Wessam Lauf 在让他的设置运行起来后，一头扎进了 Home Assistant 这个兔子洞。受 Graphite 主题的启发，经过一些 LLM 氛围编程，他为自己的专属主题 [Frosted Glass](https://github.com/wessamlauf/homeassistant-frosted-glass-themes) 编写了一个模板——现已在 [HACS](https://www.hacs.xyz/) 中可用。🎨

- 我们中有太多人会把家拟人化，当五样东西在同一天坏掉时对它说"冷静点"。Biofects 认真对待这一点，为他的家创建了这个 [Home Assistant 头像](https://streamable.com/hnoc63)（附赠一个噩梦般的[第一版](https://streamable.com/xah2va)）。🫣

## 开发者！👏🏻 开发者！👏🏻 开发者！👏🏻

诚然，我们的社区不仅仅是开发者。但如果没有一个充满活力且活跃的开发者社区，我们也不会成为 GitHub 上[最大的开源项目](https://github.blog/news-insights/octoverse/octoverse-2024/)。这艘大船之所以能航行，很大程度上归功于他们的贡献，我们真心感谢他们的所有努力。

这就是为什么当基金会开放新职位时，我们热衷于面试社区成员。我们聘用了像 [Joostlek](https://github.com/joostlek)（设计了新的[集成质量量表](https://developers.home-assistant.io/docs/core/integration-quality-scale/)并帮助将新集成引入 Core）、[Timo](https://github.com/TimoPtr)（我们的第一位 Android 开发者，专注于[打磨 Android 应用](/home-assistant/blog/2025/07/23/companion-app-for-android/)）和 [Maxim](https://github.com/maximmaxim345)（一位来自 Music Assistant 社区的优秀开发者，同时参与 Music Assistant 和 ESPHome 的开发，也是我们团队最新的成员之一）这样的社区成员。他们的贡献帮助塑造了这里的运作方式，但正是他们作为社区成员的贡献为他们加入基金会铺平了道路。这些只是基金会*众多*新员工中曾是活跃社区成员的少数几位。

（你最近有没有查看我们的[招聘页面](https://jobs.ashbyhq.com/openhomefoundation/)，看看有哪些职位开放？👀）

凭借我们的贡献者社区以及与 Nabu Casa 在硬件设计上的合作，我们成功推出了几款新硬件。[Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 引入了来自世界各地的语言专家，帮助确保我们的语言覆盖是业内最健全的。多亏了贡献者，我们支持希腊语、冰岛语，以及最近的爱尔兰盖尔语等语言！😎 我们还有社区贡献者帮助确保 Home Assistant [Connect ZWA-2](/home-assistant/connect/zwa-2/) 为上个月的发布做好准备。真诚地说，我们对你们在这些领域的支持和努力感激不尽。

以下是一些来自我们 GitHub 贡献者的有趣数据（[Core 仓库的提交](https://github.com/home-assistant/core/graphs/contributors?from=9%2F9%2F2023)）：

- 过去 12 个月（9 月至 8 月）- 14,385
- 之前 12 个月 - 14,503

特别祝贺 [bdraco](https://github.com/bdraco)，就在上周，他超越了 [balloob](https://github.com/balloob)（Home Assistant 创始人），成为提交次数最多的贡献者！

<div class="contain nb">
    <img src="/home-assistant/images/blog/2025-09-12th-anniversary/contributors.webp" alt="Top 8 contributors of all time for home-assistant/core" style="width:100%;max-width:700px;">
    home-assistant/core 历史上排名前 8 的贡献者👏🏻
</div>

这只是维护 Home Assistant 所付出的大量辛勤工作的一个小小缩影——我们拥有的仓库远不止 Core，每一份贡献都弥足珍贵。

来自提交的社区故事中值得特别一提的开发者——我不能漏掉 Joostlek 的（玩笑）提交。🤣

- 我们自己的开发者关系负责人（他自己的说法），Joost Lekkerkerker 说，Home Assistant 帮助他不至于流落街头。他刚刚推出了[他的新博客](https://joostlek.dev/what-is-a-smart-home/)，谈论他对智能家居的愿景，以及他在看到我的一些路灯使用经历后，如何决定不购买 Tuya Wi-Fi 灯。

## 我们由衷的感激

社区是我们所做一切的核心，也是 Home Assistant 的心脏。我们之所以蓬勃发展，是因为你们的关心，并贡献宝贵的时间来支持我们共同的成功。无论你是因为想要远离大型科技公司、获得更多隐私而找到我们的平台，还是被集成到单一应用中的众多选择所吸引，抑或是需要某种东西来追踪你的可持续发展努力——你们每天都在支持我们的价值观。感谢你们选择我们，也感谢你们为支持基金会和我们维护的项目所做的一切。

特别感谢所有 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）订阅者，以及所有购买过我们官方 Home Assistant 硬件的人。这些支持着 Home Assistant（以及 ESPHome、Music Assistant 等等）的全职开发，也是确保这些项目不断获得酷炫新功能的最简单方式！

我们还有更多东西即将推出。在不久的将来，我们计划宣布一家新的周边商店 👕。明年上半年，我将公布 Home Assistant Community Day 2026 的举办时间。我们已经在与 Nabu Casa 合作准备下一个激动人心的硬件发布（暂不剧透……目前）。这还不包括我们计划参加的行业活动、State of the Open Home 等等。我很高兴在接下来的 12 个月里带大家踏上我们已经在努力的旅程，我也一直期待着又一年精彩的贡献。😌

<script>
    if (!document.cookie.split('; ').find(row => row.startsWith('12th-blog-confetti='))) {
        const d = new Date();
        d.setTime(d.getTime() + (24*60*60*1000)); // Once a day only
        let expires = "expires="+ d.toUTCString();
        document.cookie = "12th-blog-confetti=1;" + expires + ";path=/";

        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
        script.onload = () => {
            // launch confetti. Full screen, bottom anchor
            confetti({ particleCount: 500, gravity: 1, spread: 120, scalar: 1.5, startVelocity: 150, ticks: 200, angle: 90, origin: { y: 1.4, x: 0.5 }});
        };
        document.head.appendChild(script);
    }
</script>
