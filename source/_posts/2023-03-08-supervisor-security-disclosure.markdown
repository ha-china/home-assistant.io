---
layout: post
title: "Disclosure: Supervisor security vulnerability"
description: "Disclosure of a security vulnerability found impacting installations using the Home Assistant Supervisor."
date: 2023-03-08 00:00:00
date_formatted: "March 08, 2023"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2023-03-supervisor-security-disclosure/social.png
---
![请注意阅读](/images/blog/2023-03-supervisor-security-disclosure/social.png)

我们获悉了一个影响使用 Home Assistant Supervisor 的安装的安全问题。该安全问题的修复已通过 Supervisor 自动更新系统推送给所有受影响的 Home Assistant 用户，此问题现已不存在。

您可以在 {% my info title="Home Assistant About page" %} 上确认是否已收到更新，并确认您运行的是 Supervisor 2023.03.1 或更高版本。如果您的"关于"页面上没有显示 Supervisor 版本，则说明您使用的不是受影响的安装类型，因此不存在此漏洞。

该问题也已在 Home Assistant 2023.3.0 中得到缓解。该版本于 3 月 1 日发布，此后已被 [33% 的用户][analytics] 安装。

[analytics]: https://analytics.home-assistant.io/

## 受影响的版本

该安全问题影响了 Home Assistant OS 和 Home Assistant Supervised 这两种安装类型。这包括运行在 Home Assistant Blue 和 Home Assistant Yellow 上的安装。

另外两种安装类型，Home Assistant Container（Docker）和 Home Assistant Core（自建 Python 环境），未受影响。

## 致谢

该安全问题由 [elttam] 的 [Joseph Surin] 发现。非常感谢他将此问题提请我们注意。

[Joseph Surin]: https://jsur.in
[elttam]: https://www.elttam.com/

## 关于该问题

Supervisor 是 Home Assistant OS 和 Home Assistant Supervised 安装中的一个应用程序，负责系统管理。该问题允许攻击者远程绕过身份验证并直接与 Supervisor API 交互。这使攻击者能够安装 Home Assistant 更新并管理附加组件和备份。我们的分析表明，自 2017 年 Supervisor 推出以来，该问题就一直存在于 Home Assistant 中。

我们已在 GitHub 上发布了[安全公告 CVE-2023-27482][advisory]。

[advisory]: https://github.com/home-assistant/core/security/advisories/GHSA-2j8f-h4mr-qr25

## 常见问题

---

### 此漏洞是否已被利用？

我们不知道。我们没有收到任何用户被入侵的报告。

### 是否有临时解决方法？

如果您目前无法升级 Home Assistant Supervisor 或 Home Assistant Core 应用程序，建议不要将您的 Home Assistant 实例暴露到互联网上。
