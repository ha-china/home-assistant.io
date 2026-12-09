---
layout: post
title: "200万家庭的强大力量：2025年开放之家现状"
description: "我们庆祝2025年最精彩的时刻，致敬社区，并展望未来的发展。"
date: 2025-04-16 00:00:01
date_formatted: "April 16, 2025"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Paulus Schoutsen
comments: true
categories: 
  - Announcements
  - State-of-the-Open-Home
og_image: /images/blog/2025-04-SOTOH/art.jpg
---
<lite-youtube videoid="o4Vctz1_KYE" videotitle="State of the Open Home 2025"></lite-youtube>

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/home-assistant/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时 HACS 的情况。
{% endnote %}

State of the Open Home 2025 已经落下帷幕，非常感谢所有观看直播的朋友们！如果你错过了，请[观看录像](https://www.youtube.com/live/o4Vctz1_KYE?si=U7oCoNE0TLsWoUX8&t=601)，这是一场制作精良的节目，绝对是了解全部内容的最佳方式。对于那些更愿意阅读所有更新和公告的朋友，我们也准备了这篇博客来满足你的需求。

这是一场超过 2 小时的活动，如果你需要比这篇博客更简短的总结，以下是我的尽力而为 😅：

<div class="alert">
<b>摘要：</b>
<ul>
  <li>Home Assistant 用户数量翻倍，达到 200 万家庭</li>
  <li>Open Home Foundation 现已获得免税资格</li>
  <li>基金会已聘请 39 名全职项目人员</li>
  <li>Espressif 已向基金会捐款</li>
  <li>宣布了即将加入 Works with Home Assistant 的合作伙伴</li>
  <li>5 月 24 日将是 Home Assistant 社区日，届时将举办众多聚会</li>
  <li>Music Assistant 和 HACS 现已成为基金会项目</li>
  <li>社区调查收到了 8000 份回复，结果很有意思</li>
  <li>2025 年路线图规划了全新设备数据库的计划</li>
</ul>
</div>

欲了解所有精彩细节，请继续阅读！<!--more-->

## Open Home Foundation 一周年
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=U7oCoNE0TLsWoUX8&t=601">(00:10:10)</a></p>

State of the Open Home 是我们一年一度的机会，用于分享最新进展、庆祝社区成就，并展望 Open Home 未来的愿景。

正是在去年的 State of the Open Home 上，[我们宣布成立了 Open Home Foundation](https://www.openhomefoundation.org/blog/announcing-the-open-home-foundation/)。我将 Home Assistant 捐赠给了基金会，社区中的其他人也纷纷效仿，贡献了构成 Open Home 生态系统核心的重要项目。我们也在那时确立了使命：为隐私（你的数据属于你）、选择（无供应商锁定）和可持续性（打造经久耐用的设备）而奋斗。

基金会不仅仅是纸面上的工作——它让我们从"只是"一堆（非常庞大的）开源 GitHub 项目，转变为被视为严肃的行业参与者。我们现在被公认为同行，受邀在[CES 的 Connections 峰会](https://www.youtube.com/watch?v=VMif_tYODNU)等活动中演讲，加入[Z-Wave Alliance 董事会](/home-assistant/blog/2024/09/24/we-are-joining-the-z-wave-alliance-board/)，甚至被 [Fast Company 评为顶级创新者](https://www.fastcompany.com/91269253/consumer-electronics-most-innovative-companies-2025)——这一切都是因为我们尊重用户数据！人们一直知道我们在构建很酷的东西，但现在他们明白了我们为什么要这样做。
<p class="img"><lite-youtube videoid="q20H9qOX1Ss" videotitle="The fake promise of better Siri" videoStartAt="5750"></lite-youtube>Vergecast 谈到意识到 Home Assistant 是货真价实的产品！</p>

## 为 Open Home 提供动力
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=la1eHQWR0R3IwO2f&t=1393">(00:23:13)</a></p>

现在有 56 人全职支持 Open Home 项目及其周边社区。这些是世界上一些最大的开源项目，包括 Home Assistant、ESPHome、Z-Wave JS、Zigpy、Open Home Matter Server、我们的语音技术、应用程序等等。这些 Open Home 项目的许多创始人现在都在 Open Home Foundation 工作，将他们的业余热情转化为全职事业——我们的内部专业知识真正处于行业领先地位。支持所有这些工作需要稳定的收入来源。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/ohf-structure.jpg' alt="how we fund our projects"/></p>

Nabu Casa 在 Open Home Foundation 成立之前就已存在，在 State of the Open Home 2025 期间，Nabu Casa 的联合创始人兼 CTO [Ben Bangert](https://github.com/bbangert) 解释了它成立的原因和方式，

<div class="alert">Nabu Casa 的方法始终是关于可持续增长。通过避免初创公司模式，我们可以确保在使命和价值观上没有任何妥协的压力。这使我们能够在不引入与我们目标不一致的外部利益相关者的情况下，招聘人才并扩展公司。</div>

Nabu Casa 构建和维护让 Home Assistant 更易于使用的产品，例如 [Home Assistant Link](/home-assistant/cloud/)（前身为 Home Assistant Cloud）和[硬件](https://www.nabucasa.com/)。其利润的很大一部分继续流向 Home Assistant 等项目，但现在是通过 Open Home Foundation 来实现。Open Home Foundation 延续了 Nabu Casa 的初衷，即消除其所资助项目面临的外部压力，使它们永远不会被收购或被商业干预所破坏。

## 基金会升级

在基金会成立后的这一年里，我们采取了更多措施来保护 Open Home。我们选择瑞士作为基金会的所在地，因为它为这些项目提供了最好的保护。我们最近从瑞士协会（Verein）转变为[更具保护性的基金会（Stiftung）](https://newsletter.openhomefoundation.org/we-are-number-one/#:~:text=Important%20changes%20to%20the%20Open%20Home%20Foundation)。我们还获得了免税资格，这意味着你的支持可以发挥更大的作用。以前，所有 56 名员工都为 Nabu Casa 工作，现在所有直接从事基金会项目工作的员工都为基金会工作，进一步增强了基金会项目的独立性。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/ohf-growth.jpg' alt="Employees move from Nabu Casa to the Foundation"/>Open Home Foundation 正在成长</p>

特别感谢 [Pascal](https://github.com/pvizeli)！他在基金会的创建过程中发挥了重要作用，并在过去一年中不断完善其运作。

## 捐赠与合作
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=nnxO8H4GTtYRuMEL&t=1598">(00:26:38)</a></p>

今年，我们收到了几笔备受瞩目的捐赠，在 State of the Open Home 上，我们宣布了另一笔可观的捐赠：[Espressif](https://www.espressif.com/) 向基金会捐赠了 25,000 美元！Espressif 设计了许多为 ESPHome 提供动力的芯片。他们支持 Open Home 软件开发，以帮助推动 DIY 传感器和控制器的革命。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/ohf-supporters.jpg' alt="Commercial Partner: Nabu Casa. Donors: DuckDuckGo, Espressif. Supporters: Cloudflare, Ghost, GitHub, Lokalise, Netlify, Sentry."/>除了捐赠之外，我们还有提供出色实物支持的项目</p>

去年年底，我们收到了 [DuckDuckGo 的 25,000 美元](https://newsletter.openhomefoundation.org/the-era-of-open-voice/#:~:text=DuckDuckGo%20donates%20to%20the%20Open%20Home%20Foundation)，以表彰我们为构建更好的互联网生态系统所做的贡献。这两笔可观的捐赠对我们的工作产生了重大影响，我们非常感谢这两个相信我们使命的组织所给予的支持。我们也始终尽力支持那些我们认为对我们的工作和更广泛的 Open Home 生态系统至关重要的项目。这就是为什么今年我们开始向 [Buildroot](https://buildroot.org/sponsors.html)、[Alpine](https://opencollective.com/alpinelinux) 和 [aiohttp](https://opencollective.com/aio-libs) 提供定期捐赠。

正如我们之前所说，我们希望获得可持续的资金，而小额的间歇性捐赠无法让我们进行有效的财务规划。[Home Assistant Link 订阅](https://www.nabucasa.com/)仍然是个人在财务上支持我们的最佳方式。

## 新的 Open Home Foundation 项目
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=6LVwbMVNkipqRcma&t=1903">(00:31:34)</a></p>

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/hacs-ma.jpg' alt="Music Assistant and HACS become OHF projects"/></p>

Open Home Foundation 拥有并管理着 240 多个支持实现 Open Home 的开放标准、驱动程序和库，现在是时候再增加几个了。

[Marcel van der Veldt](https://github.com/marcelveldt) 加入直播，宣布他将 [Music Assistant](https://www.music-assistant.io/) 捐赠给了 Open Home Foundation！Music Assistant 一直与多个 Open Home 项目紧密相连，我们很高兴看到这种额外的支持将如何让更多人重新掌控自己的音乐，在自己的播放器上。如果你想深入了解 Music Assistant，我在活动期间对 [Marcel 的采访](https://www.youtube.com/live/o4Vctz1_KYE?si=6LVwbMVNkipqRcma&t=1903)绝对值得一看。

还有更多！由 [Joakim Sørensen](https://github.com/ludeeus) 创建的 [Home Assistant Community Store（HACS）](https://www.hacs.xyz/)也已捐赠给 Open Home Foundation！HACS 是一款面向社区的出色工具，为 Home Assistant 用户提供了更多选择，也是你开发之旅的绝佳起点。这些项目与基金会如此契合——如果你已经认为它们是基金会的一部分，我也不会感到惊讶。

## 社区
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=Kxw6dH5h6p8QLdKb&t=2940">(00:49:00)</a></p>

在最近的一次活动中被问到"我的北极星是什么？"时，我很快给出了答案：那就是"社区"。没有我们的贡献者和支持者，我们所做的一切都不可能实现。在旅途中与社区成员见面是这份工作最美好的部分之一。

Open Home Foundation 的 Home Assistant 负责人 [Franck Nijhof](https://github.com/frenck) 登台庆祝这个了不起的社区。他分享了今年一些最大的社区亮点，包括成为 GitHub 上最活跃的开源项目（2024 年有 21,000 多名独立贡献者！）以及获得最友好开源项目奖。他强调，这一成功属于整个社区，而社区远不止开发者，因为贡献的方式有很多，包括翻译者、设计师、测试者、论坛助手或内容创作者。

我们的社区正在用 Home Assistant 做着了不起的事情，

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/runar.jpg' alt="Rúnar Björn Herrera using Home Assistant in his home"/>看看 Rúnar Björn Herrera 如何 <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=D57cJ7Moy2nd5g-z&t=3788">让他的家更无障碍</a>，并与社区分享他的专业知识。<a href="https://www.youtube.com/live/o4Vctz1_KYE?si=D57cJ7Moy2nd5g-z&t=3788">(01:03:08)</a></p>

Franck 宣布的一个重大消息是，2024 年我们的活跃安装量从 100 万增长到超过 200 万！Franck 解释说，利用这种社区力量的关键在于积极倾听，并与用户共同构建，而不仅仅是为他们构建。像["Month of What The Heck?!"](/home-assistant/blog/2024/11/30/the-month-of-what-the-heck/) 这样的举措，以及根据反馈调整计划（例如备份功能），都体现了这种共同迭代的承诺，即使最初的想法需要调整。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/HA-community-day.jpg' alt="Home Assistant Community Day will be on May 24th 2025"/></p>

展望未来，目标是通过在所有学科领域"完全公开"地开发来深化这种协作，培养集体智慧。为了进一步加强这些联系，Franck 宣布了首个官方的 **2025 年 5 月 24 日 Home Assistant 社区日** 🎉，鼓励全球用户组织和参加本地聚会。

## 研究
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=W-QRbgOtwuIwddlX&t=4083">(01:08:03)</a></p>

我们希望基金会项目能够服务于我们的社区，这就是我们更加重视研究的原因。[Annika Schulz](https://github.com/anakinsbrna) 是我们的用户体验研究员，在今年的 State of the Open Home 上，她精彩地概述了我们正在进行的尊重隐私的研究及其带来的宝贵见解。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/ohf-survey.jpg' alt="Home Assistant Community Day will be on May 24th 2025"/>你热爱选择！但我们仍在了解隐私和可持续性对你意味着什么。</p>

我们的 2024 年社区调查取得了巨大成功，收到了超过 8,600 份回复！我们了解到了很多关于谁在使用 Home Assistant 的信息。例如，回答调查的人中，绝大多数对技术充满好奇，使用 HA 已超过 3 年，平均生活在 2.8 人的家庭中，拥有 11 到 100 台设备 😎（[观看整个环节](https://www.youtube.com/live/o4Vctz1_KYE?si=W-QRbgOtwuIwddlX&t=4083)，有很多有趣的结果！）。我们还深入探讨了他们的动机，以及我们的选择和隐私价值观引起共鸣的程度，即使对许多人来说，隐私的实际实施仍然是一个挑战。Annika 的核心信息是——"用户研究提醒我们……我们不是用户。"——我们需要挑战我们的假设和个人偏见。

## Works with Home Assistant
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=EeNgbeu5_8eiYsfR&t=5053">(01:24:13)</a></p>

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/wwha.jpg' alt="Miranda and Paulus talking about Works with Home Assistant"/></p>

由于选择是我们社区使用 Open Home 项目的重要原因，确保用户能够找到符合我们价值观的优秀设备至关重要。我们的合作伙伴经理 [Miranda Bishop](https://github.com/miranda-gb) 与我一起讨论了"Works with Home Assistant"计划。她解释说，这不是为了排他，而是为了*突出*那些致力于本地控制的制造商。他们还签署协议，承诺提供长期支持，并成为社区中的积极力量。

我们有几位现有合作伙伴发来了关于加入该计划的消息，感谢他们的暖心话语。直播中还预告了即将正式加入该计划的新合作伙伴，包括 [Reolink](https://reolink.com/)、[Eve](https://www.evehome.com/en) 和 [Shelly](https://www.shelly.com/)（更多细节很快公布）。Miranda 强调，该计划不是"付钱就能拿到徽章"；而是关于隐私、选择和可持续性的共同伦理。目标仍然是：在 3 年内，为每种设备类型、在任何地方、以各种预算提供经过认证的选择。你的反馈有助于推动这一目标——请继续告诉制造商你想要本地控制，并向他们推荐 [Works with Home Assistant 计划](https://works-with.home-assistant.io/)，我们随时提供帮助。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/mob-museum.jpg' alt="Video showing the Mob Museum in Las Vegas using Shelly and Home Assistant"/>Shelly 与 Home Assistant 帮助 <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=vv6v0F-Pzv-46iMQ&t=6897">自动化拉斯维加斯黑帮博物馆</a>，包括其私酿酒生产！<a href="https://www.youtube.com/live/o4Vctz1_KYE?si=vv6v0F-Pzv-46iMQ&t=6897">(01:54:00)</a></p>

## 语音与 AI
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=EskXSERmtLVlyAUg&t=5765">(01:36:05)</a></p>

我们的"语音专家"[Mike Hansen](https://github.com/synesthesiam/) 是下一位登台的嘉宾。如果你错过了，今年我们推出了首款语音硬件设备 Home Assistant Voice Preview Edition，它与我们所开发的所有语音软件完美搭配。可以毫不夸张地说，它非常受欢迎！Mike 解释了我们如何构建它以推动开源语音开发，而且它正在取得巨大成功。在 Voice Preview Edition 之前，还没有会说冰岛语的语音助手，现在它正在开发中——而基金会里没有一个人会说这种语言。

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/voice-ai.jpg' alt="JLo's voice AI setup"/>
<a href="https://github.com/jlpouffier">@Jlo 的</a> <a href="https://www.youtube.com/live/o4Vctz1_KYE?si=VLjKXJoGuSXZmsRd&t=6157">AI 驱动的智能家居实际运行（01:42:37）</a></p>

Mike 谈到了未来的计划，包括更多对话式交互以及与 Music Assistant 的深度集成。他还谈到了 AI，解释了我们如何将 Home Assistant 视为用户在本地试验 AI 技术的完美私密游乐场，专注于实用性而非盈利，这与行业巨头不同。在节目期间，现场的一部固定电话甚至响了起来，收到了来自*我自己的* Home Assistant 的 AI 驱动通知——抱歉，它早于静音模式出现 ☎️。

## 践行我们的价值观
<p style="margin-top: -1.2em;"><a href="https://www.youtube.com/live/o4Vctz1_KYE?si=dWjKOI0s8ZE5JV5T&t=7025">(01:57:05)</a></p>

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/values.jpg' alt="Paulus, Annika, Franck, and Madelena speaking about values"/></p>

我们以与 Annika Schulz、Franck Nijhof 和 Madelena Mak 聚焦于我们价值观的讨论作为收尾。我们谈到了 Annika 发现的用户隐私问题，Franck 眼中"选择"的多种表现形式（不仅仅是协议，还包括本地 API），以及正如 Madelena 所解释的，可持续性如何与耐用性、能源管理和维修权相关联。

最后，我们与 [Madelena Mak](https://github.com/madelena) 一起回顾了我们的 2024 年[路线图](/home-assistant/blog/2024/06/12/roadmap-introduction/)——我很自豪我们几乎完成了所有计划要做的事情，包括社区最迫切的需求。这建立了信任。我们还[预览了 2025 年路线图](https://www.youtube.com/live/o4Vctz1_KYE?si=zc_AKoWOKtx4zIB1&t=7855)（[02:16:51](https://www.youtube.com/live/o4Vctz1_KYE?si=H1jmjDisJ4tckLak&t=8211)），包括利用我们集体智慧的新重点。这将由一种新的信息架构驱动，通过设备数据库为设备提供上下文（敬请期待关于 2025 年路线图的详细文章！）。

## 总结

<p class="img"><img src='/home-assistant/images/blog/2025-04-SOTOH/closing.jpg' alt="Paulus, Franck, and Madelena celebrate the shows finale"/></p>

最后的现场问答环节一如既往地精彩，[回答了观众提出的精彩问题](https://www.youtube.com/live/o4Vctz1_KYE?si=WeI5OUe9lLdcZcii&t=9258)。

这是充满活力的一天，再次坚定了我对我们使命和这个社区不可思议力量的信念。我们正在共同构建一些独特而重要的东西。感谢所有观看、参与并持续支持 Open Home 的人们。你们对这个项目的信任让一切成为可能。

当然，还要特别感谢所有 [Home Assistant Link 订阅者](/home-assistant/cloud/)。你们的财务支持是 Open Home Foundation 茁壮成长并继续推动私密、开放智能家居创新的基石。
