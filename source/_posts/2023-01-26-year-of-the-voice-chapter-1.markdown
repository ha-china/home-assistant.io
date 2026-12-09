---
layout: post
title: "Year of the Voice - Chapter 1: Assist"
description: "Assist 是 Home Assistant 的新功能，可处理您的所有对话。"
date: 2023-01-26 00:00:00
date_formatted: "January 26, 2023"
author: Paulus Schoutsen
comments: true
categories: Assist
og_image: /images/blog/2023-01-26-year-of-the-voice-chapter-1/social.png
---
今年是 Home Assistant 的[语音之年](https://www.home-assistant.io/blog/2022/12/20/year-of-voice/)。我们在 2023 年的目标是让用户能够用自己的语言控制 Home Assistant。今天，2023 年刚过一个月，我们开启了第一章。

在 Home Assistant，我们相信技术是用来玩的，项目应该尽快可用。然后我们可以与社区一起迭代和完善。因此，今天我们为 22 种语言提供了与 Home Assistant 交互的基础体验。哦，我们还发布了一些在此过程中精心准备的有趣内容。

_要观看这篇博文的视频演示（包括现场演示），请查看[我们直播的录像](https://www.youtube.com/live/ixgNT3RETPg)。_

## 意图

语音助手的核心是能够理解口语句子所表达的意图。用户想要做什么？为了提取这些意图，我们创建了自己的模板句子匹配格式和意图识别器，名为 [Hassil](https://github.com/home-assistant/hassil)。

这一新格式被我们新的 [Home Assistant Intents](https://github.com/home-assistant/intents) 项目所使用。该项目的目标是收集各种可能语言的家居自动化句子。自一个月前启动以来，已有 112 人参与贡献。该项目现已支持 [22 种语言，另有 14 种正在进行中](https://ohf-voice.github.io/intents/)。

## Assist

我们为 Home Assistant 添加了一项新功能：<img src='/home-assistant/images/assist/assist-icon.svg' alt='Assist icon' style='height: 32px' class='no-shadow'> Assist。它允许用户使用自然语言来控制 Home Assistant。它由 Hassil 和来自 Home Assistant Intents 项目的句子驱动。

<!--more-->

我们希望 Assist 尽可能让更多人使用。为此，我们让它无需额外硬件即可工作——只需更新到 Home Assistant 2023.2，你就可以开始了！通过智能算法与纯粹蛮力（我们收集了大量句子）的结合，我们已经能够打造出一个适用于大多数常见句子的系统。未来可能会以可选功能的形式支持更强大的、由 AI 驱动的意图识别器。

Assist 在 Home Assistant 2023.2 版本中默认启用。点击仪表盘右上角的新 Assist 图标 <img src='/home-assistant/images/assist/assist-icon.svg' alt='Assist icon' style='height: 32px' class='no-shadow'> 即可使用。

[Assist 文档。](https://www.home-assistant.io/voice_control/)

<img src="/home-assistant/images/blog/2023-01-26-year-of-the-voice-chapter-1/assist-dialog.png" alt="Screenshot of the Assist dialog" class='no-shadow' />

## Android Wear 上的 Assist

我们希望让使用 Assist 尽可能简单。为了让 Android 用户也能享受这一便利，我们在 Android Wear 应用中添加了一个新的磁贴。从表盘轻轻一滑，即可显示 Assist 按钮，让你发送语音命令。

[Android Wear 上的 Assist 文档。](https://www.home-assistant.io/voice_control/android/)

_该磁贴已在 [Home Assistant Companion for Android 2023.1.1](https://play.google.com/store/apps/details?id=io.homeassistant.companion.android&pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1&pcampaignid=pcampaignidMKT-Other-global-all-co-prtnr-py-PartBadge-Mar2515-1) 中可用。_

<lite-youtube videoid="Dr_ZCbt8w5k" videotitle="Assist on Android Wear"></lite-youtube>

## 通过 Siri 和 Apple 快捷指令使用 Assist

对于 Apple 设备，我们通过与 Siri 集成，打造了完全免提的体验。这由一个名为 Assist 的新 Apple 快捷指令操作驱动，它是 Home Assistant 应用的一部分。此快捷指令操作也可以从 Mac 任务栏、iPhone 主屏幕或 Apple Watch 表盘复杂功能手动触发。我们准备了两个现成的快捷指令，用户可以从文档中一键导入，即可解锁这些功能。

[通过 Siri 和 Apple 快捷指令使用 Assist 的文档。](https://www.home-assistant.io/voice_control/apple/)

_Assist 快捷指令已在 [Home Assistant Companion for iOS 2023.2](https://apps.apple.com/us/app/home-assistant/id1099568401?itsct=apps_box_badge&itscg=30200) 中可用。Mac 版本正在等待审核。_

<lite-youtube videoid="sQ7X7jz1SrA" videotitle="Assist on Apple HomePod"></lite-youtube>

## 自定义句子

在 Home Assistant，我们相信每个家都是独一无二的，并且[技术应该适应你，而不是相反。](https://www.home-assistant.io/blog/2016/01/19/perfect-home-automation/)因此，我们将 Home Assistant 架构为允许用户广泛地自定义他们的体验。我们的 Assist 功能也不例外。

- 你是《权力的游戏》的粉丝，想让每个回复都是"hodor"吗？
- 想通过说"Hocus pocus living room"来打开房间的灯吗？
- 想用自定义句子触发你的派对模式脚本吗？

Assist 支持自定义句子、回复和意图，让你能够实现以上所有需求，甚至更多。我们设计的自定义句子格式可以方便地与社区分享。

请阅读[文档](https://www.home-assistant.io/voice_control/custom_sentences)了解如何入门。

_在未来的版本中，我们计划添加一个用于自定义和导入句子的用户界面。_

## 自定义 Assist 引擎

默认情况下，Assist 由我们自己的意图识别器驱动。它是本地的，但仅限于控制设备。也许你希望能够进行更广泛的查询，或者你正在寻找一个会编造回复并把它当作事实呈现的对话式 AI。对于这些情况，Assist 功能支持[更换其引擎](https://developers.home-assistant.io/docs/core/conversation/custom_agent)，以处理所有 Assist 交互。

Home Assistant 2023.2 版本包含两个可供启用的替代 Assist 引擎：Google Assistant 和 OpenAI GPT-3。

如果你已将 Home Assistant 实例连接到 Google Assistant，Google Assistant Assist 引擎就能够控制你的设备。

所有与 Assist 交互的方式都可以使用，因为它们并不依赖于所使用的 Assist 引擎。所以，如果你一直想在 HomePod 上使用 Google Assistant，现在可以了 🤭

<lite-youtube videoid="orgTMVy0TrI" videotitle="Google Assistant on Apple HomePod"></lite-youtube>

OpenAI GPT-3 Assist 引擎将使用 GPT-3（臭名昭著的 ChatGPT 的兄弟）处理你的所有交互。它无法控制你的家，也无法[帮助你实现家居自动化](/home-assistant/blog/2023/01/23/help-others-leave-ai-at-the-dor/)。你问它的任何内容可能正确，也可能不正确。但它可能很有趣！

_在未来的版本中，我们计划支持配置多个 Assist 引擎来处理交互。_

## 接下来是什么

在语音之年 - 第一章中，我们专注于将意图识别构建到 Home Assistant 中，同时依靠 Google 和 Apple 来完成困难的部分（语音识别）。这让我们能够以最快的速度向社区提供可以玩的东西。

我们将继续为所有语言收集家居自动化句子（[任何人都可以帮忙！](https://developers.home-assistant.io/docs/voice/intent-recognition/)）。更新将包含在 Home Assistant 的每个主要版本中。

我们的下一步是将语音转文字和文字转语音与 Assist 集成。我们还没有确定的时间表。敬请期待！
## 致谢

很多人付出了巨大努力才使上述一切成为可能。

**技术：**
[Mike Hansen](https://github.com/synesthesiam)、[Paulus Schoutsen](https://github.com/balloob)、[Daniel Shokouhi](https://github.com/dshokouhi)、[Zac West](https://github.com/zacwest)、[Rosemary Orchard](https://github.com/rosemaryorchard)、[Tronikos](https://github.com/tronikos)

**语言负责人：**
[@AalianKhan](https://github.com/AalianKhan)、[@Ahmed-farag36](https://github.com/Ahmed-farag36)、[@alpdmrel](https://github.com/alpdmrel)、[@arunshekher](https://github.com/arunshekher)、[@auanasgheps](https://github.com/auanasgheps)、[@benjaminlecouteux](https://github.com/benjaminlecouteux)、[@bluefoxlee](https://github.com/bluefoxlee)、[@cibernox](https://github.com/cibernox)、[@cvladan](https://github.com/cvladan)、[@davefx](https://github.com/davefx)、[@dinhchinh82](https://github.com/dinhchinh82)、[@dsimop](https://github.com/dsimop)、[@duhow](https://github.com/duhow)、[@easterapps](https://github.com/easterapps)、[@ErnestStaug](https://github.com/ErnestStaug)、[@fadamsen](https://github.com/fadamsen)、[@flexy2dd](https://github.com/flexy2dd)、[@gabimarchidan](https://github.com/gabimarchidan)、[@haim-b](https://github.com/haim-b)、[@halecivo](https://github.com/halecivo)、[@HepoH3](https://github.com/HepoH3)、[@hertzg](https://github.com/hertzg)、[@hristo-atanasov](https://github.com/hristo-atanasov)、[@huusissa](https://github.com/huusissa)、[@joaorgoncalves](https://github.com/joaorgoncalves)、[@larsdunemark](https://github.com/larsdunemark)、[@leranp](https://github.com/leranp)、[@LubosKadasi](https://github.com/LubosKadasi)、[@makstech](https://github.com/makstech)、[@mojikosu](https://github.com/mojikosu)、[@MTrab](https://github.com/MTrab)、[@nagyrobi](https://github.com/nagyrobi)、[@schizza](https://github.com/schizza)、[@Scorpoon](https://github.com/Scorpoon)、[@skynetua](https://github.com/skynetua)、[@spuljko](https://github.com/spuljko)、[@tetele](https://github.com/tetele)、[@TheFes](https://github.com/TheFes)、[@Uriziel01](https://github.com/Uriziel01)、[@xraver](https://github.com/xraver)、[@zubir2k](https://github.com/zubir2k)

**语音社区：**
[@Alexivia](https://github.com/Alexivia)、[@Atalonica](https://github.com/Atalonica)、[@AwesomeGuy000](https://github.com/AwesomeGuy000)、[@BossNeo](https://github.com/BossNeo)、[@CedricFinance](https://github.com/CedricFinance)、[@Davidsoff](https://github.com/Davidsoff)、[@EmilZackrisson](https://github.com/EmilZackrisson)、[@FragMenthor](https://github.com/FragMenthor)、[@InfiniteBed](https://github.com/InfiniteBed)、[@Kalma-House](https://github.com/Kalma-House)、[@Licmeth](https://github.com/Licmeth)、[@Marlo461](https://github.com/Marlo461)、[@N3rdix](https://github.com/N3rdix)、[@Nismonx](https://github.com/Nismonx)、[@Robin-St](https://github.com/Robin-St)、[@TaQuangTien](https://github.com/TaQuangTien)、[@ThomDietrich](https://github.com/ThomDietrich)、[@TomaszPilch](https://github.com/TomaszPilch)、[@Wojciechgc](https://github.com/Wojciechgc)、[@alessandroias](https://github.com/alessandroias)、[@bemble](https://github.com/bemble)、[@berendhaan](https://github.com/berendhaan)、[@dejan2101](https://github.com/dejan2101)、[@dependabot[@bot]](https://github.com/dependabot[@bot])、[@dobromir-hristov](https://github.com/dobromir-hristov)、[@frenck](https://github.com/frenck)、[@hugovsky](https://github.com/hugovsky)、[@iddiek](https://github.com/iddiek)、[@jfisbein](https://github.com/jfisbein)、[@jharrvis](https://github.com/jharrvis)、[@jorclaret](https://github.com/jorclaret)、[@kamildoleglo](https://github.com/kamildoleglo)、[@kblin](https://github.com/kblin)、[@khymmera](https://github.com/khymmera)、[@kroimon](https://github.com/kroimon)、[@lellky](https://github.com/lellky)、[@ludeeus](https://github.com/ludeeus)、[@lukahra](https://github.com/lukahra)、[@lunmay](https://github.com/lunmay)、[@mardito](https://github.com/mardito)、[@martindybal](https://github.com/martindybal)、[@mib1185](https://github.com/mib1185)、[@michaelmior](https://github.com/michaelmior)、[@orrc](https://github.com/orrc)、[@pckahrs](https://github.com/pckahrs)、[@piitaya](https://github.com/piitaya)、[@pmentis](https://github.com/pmentis)、[@poltalashka](https://github.com/poltalashka)、[@rPonuganti](https://github.com/rPonuganti)、[@rechin304](https://github.com/rechin304)、[@relust](https://github.com/relust)、[@rickydg](https://github.com/rickydg)、[@rpochot](https://github.com/rpochot)、[@rrakso](https://github.com/rrakso)、[@rumbu13](https://github.com/rumbu13)、[@sanyatuning](https://github.com/sanyatuning)、[@tasmin](https://github.com/tasmin)、[@thecode](https://github.com/thecode)、[@waltlillyman](https://github.com/waltlillyman)、[@witold-gren](https://github.com/witold-gren)、[@x15pa3ck15x](https://github.com/x15pa3ck15x)、[@yuvalabou](https://github.com/yuvalabou)
