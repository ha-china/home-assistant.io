---
layout: post
title: "Security audits of Home Assistant"
description: "Home Assistant hired Cure53 to do a security audit as part of our regular security assessments. You are safe. No authentication bypasses have been found."
date: 2023-10-19 00:00:00
date_formatted: "October 19, 2023"
author:
  - Paulus Schoutsen
  - Franck Nijhof
comments: true
categories:
  - Announcements
---
_摘要：作为我们定期安全评估的一部分，Home Assistant 进行了两次安全审计。你是安全的。没有发现任何身份验证绕过漏洞。我们确实修复了攻击者可能诱骗用户从而接管其实例的相关问题。所有修复均已包含在 Home Assistant 2023.9（于 2023 年 9 月 6 日发布）以及适用于 iOS 和 Android 的最新 Home Assistant 应用中。请确保你已更新至最新版本。_

安全对 Home Assistant 和 Nabu Casa 来说非常重要。开源使得任何人都可以轻松审计我们的代码——而且根据报告的问题来看——确实有人在这样做。然而，你还需要聘请专业人员来进行真正的安全审计，以确保所有重要代码都已被覆盖。

订阅 [Home Assistant Link](https://www.nabucasa.com/)（前身为 Home Assistant Cloud）可以为 Home Assistant 的持续开发和维护提供资金，包括外部安全审计。为了确保我们的安全达到顶尖水平，Nabu Casa 聘请了 Cure53 对 Home Assistant 的关键部分进行安全审计。[Cure53](https://cure53.de/) 是一家知名的网络安全公司，过去曾在 [Mastodon](https://arstechnica.com/security/2023/07/mastodon-fixes-critical-tootroot-vulnerability-allowing-node-hijacking/) 和 [Ring 产品](https://foundation.mozilla.org/en/blog/mozilla-publishes-ring-doorbell-vulnerability-following-amazons-apathy/)中发现过漏洞。

Cure53 在 Home Assistant 中发现了一些问题，其中 3 个被标记为"严重"级别。这些严重问题会让攻击者诱骗用户并窃取登录凭据。所有报告的问题均已在 2023 年 9 月 6 日发布的 Home Assistant 2023.9 中得到解决。没有发现任何身份验证绕过问题。根据 Cure53 的报告：

> 总体而言，代码库的质量令人印象深刻，而所有相关应用领域所采用的架构和框架总体上展现了富有韧性的设计范式。前端安全尤其表现出大量可加固的空间，所识别出的严重相关风险进一步印证了这一点。尽管如此，一旦这些问题得到缓解，一个堪称典范的安全态势必将可以实现。

8 月份，[GitHub Security Lab](https://securitylab.github.com/) 也对 Home Assistant 进行了审计。他们在 Home Assistant Core 以及我们的 iOS 和 Android 应用中发现了六个非严重问题。其中两个问题与 Cure53 的发现重叠。所有报告的问题均已修复并发布。

我们要感谢这两个团队所进行的审计、报告的问题，以及为保护我们的用户安全所做的努力 🙏

所有发现的问题均已添加到[我们的安全页面](/security)。该页面已更新，包含已报告问题的持续更新时间线、披露者，以及 GitHub 上问题报告的链接。

_如果你认为自己发现了安全问题，请查看[我们的安全页面](/security)，了解如何向 Home Assistant 报告。_
