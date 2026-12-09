---
title: "Nest 来了！"
description: "Home Assistant 已将 Nest 加入其支持的产品列表。"
date: 2015-01-13 08:29:04 -0800
date_formatted: January 13, 2015
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

在大部分时间里，Home Assistant 的主要关注点一直是存在检测、灯光和开关。但随着我们不断扩展支持的设备，情况已经不同了。今天，我们很自豪地推出由 [Stefano Fiorini](https://github.com/sfiorini) 贡献的 Home Assistant Nest 温控器集成！

<p class='img'>
  <img src='/home-assistant/images/screenshots/nest-thermostat-card.png' />
</p>

新的集成由两部分组成：一个通用的温控器组件和一个 Nest 平台实现。初始版本提供了一个只读卡片以及控制它的服务。计划在未来从温控器卡片和更多信息对话框中添加温度和离家模式控制。在内部，我们使用 Python 包 [python-nest by jkoelker](https://github.com/jkoelker/python-nest) 来与 Nest 通信。

如果你拥有 Nest 温控器，请在你的 `home-assistant.conf` 中添加以下几行：

```conf
[thermostat]
platform=nest
username=YOUR_USERNAME
password=YOUR_PASSWORD
```
