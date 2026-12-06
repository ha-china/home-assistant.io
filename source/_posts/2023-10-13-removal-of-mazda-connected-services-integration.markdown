---
layout: post
title: "Removal of Mazda Connected Services integration"
description: "Why the integration has been removed from Home Assistant in 2023.10.2."
date: 2023-10-13 00:00:00
date_formatted: "October 13, 2023"
author: Paulus Schoutsen
comments: true
categories: Public-Service-Announcement
---
2023 年 10 月 11 日，我们获悉一位开源贡献者收到来自马自达北美运营公司（Mazda）的停止侵权函，涉及他编写的用于连接马自达服务的程序库。该程序库被 Home Assistant 集成 Mazda Connected Services 所使用，该集成同样由他维护。一封 [DMCA 通知](https://github.com/github/dmca/blob/master/2023/10/2023-10-10-mazda.md)已被发送至 GitHub，要求移除所有代码及分叉的仓库。

该贡献者已遵守停止侵权函的要求。该程序库已不再可用，Mazda Connected Services 集成也已在 2023 年 10 月 12 日发布的 Home Assistant 2023.10.2 补丁版本中从 Home Assistant 移除。

Home Assistant 对马自达决定采取这一立场感到失望。同样令我们难过的是，马自达的第一反应不是联系我们和维护者，而是直接发送停止侵权函。

我们邀请马自达就此事与我们交流。我们非常乐意就 Home Assistant 集成为马自达及其客户带来的潜力展开开放且富有建设性的讨论。我们真诚地相信，在让马自达车主探索自己数据的可能性方面，我们与马自达之间存在共同点。

毕竟，其他汽车制造商确实看到了这种潜力。例如，Tesla 最近发布了[官方 API 文档](https://developer.tesla.com/docs/fleet-api)以支持第三方应用。大众集团旗下的奥迪品牌已[在其车内推出了应用商店](https://cariad.technology/de/en/news/stories/launch-application-store-for-volkswagen-group.html)，其中包含 Home Assistant 应用。我们希望马自达也能看到这种潜力。
