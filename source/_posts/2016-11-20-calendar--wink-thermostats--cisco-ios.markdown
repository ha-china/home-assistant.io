---
title: "0.33: 新增日历组件、Wink 温控器和 Cisco IOS"
description: "继续我们的异步升级，修复了大量 bug 并添加了一些新功能。"
date: 2016-11-20 00:04:05 +0000
date_formatted: "November 20, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-11-0.33/social.png
---

在本次发布中，我们将重点放在完成异步（async）升级上，并在此过程中修复了一堆 bug。

不过，如果一次新发布没有一些新东西，那就不算精彩了，这次发布也不例外。本次发布包含了由 [@mnestor] 开发的新日历组件。它现在支持 Google 日历，让你可以根据日历事件来自动化各种事情！

### 变更

- 新增[日历组件][google]，包括 Google 支持（[@mnestor]）
- 核心异步升级完成（[@pvizeli]）
- [Neato] 重构 + 传感器支持（[@turbokongen]）
- 设备追踪器：现已支持 [Swisscom Internet-Box][swisscom]（[@betrisey]）
- 设备追踪器 - Locative：新增[地图支持][locative]（[@danijelst]）
- [Emulated Hue] 现在会以变量的形式向被调用的脚本发送请求信息（[@bah2830]）
- Wink：现已支持[温控器][wink-climate]（[@w1ll1am23]）
- 灯光：新增用于自定义通信的 [MQTT template][mqtt-template] 平台（[@Diaoul]）
- [Wake on Lan switch] 现在可以配置自定义的 OFF 脚本（[@Chris-V]）
- 设备追踪器：现已支持 [Cisco IOS][cisco]（[@fbradyirl]）
- 传感器：支持 [PVOutput][pvoutput] 传感器（[@fabaff]）
- 传感器：显示连接到 [API 流][api-stream]的客户端数量（[@balloob]）
- 修复平台在事件循环中进行 I/O 操作的问题（[@balloob]、[@pvizeli]、[@lwis]、[@kellerza]）
- 开关 - [TP Link]：新增每日用电量（[@gonzalezcalleja]）
- 模板：新增用于解析时间的 `strptime` [模板函数][template function]（[@lwis]）
- [HTTP] 组件：修复 X-Forwarded-For 解析（[@mweinelt]）
- 开关 - [Command Line]：使用配置的 object_id 作为实体 ID（[@n8henrie]）
- [MQTT] 现已支持 birth 和 last will 消息（[@bestlibre]）
- 改进 slugify 对带重音字符的处理（[@magicus]）
- 安防控制面板 - [Envisalink]：新增按键服务（[@jnimmo]）
- 灯光 - [Hue]：新增服务，用于激活 Hue 应用中定义的场景（[@sdague]）

### 0.33.1 版本 - 11 月 20 日

 - 修复 Z-Wave 灯光（[@turbokongen]）

### 0.33.2 版本 - 11 月 22 日

 - 修复设备追踪器初始化（[@pvizeli]）
 - 修复 Discovery 初始化（[@pvizeli]）
 - 修复 TP-Link 开关（[@mweinelt]）
 - 修复 Z-Wave 灯光命名及可配置的刷新（[@jchapple]）
 - Neato 修复（[@turbokongen]）
 - 修复 Nest Protect 设备的"未知"状态（[@Khabi]）

### 0.33.3 版本 - 11 月 23 日

 - 每小时更新 Yr.no 实体（[@kellerza]）
- 将 Netdisco 升级到 0.7.7（修复 Synology 上的发现功能）
 - 修复发现功能的竞态条件（在 Wemo 上最明显）（[@balloob]）

### 0.33.4 版本 - 11 月 24 日

 - 将执行器线程池大小设置为 10（符合预期）（[@pvizeli]）

这应该能修复一些用户报告的偶发性性能问题。

### 不向后兼容的变更

 - 我们加入了一个影响实体 ID 生成方式的修复。这仅影响名称中带有重音字符的设备。这些字符不再被直接剔除，而是被替换为不带重音的版本。因此，`Tèst Mörê` 现在会变成 `test_more`，而不是 `tst_mr`。
 - 命令行开关现在将使用指定的对象 ID 作为其实体 ID，而不是基于名称生成。

### 报告问题

遇到了本次发布引入的问题？请在我们的 [issue tracker] 中报告。请确保填写问题模板中的所有字段。

[issue tracker]: https://github.com/home-assistant/home-assistant/issues
[@bah2830]: https://github.com/bah2830
[@balloob]: https://github.com/balloob
[@bestlibre]: https://github.com/bestlibre
[@betrisey]: https://github.com/betrisey
[@Chris-V]: https://github.com/Chris-V
[@danijelst]: https://github.com/danijelst
[@Diaoul]: https://github.com/Diaoul
[@fabaff]: https://github.com/fabaff
[@fbradyirl]: https://github.com/fbradyirl
[@gonzalezcalleja]: https://github.com/
[@jnimmo]: https://github.com/jnimmo
[@kellerza]: https://github.com/kellerza
[@lwis]: https://github.com/lwis
[@magicus]: https://github.com/magicus
[@mnestor]: https://github.com/mnestor
[@mweinelt]: https://github.com/mweinelt
[@n8henrie]: https://github.com/n8henrie
[@pvizeli]: https://github.com/pvizeli
[@sdague]: https://github.com/sdague
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@jchapple]: https://github.com/jchapple
[@Khabi]: https://github.com/Khabi

[api-stream]: /integrations/sensor.websocket_api
[cisco]: /integrations/cisco_ios
[Command Line]: /integrations/switch.command_line/
[Envisalink]: /integrations/envisalink/
[google]: /integrations/calendar.google/
[Hue]: /integrations/hue
[locative]: /integrations/locative
[mqtt-template]: /integrations/light.mqtt
[mqtt-will]: /integrations/mqtt/
[pvoutput]: /integrations/pvoutput
[swisscom]: /integrations/swisscom
[TP Link]: /integrations/tplink
[wink-climate]: /integrations/wink#climate
[neato]: /integrations/neato/
[Emulated Hue]: /integrations/emulated_hue/
[Wake on Lan switch]: /integrations/wake_on_lan#switch
[template function]: /topics/templating/#home-assistant-template-extensions
[HTTP]: /integrations/http/
[MQTT]: /integrations/mqtt/
