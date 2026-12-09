---
title: "0.29: 🎈 异步、SleepIQ、OpenALPR、EmonCMS、股票和植物"
description: "迁移至异步架构，支持 SleepIQ、OpenALPR 和 EmonCMS，以及其他好东西。"
date: 2016-09-29 03:04:05 +0000
date_formatted: "September 29, 2016"
author:
  - Paulus Schoutsen
  - Fabian Affolter
author_twitter: balloob
categories:
- Release-Notes
- Core
---

两周前，9 月 17 日是我们三周年纪念日。在这段时间里，Home Assistant 从一个在日落时打开我家灯光的简单脚本，成长为一个超棒的开源项目，拥有开源项目所能期望的最好的社区。本次发布包含了来自共 **50** 位不同贡献者的新功能、错误修复和性能优化！我们还成功在 GitHub 上突破了 1000 个 fork。势头正劲！

这是一个重大版本，因为我们彻底重构了 Home Assistant 的内部机制。当我最初编写 Home Assistant 时，还在摸索 Python 的方方面面，我采用了一种自己熟悉的、适用于有许多活动部件的应用程序的方法：线程和锁。这种方法多年来一直很好地服务于我们，但它比实际需要的要慢，尤其是在硬件受限的情况下。

当 [@bbangert] 出现并承担起将核心迁移到异步编程这项艰巨任务时，这一切都改变了。他做得非常出色，我很高兴地告诉大家，初步移植已经完成并包含在本次发布中！除此之外，我们还同时保持了简单直观的 API。我们仍在将越来越多的组件迁移到异步 API，因此请期待在接下来的版本中会有更多提速和精彩功能。

### SleepIQ 和 OpenALPR

现在支持两个超酷的新事物：床和车牌。[@technicalpickles] 创建了一个 [SleepIQ] 组件，让你可以监控床的传感器数据。[@pvizeli] 添加了基于 [OpenALPR] 的车牌识别！这意味着你现在可以收到通知，知道哪辆车停在你的车道上或车库里。我也想借此机会向 [@pvizeli] 致以崇高的敬意，感谢他成为我们社区如此出色的一员。他在六月底加入我们，从那以后一直在帮助消灭错误和添加精彩功能（已经有 65 个 pull request 了！）。

### 配置验证

在 voluptuous 方面我们也取得了很大进展。我们完全移除了旧版配置辅助工具，并在需要迁移的 346 个组件和平台中迁移了 323 个！这意味着某些组件的配置略有变化，请务必查看底部的向后不兼容更改部分以获取更多信息。感谢大家审查 Pull request、测试更改并报告问题。

### 延迟发布

你可能已经注意到，本次发布延迟了 5 天。这是由于 Python 解释器中一个罕见且难以重现的问题。非常感谢所有花费无数时间研究、调试和修复此问题的人：[@bbangert]、[@turbokongen]、[@lwis]、[@kellerza]、[@technicalpickles]、[@pvizeli]、[@persandstrom] 和 [@joyrider3774]。我很感激你们所有人都是 Home Assistant 社区的一员。

### 隐藏自动化规则

从 0.28 开始，[自动化规则](/home-assistant/blog/2016/09/10/notify-group-reload-api-pihole/#reload-automation-rules)可以直接从前端重新加载。

### 所有更改

<img src='/home-assistant/images/supported_brands/emoncms.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/sleepiq.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/openalpr.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- 将核心从基于线程转换为基于异步（[@bbangert]、[@balloob]）
- 新增 [SleepIQ] 支持（[@technicalpickles]）
- 窗帘（Cover）：现在支持 [Vera]（[@pavoni]）
- 温控（Climate）：现在支持 Vera [温控][climate]设备（[@robjohnson189]）
- 温控（Climate）：现在支持 [MySensors]（[@kaustubhphatak]）
- 使用[键盘快捷键][keyboard_remote]控制 Home Assistant（[@deisi]）
- 更多 voluptuous 配置验证（[@fabaff]、[@kellerza]、[@balloob]）
- 新增 Nuimo 控制器支持（[@gross1989]）
- 传感器：BOM 天气组件（[@tinglis1]）
- 自动化：添加了隐藏实体的选项（[@milaq]）
- 传感器：现在支持 [Emoncms] 数据源（[@joyrider]）
- 传感器：现在支持 Mi Flora [植物][plant]传感器（[@open-homeautomation]）
- 日志（Logbook）：允许[过滤][filtering]实体并隐藏已隐藏的实体（[@wokar]）
- 通知（Notify）：添加了 [Kodi] 支持（[@chrom3]）
- 通知（Notify）：添加了对 [Simplepush] 的支持（[@fabaff]）
- 传感器：现在支持 [KNX] 传感器（[@daBONDi]）
- [Wink] 改进（[@w1ll1am23]）
- [ISY] 改进（[@Teagan42]）
- 在配置验证错误消息中链接相关文档（[@fabaff]）
- 大幅提升模板性能（[@balloob]、[@pvizeli]）
- 通知（Notify）- [Slack]：支持用户名/图标（[@Khabi]）
- MQTT 房间检测：现在支持离开（Away）[超时][timeout]（[@mKeRix]）
- 温控（Climate）：[Nest] 现在可以控制风扇（[@jawilson]）
- Modbus：对 [Modbus] 开关和传感器进行了大规模清理（[@persandstrom]）
- HTTP：允许来自白名单 IP 地址的[免密码][passwordless]登录（[@Danielhiversen]）
- 传感器：现在支持 Yahoo! Finance 股票（[@tchellomello]）
- 传感器：根据收到的[电子邮件][email]设置值（[@sam-io]）
- 灯光（Light）：现在支持白色值（@mxtra、[@MartinHjelmare]）
- [InfluxDB] 现在允许附加额外数据（[@lwis]）
- [OpenALPR] 支持（[@pvizeli]）
- 由 [@fabaff]、[@w1ll1am23]、[@turbokongen]、[@clach04]、[@mKeRix]、[@pvizeli]、[@DavidLP]、[@nvella]、[@Teagan42]、[@ericwclymer]、[@wokar]、[@kellerza]、[@nkgilley]、[@jawilson]、[@Danielhiversen]、[@ej81]、[@danieljkemp]、[@balloob]、[@philhawthorne]、[@LinuxChristian]、[@milas]、[@simonszu]、[@Cinntax]、[@irvingwa]、[@sytone]、[@kk7ds]、[@robbiet480] 贡献的小功能和错误修复。

### 热修复 0.29.1 - 9 月 29 日

- 修复 Nest 温控平台中的拼写错误。[我们仍在遇到 Nest 的问题。][nest-issues]（[@tchellomello]）

### 热修复 0.29.2 - 9 月 29 日

 - InfluxDB 配置修复（[@fabaff]，由 [@lwis] 报告）
 - Netatmo 配置修复（[@jabesq]）

### 热修复 0.29.3 - 9 月 29 日

 - Hue 配置修复（[@pvizeli]）

### 热修复 0.29.4 - 9 月 30 日

 - Alexa 配置修复（[@balloob]，由 [@lwis] 报告）
 - Envisalink 发现修复（[@cinntax]）
 - Acer 投影仪配置修复（[@pvizeli]）

### 热修复 0.29.5 - 9 月 30 日

 - 修复温控（Climate）Nest 平台（[@tchellomello]、[@jawilson]）

### 热修复 0.29.6 - 10 月 1 日

 - 修复段错误（[@bbangert]）🎉
 - 修复 `data_template` 中的嵌套模板会被错误缓存的问题（[@balloob]）

### 热修复 0.29.7 - 10 月 5 日

 - 修复 SIGTERM 和 SIGHUP 信号的处理（修复 Systemd 重启问题）（[@pvizeli]）

### 向后不兼容的更改

 - 模板方法 `now` 和 `utcnow` 已从变量更改为方法。要获取当前时间，请将 `now` 替换为 `now()`。
 - `yahooweather` 的默认名称现在是 `yweather`。此外，最低和最高温度现在正确地称为 `Temperature Min` 和 `Temperature Max`。
 - `ffmpeg` 现在是一个用于集中管理某些事物的组件。所有 `ffmpeg_bin` 选项都已从平台移至此组件。
 - [X10] 灯光的配置已更改。
 - 对于 Wink，请确保你的配置只包含访问令牌，如[文档][Wink]中所示。
 - Nest 传感器的 'mode' 已重命名为 'operation_mode'。

### 如果你需要帮助...
...请随时使用我们的[论坛](https://community.home-assistant.io/)或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论，但更建议你使用前述的沟通渠道。谢谢。

[nest-issues]: https://github.com/home-assistant/home-assistant/issues/3574
[@jabesq]: https://github.com/jabesq
[@joyrider3774]: https://github.com/joyrider3774
[@balloob]: https://github.com/balloob
[@bbangert]: https://github.com/bbangert
[@chrom3]: https://github.com/chrom3
[@Cinntax]: https://github.com/Cinntax
[@clach04]: https://github.com/clach04
[@daBONDi]: https://github.com/daBONDi
[@Danielhiversen]: https://github.com/Danielhiversen
[@danieljkemp]: https://github.com/danieljkemp
[@DavidLP]: https://github.com/DavidLP
[@deisi]: https://github.com/deisi
[@ej81]: https://github.com/ej81
[@ericwclymer]: https://github.com/ericwclymer
[@fabaff]: https://github.com/fabaff
[@gross1989]: https://github.com/gross1989
[@irvingwa]: https://github.com/irvingwa
[@jawilson]: https://github.com/jawilson
[@joyrider]: https://github.com/joyrider
[@kaustubhphatak]: https://github.com/kaustubhphatak
[@kellerza]: https://github.com/kellerza
[@Khabi]: https://github.com/Khabi
[@kk7ds]: https://github.com/kk7ds
[@LinuxChristian]: https://github.com/LinuxChristian
[@lwis]: https://github.com/lwis
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@milaq]: https://github.com/milaq
[@milas]: https://github.com/milas
[@mKerix]: https://github.com/mKerix
[@nkgilley]: https://github.com/nkgilley
[@nvella]: https://github.com/nvella
[@open-homeautomation]: https://github.com/open-homeautomation
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@philhawthorne]: https://github.com/philhawthorne
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@robjohnson189]: https://github.com/robjohnson189
[@sam-io]: https://github.com/sam-io
[@simonszu]: https://github.com/simonszu
[@sytone]: https://github.com/sytone
[@tchellomello]: https://github.com/tchellomello
[@Teagan42]: https://github.com/Teagan42
[@technicalpickles]: https://github.com/technicalpickles
[@tinglis1]: https://github.com/tinglis1
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@wokar]: https://github.com/wokar

[climate]: /integrations/vera
[email]: /integrations/imap_email_content/
[Emoncms]: /integrations/emoncms
[filtering]: /integrations/logbook/
[InfluxDB]: /integrations/influxdb/
[ISY]: /integrations/isy994/
[KNX]: /integrations/sensor.knx/
[Kodi]: /integrations/kodi
[Modbus]: /integrations/modbus/
[Nest]: /integrations/nest/
[OpenALPR]: /integrations/openalpr_local/
[passwordless]: /integrations/http/
[Simplepush]: /integrations/simplepush
[Slack]: /integrations/slack
[SleepIQ]: /integrations/sleepiq/
[timeout]: /integrations/mqtt_room
[Vera]: /integrations/vera
[Wink]: /integrations/wink/
[plant]: /integrations/miflora
[MySensors]: /integrations/climate.mysensors/
[keyboard_remote]: /integrations/keyboard_remote
[X10]: /integrations/x10
