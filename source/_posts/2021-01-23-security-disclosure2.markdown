---
layout: post
title: "Security Disclosure 2: vulnerabilities in custom integrations HACS, Font Awesome and others"
description: "Update your Home Assistant instance as soon as possible."
date: 2021-01-23 00:00:00
date_formatted: "January 23, 2021"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2021-01-security-disclosure2/social.png
---
![请注意阅读](/images/blog/2021-01-security-disclosure2/social.png)

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时点的 HACS。
{% endnote %}

这篇博客看起来与[昨天的安全披露](/blog/2021/01/22/security-disclosure/)非常相似。但是，**这是一次新的披露**，涉及一个类似的问题。我们希望确保信息完整。

<em>这是关于在 <b>第三方自定义集成</b>中发现的安全漏洞的披露。自定义集成并非由 Home Assistant 创建和/或维护。用户安装它们需自担风险。我们希望告知您这些信息，因为所发现的漏洞会影响您的 Home Assistant 实例的安全。</em>

<em>如果您不使用自定义集成，您的 Home Assistant 不受此漏洞影响。如果您使用自定义集成，并且使用了受影响的集成之一，您的实例可能存在漏洞。</em>

TL;DR：

- 发现多个自定义集成允许攻击者在未登录的情况下窃取任意文件。之前实施的修复措施并不充分。
- 请尽快升级 Home Assistant。Home Assistant Core **2021.1.5** 增加了缓解措施，以防止该问题发生。
- 将自定义集成升级到已修复的版本，或从您的安装中移除它们。
- 如果您使用过任何已知存在漏洞的自定义集成，我们建议您更新您的凭据。

2021 年 1 月 23 日星期六上午，Home Assistant 项目收到安全研究员 Nathan Brady 关于一个安全漏洞的报告。这让我们对[之前安全漏洞](/blog/2021/01/22/security-disclosure/)修复的实现有了更多了解。我们了解到，并非所有实施了安全补丁的自定义集成都能充分抵御该问题。

我们验证了在之前安全披露中发现存在漏洞的所有自定义集成的修复情况。结论是，一些自定义集成在未通过 Home Assistant 身份验证的情况下，仍然容易受到目录遍历攻击。这允许攻击者在无需登录的情况下访问任意文件。这种访问包括您可能已存储的、用于让 Home Assistant 访问其他服务的任何凭据。

我们已负责任地向这些自定义集成的作者披露了这些问题，并与他们合作修复了他们的集成。

以下集成已被发现存在问题：

- [Home Assistant Community Store](https://github.com/hacs/integration)（HACS）——已在 **1.10.1** 中修复
- [Font Awesome](https://github.com/thomasloven/hass-fontawesome)——已在 **1.3.1** 中修复
- [BWAlarm (ak74 edition)](https://github.com/akasma74/Hass-Custom-Alarm)——已在 **1.12.9** 中修复
- [Simple Icons](https://github.com/vigonotion/hass-simpleicons)——已在 **1.11.0** 中修复

请务必同时阅读[之前的安全披露](/blog/2021/01/22/security-disclosure/)。虽然这个特定的安全漏洞可能不会影响到您，但您可能会受到之前发现的漏洞的影响。

除了与自定义集成作者合作之外，还采取了以下措施来帮助保护用户：

- Home Assistant 发布了 Home Assistant Core **2021.1.5**，增加了额外保护，在到达存在漏洞的代码之前阻止目录遍历攻击。这可以防止所有已发现漏洞被利用。
- 这份安全披露已被广泛分享，并从 Home Assistant 网站和论坛的横幅链接。
- 当发现使用自定义集成的可能不安全的安装时，Home Assistant Supervisor 会通知用户。
- Android 和 iOS 应用已更新，当用户的 Home Assistant 实例可能不安全时会通知用户。
- Nabu Casa 更新了其功能，以限制通过 Home Assistant Link（前身为 Home Assistant Cloud）的远程访问，并阻止运行不安全 Home Assistant Core 版本的实例。
- 已在 [alerts.home-assistant.io](https://alerts.home-assistant.io) 上发布了警报。

好了，在我们第一次重大安全披露的第二天，我们又披露了第二次。这当然不是什么有趣的事，但我们很感激有人负责任地向我们报告。这次我们能够迅速行动，很快完成了所有更新。因此，我们决定立即披露所有信息。

我想强调的是，不允许对这些自定义集成的开发者进行个人骚扰/攻击/侮辱。这将违反我们的行为准则，我们将对此进行强制执行。

Paulus

## FAQ

---

### 此漏洞是否已被利用？

我们不知道。
