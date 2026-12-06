---
title: "更新程序（Updater）详解"
description: "关于最近更新程序组件变更的说明"
date: 2016-10-25 21:30:00 UTC
date_formatted: "October 25, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories: Organization
---

上周六，我们发布了 [Home Assistant 0.31][0.31]，其中包含改进后的更新程序组件，它会通过 Home Assistant 服务器检查新版本。我们希望向社区通报其推广情况，并解答一些已经出现的问题。作为版本检查的一部分，除非您选择退出，否则有关您操作系统和 Python 版本的匿名信息将被提交到 Home Assistant 服务器。

<!--more-->
## 我们为什么更改更新程序
此次变更由两个重要因素驱动。

### 提升用户的安全性。

作为用户，如果您正在运行的 Home Assistant 版本中包含存在已知安全缺陷的组件，您将能够收到通知。

虽然我们希望不必经常使用此功能，但能够联系到受影响的用户对我们来说非常重要。过去我们曾有过一次这样的需求。由于一个 bug，forecast.io 传感器发出了大量的 API 请求，导致我们的一些用户因超出免费配额而被收费。

请注意，此功能尚未完成，但将在未来的版本中提供。

### 将资源集中在重要的地方

作为 Home Assistant 的开发者，我们将能够了解 Home Assistant 运行在什么样的环境中。以下是一些我们此前没有的数据点：

- 实例总数
- 正在使用哪些操作系统版本和变体
- Python 版本
- 哪种方式更受欢迎：Docker、Virtualenv 还是裸机安装？
- 我们新的 [Raspberry Pi 镜像][rpi-image] 有多受欢迎？


## 我们为什么用 GeoIP 查询您的 IP 地址
我们存储城市信息，以便了解我们的用户来自哪里。这些信息将用于让我们更好地了解用户的来源。这将帮助我们收集数据，以判断例如是否应该优先考虑国际化。此外，我们之前在 `sun` 组件中有一个恼人的 bug，导致位于特定纬度以上的用户每天多次发生崩溃。如果当时更新程序组件已经就位，我们本可以只向他们发送特殊的优先更新通知。

正如发布博客文章中所述，位置信息_并非_由您本地的 Home Assistant 安装提供，而是通过将您的 IP 地址与 [MaxMind 创建的 GeoLite2 数据][geolite] 进行比对获得的。根据他们的文档：

> IP 地理定位本质上是不精确的。位置通常接近人口中心。GeoIP 数据库提供的任何位置都不应用于识别特定地址或住户。

## 为什么它默认启用
我们决定默认启用它，因为我们认为所收集的信息并无危害。我们理解并非所有人都会同意我们的看法，因此我们提供了[多种退出方式][opt-out]。

在我们的短期计划中，将在前端添加一个控制此功能的选项。

[0.31]: /blog/2016/10/22/flash-briefing-updater-hacktoberfest/#comment-2965607849
[geolite]: https://dev.maxmind.com/geoip/geoip2/geolite2/
[opt-out]: /integrations/updater/
[rpi-image]: /blog/2016/10/01/we-have-raspberry-image-now/
