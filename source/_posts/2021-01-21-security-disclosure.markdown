---
layout: post
title: "Disclosure: security vulnerabilities in custom integrations HACS, Dwains Dashboard, Font Awesome and others"
description: "Update your Home Assistant instance as soon as possible."
date: 2021-01-22 00:00:00
date_formatted: "January 22, 2021"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2021-01-security-disclosure/social.png
---
![请注意阅读](/images/blog/2021-01-security-disclosure/social.png)

{% note title="Update" %}
自 Home Assistant 2026.11 起，HACS 已作为[市场](/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时的 HACS。
{% endnote %}

<em>这是关于在 <b>第三方自定义集成</b>中发现的安全漏洞的披露。自定义集成并非由 Home Assistant 创建和/或维护。用户安装它们需自担风险。我们希望告知您这些情况，因为所发现的漏洞会影响您的 Home Assistant 实例的安全。</em>

<em>如果您不使用自定义集成，您的 Home Assistant 不受影响。如果您使用自定义集成，并且使用了受影响的集成之一，您的实例可能存在风险。</em>

TL;DR：

- 发现多个自定义集成允许攻击者在未登录的情况下窃取任意文件。
- 请尽快升级 Home Assistant。Home Assistant Core 2021.1.3 增加了额外的保护措施，可阻止攻击者触及自定义集成中的易受攻击代码。
- 将自定义集成升级到已修复的版本，或从您的安装中移除它们。
- 如果您使用过任何已知存在漏洞的自定义集成，我们建议您更新您的凭据。

2021 年 1 月 14 日（星期四）上午，自定义集成 Home Assistant Community Store（HACS）项目收到[安全研究员 Oriel Goel](https://www.linkedin.com/in/oriel-goel/) 关于一个安全漏洞的通知。该漏洞可通过未经身份验证的 webview 进行目录遍历攻击，使攻击者能够访问 Home Assistant 进程可访问的任何文件。这种访问包括您可能已存储的、用于让 Home Assistant 访问其他服务的任何凭据。

我们开始研究其他哪些自定义集成可能受到影响，并发现了更多。我们已负责任地向这些自定义集成的作者披露了这些问题，并与他们合作修复了他们的集成。

以下集成已被发现存在问题：

- [Home Assistant Community Store](https://github.com/hacs/integration)（HACS）—— 已在 1.10.0 中修复
- [Dwains Lovelace Dashboard](https://github.com/dwainscheeren/dwains-lovelace-dashboard) —— 已在 2.0.1 中修复
- [Font Awesome](https://github.com/thomasloven/hass-fontawesome) —— 已在 1.3.0 中修复
- [BWAlarm (ak74 edition)](https://github.com/akasma74/Hass-Custom-Alarm) —— 已在 1.12.8 中修复
- [Simple Icons](https://github.com/vigonotion/hass-simpleicons) —— 已在 1.10.0 中修复
- [Custom Updater](https://github.com/custom-components/custom_updater/)（已弃用）—— 已在最新提交中修复

我们未能联系到以下集成的作者。您应尽快移除此自定义集成：

- [Custom icons](https://github.com/Armaell/home-assistant-custom-icons-loader) —— 未修复

以下集成被发现存在上述安全漏洞的一种变体。它允许目录遍历攻击，但要求攻击者已通过身份验证。我们未能联系到其作者：

- [Hass-album](https://github.com/yunsean/hass-album/) —— 未修复

如果您使用过上述任何自定义集成，我们建议您更新您的凭据。

除了与自定义集成作者合作之外，还采取了以下措施来帮助保护用户：

- Home Assistant 发布了 Home Assistant Core 2021.1.3，增加了额外的保护，在触及易受攻击代码之前阻止目录遍历攻击。这防止了所有已发现漏洞被滥用。
- Home Assistant 发布了一份[安全公告](https://www.home-assistant.io/blog/2021/01/14/security-bulletin/)，强烈敦促用户升级其 Home Assistant 实例。该公告已被广泛分享，并从 Home Assistant 网站和论坛的横幅链接。
- 当发现使用自定义集成的可能不安全的安装时，Home Assistant Supervisor 会通知用户。
- 适用于 Android 和 iOS 的 Home Assistant Companion 应用已更新，当用户的 Home Assistant 实例可能不安全时会通知用户。
- Nabu Casa 已将安全公告通过电子邮件发送给所有 Home Assistant Link（前身为 Home Assistant Cloud）订阅者和试用用户。
- Nabu Casa 启用了其通过 Home Assistant Link [限制远程访问](https://www.nabucasa.com/config/remote/#insecure-versions)的功能，并阻止运行不安全版本 Home Assistant 的实例。

看，发生这种事情确实很糟糕。我们列出的自定义集成都是开源的，由志愿者在业余时间维护。他们通常独自工作，因此漏洞更容易未被发现。但更多的眼睛也不能保证软件没有漏洞。这样的事情时不时会发生在任何软件上。

我想强调的是，不允许对这些自定义集成的开发者进行人身骚扰/攻击/侮辱。这将违反我们的行为准则，我们将予以执行。

作为 Home Assistant，我们本可以为应对这种情况做更多准备。我们目前正在探索添加新的可选功能，以便通知用户，并允许 Home Assistant 预先采取行动修补漏洞。

Paulus

**编辑：2021 年 1 月 23 日**：在此[第二篇披露文章](/blog/2021/01/23/security-disclosure2/)中披露了更多安全漏洞。

## FAQ

---

### 为什么你们没有在第一份安全公告中公布这些自定义集成的名称？

当我们发现这些问题时，我们向受影响的自定义集成的作者进行了披露，并给他们时间修复问题并发布新版本。这是披露安全漏洞时良好且常见的做法。

由于其中一些自定义集成相当流行，我们还决定发布一份安全公告，敦促 Home Assistant 用户升级其实例。我们确保提供了足够的信息，让用户能够解决该漏洞。

### 该漏洞是否已被滥用？

我们不知道。
