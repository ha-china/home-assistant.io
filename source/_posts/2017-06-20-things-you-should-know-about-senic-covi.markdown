---
title: "[更新：已解决] 关于 X 的坦诚而严肃的警告"
description: "描绘的图景并不像看起来那么美好。"
date: 2017-06-20 01:04:05 +0000
date_formatted: "June 20, 2017"
author:
  - Paulus Schoutsen
  - Robbie Trencheny
author_twitter: balloob
categories: Public-Service-Announcement
---

**6 月 21 日更新：** Senic 已从其材料中移除了我们的名称，并[发布了道歉声明][apology]。我们祝愿 COVI 发布顺利。

**6 月 28 日更新：** 为降低搜索排名，已从标题中移除品牌名称。

*原帖：*

<!--more-->
{% note %}

TL;DR：我们与 Senic 及其 COVI 产品没有任何关联。我们不会为他们的用户提供支持，使用他们的产品您将获得不佳的 Home Assistant 体验。**此外，如果您使用 Senic 产品，我们无法保证其稳定性或安全性。**

{% endnote %}

最近，Home Assistant 注意到 [Senic] 的一款产品，该产品将于今天晚些时候在 [Kickstarter][kickstarter] 上发布（[截图][ks-backup]）。Senic 在物联网领域并不陌生，自去年 9 月起我们就已支持他们的首款产品（Nuimo）。他们的新产品 COVI 使用 Home Assistant 作为其核心家庭自动化代码库。这很棒，这正是开源的意义所在。然而，他们还在 Kickstarter、媒体报道以及他们的[开发者文档]（[截图][docs-backup]）中使用了我们的名称和标志，以营造与 Home Assistant 有关联的假象，这违背了我们的意愿。这一点都不好。

以下是他们 Kickstarter 众筹活动中的一些引述：

> COVI 构建在一个开源平台之上。Senic 团队与外部开发者一起为该平台做贡献，为 COVI 创建集成（integration）。

> 通过 COVI，我们构建在一个名为 Home Assistant 的开放平台之上，任何人都可以与我们的工程师以及 Home Assistant 社区一起为其做贡献。

尽管这些引述在技术上是正确的，但它们极具误导性。Senic 团队只为他们自己的平台做贡献，他们从未为 Home Assistant、其集成或相关项目做过贡献。我们确实收到过他们为我们的网络发现包 [Netdisco] 提交的[一次贡献][netdisco-contrib]。其中包含一个内存泄漏问题，迫使我们为 0.39 系列发布了[一个热修复版本][hotfix]。他们的贡献后来已被撤销。曾有一位第三方贡献者为他们的 Nuimo 控制器添加过支持。

以下是他们的 CEO Tobias Eichenwald 接受 [Forbes 采访][to Forbes]时的一段引述：

> 与许多构建封闭自动化平台的大公司不同，COVI 构建在一个名为 Home Assistant 的开源平台之上，该平台拥有 500 多名贡献者。这使得 COVI 可以集成到任何具有开放 API 的生态系统或平台中。

他们曾在 4 月 7 日联系我们（[截图][email-backup]）。我们在 4 月 11 日回复，告诉他们不应使用我们的名称，因为我们不想与他们产生关联，因为我们不想为他们的用户提供支持。在那封邮件之后，我们再也没有收到他们的消息，直到 Forbes 在 Kickstarter 众筹上线前意外发布了一篇相关文章。我们没有任何机会对他们的 Kickstarter 众筹内容提供反馈，而他们径直在未经授权或许可的情况下使用了我们的名称和标志。

如果您想要一个开源且不断演进的产品，请给自己买一台 35 美元的 Raspberry Pi，免费安装我们的集线器 [Hass.io]，再买一些便宜可靠的 [IKEA Trådfri 灯][tradfri]，即可搭建一套基础的家庭自动化系统。如果您想要一盏 250 美元的会说话的灯，那就去买 COVI 吧。但请记住，我们与 Senic 没有任何关联，我们不会为他们的用户提供支持，使用他们的产品您将获得不佳的 Home Assistant 体验。**此外，如果您使用 Senic 产品，我们无法保证其稳定性或安全性。**

Senic，我们知道这很可能不是你们在 Kickstarter 众筹首日醒来时想看到的，但你们没有给我们留下任何选择。请与我们联系，帮助弥补这一切。**我们将始终竭尽全力保护 Home Assistant 社区、<span style='text-decoration: underline;'>我们的</span> 500 多名贡献者和 25 万多名用户的最大利益。** 如果在 6 月 21 日星期三之前我们没有收到你们的消息，我们将被迫考虑采取进一步行动。

谨启，

**Paulus Schoutsen**<br>
Home Assistant 创始人

**Robbie Trencheny**<br>
Home Assistant 核心开发者

[Senic]: https://www.senic.com/
[kickstarter]: https://www.kickstarter.com/projects/802159142/1793705123?token=03dc08b4#
[ks-backup]: /images/blog/2017-06-senic-covi/covi-kickstarter-screenshot.png
[email-backup]: /images/blog/2017-06-senic-covi/email-senic.png
[docs-backup]: /images/blog/2017-06-senic-covi/senic-docs-screenshot.png
[Netdisco]: https://github.com/home-assistant/netdisco
[netdisco-contrib]: https://github.com/home-assistant/netdisco/pull/94
[hotfix]: /blog/2017/02/25/config-panel-and-state-restoration/#release-0392---march-1
[Hass.io]: /hassio/
[to Forbes]: https://www.forbes.com/sites/paularmstrongtech/2017/06/20/covi-is-about-to-make-some-general-electric-execs-very-unhappy/
[tradfri]: /blog/2017/04/17/ikea-tradfri-internet-of-things-done-right/
[developer documentation]: http://blog.senic.com/posts/the-senic-hub-a-brief-software-overview
[apology]: https://medium.com/@senic/an-open-letter-to-home-assistant-5ccb53ccf722
