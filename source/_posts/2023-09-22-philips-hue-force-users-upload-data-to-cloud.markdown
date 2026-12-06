---
title: "[Update Oct 2: data sharing to become optional] Philips Hue will force users to upload their data to Hue cloud"
description: "To control your lights you soon need to create an account and share your data with the Hue cloud."
date: 2023-09-22 0:0:00
date_formatted: "September 22, 2023"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Public-Service-Announcement
og_image: /images/blog/2023-09-hue-upload-user-data-cloud/social.png
---
**10 月 2 日更新：** 在与 The Verge 的[对话](https://www.theverge.com/2023/9/28/23892761/philips-hue-app-account-changes)中，Philips Hue 宣布将更新其隐私政策，要求用户同意与 Philips Hue 分享其使用数据。

_原帖_

今天的故事是关于 Signify 旗下的 Philips Hue。他们即将开始强制所有用户创建账户，并将用户数据上传到他们的云端。目前，Signify 表示你仍然可以像现在习惯的那样在本地控制你的 Hue 灯具，但我们不知道未来这是否会改变。隐私政策允许他们存储这些数据并与合作伙伴分享。

上周我写过，2013 年摆弄第一个 Philips Hue 网桥及其本地 API 的经历让我[创建了 Home Assistant](/blog/2023/09/17/10-years-home-assistant/)。它们在我的智能家居中扮演了重要角色，也是[我们开放家居愿景](/blog/2021/12/23/the-open-home/)的榜样。诚然，它们价格昂贵，但工作可靠、拥有本地 API、可以完全离线使用，而且你不必将数据分享给云端。

但情况正在变化，而且是在变糟。当你打开 Philips Hue 应用时，现在会看到一条新消息：_即将开始，你需要登录。_

<p class='img'>
<img src='/images/blog/2023-09-hue-upload-user-data-cloud/hue-screenshot-account.png'>
左：一条新提示告知用户他们很快需要登录。<br>
右：点击"了解更多"时显示的屏幕
</p>

<!--more-->
当你创建 Hue 账户后，你就可以在外出时使用他们的移动应用控制家中的灯具。这一功能的工作原理是将你的数据上传到 Hue 云端，以便移动应用能够访问它。他们的隐私政策允许他们存储这些数据并与合作伙伴分享。

创建 Hue 账户长期以来一直是一个选项，但它始终只是一个可选项。许多 Home Assistant 用户更倾向于不创建账户、保持隐私，并因此购买了 Hue 设备。

**所以今天，你可以选择不创建账户，从而不与 Signify 分享你的信息。但这个选择很快就会被剥夺，所有用户都将被迫与 Philips Hue 分享他们的数据。**

## 确认消息

我不想无端制造恐慌，所以我决定向 Signify 核实上述说法。他们遗憾地确认了：

<p class='img'>
<img src='/images/blog/2023-09-hue-upload-user-data-cloud/tweet-confirm-account.png'>
与 Philips Hue 的 Twitter 对话（来源：<a href='https://twitter.com/home_assistant/status/1704662981219348702'>Twitter</a>）
</p>

他们所指的政策是他们的[隐私政策](https://www.philips-hue.com/en-us/support/legal/privacy-policy)（2023 年 4 月版，[下载版本](https://www.philips-hue.com/en-us/support/legal/privacy-policy?origin=13_care-engagement-response_twitter_11374728903&linkId=236485638#versionhistory)）。其中显示，只要账户保持活跃，用户数据就会被存储，并将与合作伙伴分享。我未能找到关于非活跃用户政策的内容。

> 我们收集关于你的哪些类型的数据？
>
> [...]
>
> 如果你连接了一个产品，它将成为你的 Philips Hue 账户的一部分。
>
> [...]
>
> 我们会将你的数据保留多久？
>
> [...]
>
> 你有我们的账户吗？在这种情况下，我们会在你的账户处于活跃状态期间，或在向你提供产品功能所需的期限内保留你的数据。

当被问及是什么推动了这一变化时，答案还是老一套：安全。好吧 Signify，你知道什么能让用户数据更安全吗？那就是不要把它全部上传到你的云端。只需允许智能家居通过本地 API 或 Matter 与 Hue 通信即可。

<p class='img'>
<img src='/images/blog/2023-09-hue-upload-user-data-cloud/hue-tweet-lie-security.png'>
来源：<a href='https://twitter.com/tweethue/status/1704590580355854398'>Twitter</a>
</p>

## 现在还来得及

目前 Philips Hue 正在其应用中宣布这一变化，用户尚未被强制交出他们的所有数据。我们已私下联系 Signify 以提请他们注意这一问题，但他们尚未回应。

作为用户，我们鼓励你联系 [Signify 支持](https://www.philips-hue.com/en-us/support/contact-form)并表达你的担忧。

亲爱的 Signify，请重新考虑你们的决定，不要继续推进。你们[曾经撤销过糟糕的决定](/blog/2015/12/12/philips-hue-blocks-3rd-party-bulbs/)。人们在乎隐私，强制创建账户从长远来看会损害品牌。由此造成的痛苦不值得所获得的收益。
