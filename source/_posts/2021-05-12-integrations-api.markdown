---
title: "Why Home Assistant doesn't have an external API for integrations"
description: "How our API design promotes an open IoT ecosystem."
date: 2021-05-12 00:00:00
date_formatted: "May 12, 2021"
author: Paulus Schoutsen
author_twitter: balloob
categories: Public-Service-Announcement
og_image: /images/blog/2021-05-integrations-api/social.png
---
Home Assistant 是全球最大的家庭自动化平台，可与[超过 1900 种不同的设备和服务](/integrations/)通信。Home Assistant 通过"集成"与它们协同工作。

每个集成都在 Home Assistant 内部运行。它们将设备的数据转换为 Home Assistant 能够理解的数据，并将来自 Home Assistant 的命令转发回设备。为此，设备或服务需要具备应用程序编程接口（API）。

设备或服务无法在没有集成的情况下通过 Home Assistant API 提供灯光、开关或其他设备类型。虽然可以伪造，但无法正常工作。出于互操作性的考虑，我们明确没有添加这一功能。

如果 Home Assistant 提供这一选项，设备和服务将不再需要创建用于控制的 API——它们只需实现我们的即可。这会造成供应商锁定，将其他家庭自动化平台拒之门外，并损害开放的物联网生态系统。

你应该能够不受任何限制地访问你设备上的数据。要求使用特定的应用程序才能获取你的数据并不是解决方案。

我们的目标是打造一个所有智能设备都可以在本地管理的家。

这一立场在短期内会让我们受损，因为我们获得的集成会更少。对制造商来说，创建 API 和 Home Assistant 集成需要更多工作。

但从长远来看，用户将是赢家。具备本地 API 的设备在 10 年后仍能正常工作，也不会有人因为某些设备只能与 Home Assistant 配合使用而被供应商锁定所挟持。

_关于 Home Assistant API 的说明：Home Assistant 确实有[一个 API](https://developers.home-assistant.io/docs/api/websocket/)，只是不面向集成。它允许你实时访问你的所有数据。我们还提供了一个[数据科学门户](https://data.home-assistant.io/)，记录了如何查询存储在磁盘上的历史数据。_
