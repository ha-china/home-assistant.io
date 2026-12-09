---
layout: post
title: "安全公告"
description: "请尽快更新您的 Home Assistant 实例。"
date: 2021-01-14 00:00:00
date_formatted: "January 14, 2021"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2021-01-security-bulletin/social.png
---
![请注意阅读](/home-assistant/images/blog/2021-01-security-bulletin/social.png)

我们注意到某些自定义集成存在安全问题，可能会泄露敏感信息。Home Assistant 不对自定义集成负责，使用自定义集成需自行承担风险。

最新版本的 Home Assistant Core 增加了额外的保护措施，以帮助保护您的实例安全。

**请尽快更新您的 Home Assistant 实例。**

要更新 Home Assistant，请点击 Supervisor 菜单项，查看是否有 2021.1.3（或更新版本）的更新可用。如果您没有 Supervisor 菜单项，请按照[更新说明](/home-assistant/docs/installation/updating/)操作。Home Assistant 2021.1.3 仍然兼容 Python 3.7，并且可以进行升级。

**如果您目前无法更新 Home Assistant，我们强烈建议您禁用所有自定义集成。**您可以通过将 Home Assistant 配置文件夹中的 `custom_components` 文件夹重命名为其他名称来禁用自定义集成。重命名后请务必重启 Home Assistant。

如果您在升级时需要更多帮助，我们很乐意在我们的 [Discord 聊天](/home-assistant/join-chat/)服务器上为您提供帮助。

我们将在未来提供有关受影响自定义集成的更多详细信息。

Paulus

**编辑：2021 年 1 月 15 日**：博客文章已更新，说明为 2021.1.3，该版本增加了一些额外的检查。

**编辑：2021 年 1 月 16 日**：博客文章已更新，移除了 Supervisor 重载说明，因为最新版本现已普遍可用。并添加了 Python 3.7 仍受支持的说明。

**编辑：2021 年 1 月 22 日**：更多详细信息现已发布在[披露文章](/home-assistant/blog/2021/01/22/security-disclosure/)中。

**编辑：2021 年 1 月 23 日**：此[第二篇披露文章](/home-assistant/blog/2021/01/23/security-disclosure2/)中披露了更多安全漏洞。
