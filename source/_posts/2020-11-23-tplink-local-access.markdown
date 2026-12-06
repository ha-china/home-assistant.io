---
title: "[Better solution!] TP-Link offers way to add local API back"
description: "TP-Link last week decided to publish a firmware upgrade that removed access to the local API. They are partially reverting this decision."
date: 2020-11-23 00:01:00
date_formatted: "November 23, 2020"
author: Paulus Schoutsen
author_twitter: balloob
categories: Public-Service-Announcement
og_image: /images/blog/2020-11-23-tplink/forum-post-send-ticket.png
---
**11 月 26 日更新：** TP-Link 现已宣布他们正在开发新固件，应该可以解决此问题。如需了解详情，请在 Twitter 上私信他们。

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">我们对最近这次固件更新给 Kasa 社区带来的问题深表歉意。自该固件发布以来，我们一直在忙着制作一个 Beta 固件，让人们能够继续通过本地 API 使用第三方智能家居软件和平台。如果您想要这个 Beta 固件，请私信我们</p>&mdash; TP-LINK UK (@TPLINKUK) <a href="https://twitter.com/TPLINKUK/status/1331970582901100544?ref_src=twsrc%5Etfw">2020 年 11 月 26 日</a>
</blockquote>

---

上周，TP-Link 为其 HS100 和 HS110 智能插头发布了一次更新，移除了本地 API。此举的原因是"出于安全考虑"。我给这个说法加上引号，是因为它尚未得到证实，而且这种理由在以往移除互操作性时也曾被使用过。TP-Link 是在 Twitter 上回复一位表达担忧的用户时做出此说明的。

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">该插头的本地管理存在安全漏洞，最新固件版本已修复这些安全问题。建议使用 TP-Link 官方应用 KASA 来管理插头。如果您有任何问题，请随时告诉我们。</p>&mdash; TP-LINK UK (@TPLINKUK) <a href="https://twitter.com/TPLINKUK/status/1328687659133399043?ref_src=twsrc%5Etfw">2020 年 11 月 17 日</a>
</blockquote>

许多用户理所当然地感到愤怒。他们购买这些插头时，是把本地 API 当作一项功能来看待的。移除这项功能并强迫用户通过 TP-Link 云端使用，实在令人失望。这恰恰抹去了 TP-Link 在众多智能插头中脱颖而出的那项功能。

在用户愤怒了一周之后，TP-Link 似乎终于听进去了……_某种程度上_。他们提供了一个临时解决方案来回滚固件。我们没有找到任何公开文档，但他们的员工在论坛上发布了[这篇](https://community.tp-link.com/en/home/forum/topic/236268#topic-reply-523030)和[这篇](https://community.tp-link.com/en/home/forum/topic/237614#topic-reply-520984)相关帖子。

<p class='img'>
<img src='/images/blog/2020-11-23-tplink/forum-post-send-ticket.png' alt='TP-Link employee on the forums explaining how to downgrade the firmware'>
<a href="https://community.tp-link.com/en/home/forum/topic/236268#topic-reply-523030">论坛帖子</a>，由 TP-Link 员工发布，用于提交工单。
</p>

我们希望能有更好的解决方案，但目前您应该这样做：

1. ~~向[技术支持](https://www.tp-link.com/en/support/contact-technical-support/#E-mail-Support)提交工单。请务必附上您插头的 MAC 地址。~~ 我们从 TP-Link 得到消息，此步骤已不再必要。
2. 前往论坛，向[这位用户](https://community.tp-link.com/en/home/uc/info/650029)发送消息，附上您的 TP-Link ID、型号、硬件版本和 MAC 地址。

TP-Link，如果您正在关注此事，请通过 hello@home-assistant.io 联系我们，以便我们共同探讨一个更好的本地控制长期解决方案。我们很乐意与您交流！
