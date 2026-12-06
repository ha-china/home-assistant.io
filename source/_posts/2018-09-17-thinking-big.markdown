---
title: "Thinking Big"
description: "Today we're turning 5 years old. It's time to set some goals."
date: 2018-09-17 01:01:00
date_formatted: "September 17, 2018"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
og_image: /images/blog/2018-09-thinking-big/social.png
---
今天是 Home Assistant 成立 5 周年的日子。我想在这篇文章中不仅回顾过去 5 年，还要展望前方的路：我们要走向何方，我们希望 Home Assistant 成为什么。

Home Assistant 的诞生并非源于某种理念。我开发它是因为我买了一些智能灯，想用脚本来控制它们。我将那个脚本开源，一切便由此发展而来。随着 Home Assistant 的成长，我们周围的世界也在成长，我自己也在成长。

自 Home Assistant 诞生以来，市面上出现了许多物联网产品。遗憾的是，这些产品的趋势是把所有数据发送到云端，然后从云端管理你的家。我逐渐意识到，开发一款注重隐私和本地控制的产品并不符合大公司的利益。我们的数据对它们来说太有价值了。

我不喜欢这种趋势。我不愿看到我们越来越多的数据被少数巨头公司囤积，集中到少数几个系统中，并被用来影响我们在网络上的待遇。这是我们的生活、我们的数据，我们应该掌控它们，而不是被某些为提升用户参与度而优化的算法所掌控。

因此，我想为 Home Assistant 提出一个目标。这个目标将决定平台在未来几年的演进方向。

<!--more-->
## 目标

我们的目标是打造一个以人为本的家庭自动化平台。一个开源的、优先考虑隐私和本地控制的平台。

 - **隐私。** 你的所有数据都将存储在本地。
 - **本地控制。** 所有逻辑都将在本地运行。只有在需要时才会调用云端。
 - **开源。** 该平台对用户和公司均免费开放。选择注重隐私的平台而非基于云端的平台的人越多，对我们而言就越是一场胜利。
 - **互操作性。** 该平台实现了 API，以便轻松共享数据。我们希望你的数据能够供你想要的任何其他应用程序使用。

## 为实现这一目标我们将要构建什么

很多东西！不过，以下是我最热衷的一些事项：

 - 远程连接到你的实例，以便在外出时控制 Home Assistant。我们将使用端到端加密，确保云端无法读取你的数据。该功能由 Home Assistant Link（前身为 Home Assistant Cloud）提供支持，因此你只需登录即可使用。这是云端接下来要开发的功能。
 - 归因。我们最近添加了用户和上下文功能。下一步是在日志簿中显示是哪个用户进行了哪项更改。
 - 权限。利用同样的用户和上下文功能，我们还将能够针对用户限制对实体的访问。
 - 改进的设备管理。我们最近在 Home Assistant 中添加了设备。作为用户，你将能够把设备放入区域、查看哪些实体属于某个设备，并确保你的实体保持最新。
 - 易用性。我们希望让 Hass.io 尽可能运行在更多的设备上，让人们能够非常轻松地开始打造一个注重隐私的家。
 - 集成 Mozilla 的 [Web Things API]，以便更轻松地与其他家庭自动化平台交互。新引入的设备管理功能使其与 Web Things 数据模型完美契合。
 - 云端透明度。我们希望让用户能够看到哪些数据正与 Amazon Alexa 和 Google Home 的云端共享。
 - 更好的 Z-Wave。我们目前的集成还有改进的空间。Z-Wave 的所有者已宣布推出公开的 SDK，我们应该探索利用它来实现与 Home Assistant 的集成。

## 为实现这一目标我们还需要什么

Home Assistant 的发展已经超出了我们所能期望人们在业余时间处理的范围。我们希望保持社区友好、代码质量高、升级顺畅、文档及时更新以及平台安全。

在 Ubiquiti，我们找到了一个目标一致的优秀合作伙伴。他们在 4 月聘请我全职从事 Home Assistant 的开发工作，这已经带来了长足的进展——包括上面列出的一些改进。但仅有一名全职员工是不够的。

因此，我创办了一家新公司来筹集资金，帮助 Home Assistant 实现其目标：[Nabu Casa, Inc][nabu-home]。该公司将以每月 5 美元的订阅费运营 Home Assistant Link。收入将用于扩展云端功能、资助 Home Assistant 网站和社区的基础设施，并支付全职员工的报酬，让他们为 Home Assistant 贡献力量以实现其目标。

<div style='max-width: 250px; margin: 0 auto'><img src='/images/blog/2018-09-thinking-big/logo-text.svg' style='border: 0; box-shadow: none' alt='Logo of Nabu Casa, Inc'>
</div>

Nabu Casa, Inc. 将仅靠其订阅者提供资金。这样就能保证我们所做的都是对用户最有利的事情，因为用户正是提供资金的人。我们不会从投资者那里筹集任何资金。大资本往往更关心如何赚更多的钱，而不是人和隐私。我们需要保持掌控权，以确保我们的目标得以实现。

如果你在过去 9 个月里一直是 Home Assistant Link 的用户，我们要感谢你参与我们的公开测试。所有公开测试的成员都将自动加入免费试用，并可以再多使用一个月的 Home Assistant Link，直到 10 月 17 日，无需对 Home Assistant 做任何更改。如果你在试用结束前没有输入任何支付信息，你将失去对 Home Assistant Link 的访问权限。

更多信息：

 - [Nabu Casa, Inc 主页][nabu-home]
 - [管理你的 Home Assistant Link 账户][nabu-account]

## 常见问题

### 使用 Home Assistant 和 Hass.io 需要付费吗？

不需要。Home Assistant 是开源的，可免费安装，这一点不会改变。只有云服务将成为付费订阅的一部分。

### Home Assistant 和 Hass.io 会继续保持开源吗？

会。Nabu Casa 将只负责 Home Assistant Link，并将投入资源帮助 Home Assistant 实现其目标，并为其基础设施支付费用。

### 为什么不接受捐赠？

依赖捐赠意味着无法为员工制定预算，除非让他们及其家人承担月底领不到工资的风险。

### Home Assistant Link 是开源的吗？

Home Assistant Link 的大部分是开源的。Alexa 技能的源代码在[这里](https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/integrations/alexa/smart_home.py)（手动设置说明在[这里](https://github.com/mike-grant/haaska/)），Google Assistant 的源代码在[这里](https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/integrations/google_assistant/smart_home.py)（手动设置说明在[这里](/integrations/google_assistant/)）。我们的账户页面和中继服务（relayer）不是开源的。

### 你们会提供一次性付费的终身计划吗？

不会。对云服务而言，终身计划就是一种金字塔骗局。这意味着新订阅者在为终身用户的成本买单。

### 我觉得就我所得到的服务而言，价格太高了

未来会添加新功能，而价格不会上涨。我们计划发布的下一个功能是对你实例的加密远程访问。

订阅费不仅仅涵盖运行 Home Assistant Link 的成本。收入还将用于支付运行 Home Assistant 和社区论坛的基础设施费用。

[nabu-home]: https://www.nabucasa.com
[nabu-account]: https://account.nabucasa.com
[Web Things API]: https://iot.mozilla.org/wot/
