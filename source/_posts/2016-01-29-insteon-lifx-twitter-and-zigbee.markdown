---
title: "0.12：Insteon、LIFX、Twitter 和 Zigbee"
description: "Home Assistant 0.12 带来了改进的组织工具，并使使用 Python 编写自动化更加容易。"
date: 2016-01-30 00:22:00 -0800
date_formatted: "January 30, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-01-release-12/social.png
---

又一个冲刺（sprint）已经结束，而我们似乎一点也没有放慢脚步 🚀。0.12 充满了新组件、平台和组织方面的新增功能。

我想特别感谢 [Greg Dowling (@pavoni)][@pavoni]，因为每个版本都包含他的新工作。他不断为新平台添加支持，或改进现有组件和平台的可靠性。继续保持出色的工作！

此版本包含一个经常被请求的功能：能够在前端的不同标签页中组织实体。请查看[演示][the demo]了解实际效果，并在[分组文档][group]中阅读更多关于如何开始的信息。

<p class='img'>
<a href='/home-assistant/demo/'><img src='/home-assistant/images/blog/2016-01-release-12/views.png'></a>
前端中新视图的示例。<a href='/home-assistant/integrations/group/'>了解更多。</a>
</p>

<img src='/home-assistant/images/supported_brands/insteon.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/lifx.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/twitter.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/zigbee.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 二进制传感器：新增 [command sensor]（[@Bart274]）
 - [Nest] 支持已扩展，包含传感器和二进制传感器（[@joshughes]）
 - 灯光：[LIFX] 平台已添加（[@TangoAlpha]）
 - 通知：[Twitter] 平台已添加（[@HydrelioxGitHub]）
 - 传感器：[Template] 平台已添加（[@pavoni]）
 - 开关：[Wink] 平台现在支持警报器（[@w1ll1am23]）
 - 已添加 [Insteon hub] 支持（[@FreekingDean]）
 - 已添加 [Statsd] 组件（[@michaelkuty]）
 - 灯光：[Rfxtrx] 平台现在支持调光（[@turbokongen]）
 - 时间调度（包括 [time automation]）现在支持间隔（例如 `/5`）（[@kennedyshead]）
 - 传感器：已添加 [onewire] 支持（[@deisi]）
 - 已添加 [Zigbee] 支持（[@flyte]）
 - 设备跟踪器：[OwnTracks] 现在可以跟踪 iBeacons（[@pavoni]）
 - 通知：已添加 Google Voice SMS 平台（[@w1ll1am23]）
 - 已向 `homeassistant`、`switch`、`light` 和 `media_player` 添加切换服务（[@rmkraus]）
 - 已添加 [Thermostat] 服务以控制风扇（[@auchter]）
 - 改进的 Python 自动化：事件辅助函数现在也可作为自定义组件的装饰器使用（[@rmkraus]）
 - 前端：已添加对标签页的支持，以显示您房屋的[不同视图][group]（[@balloob]）
 - 错误修复由 [@molobrakos]、[@MartinHjelmare]、[@pavoni]、[@trollkarlen]、[@zmrow]、[@maddox]、[@persandstrom]、[@happyleavesaoc]、[@balloob]、[@fabaff]、[@stefan-jonasson]、[@haraldnagel] 完成。

[the demo]: /demo/
[command sensor]: /integrations/command_line/
[Insteon hub]: /integrations/insteon/
[LIFX]: /integrations/lifx
[Nest]: /integrations/nest/
[onewire]: /integrations/onewire
[OwnTracks]: /integrations/owntracks
[Rfxtrx]: /integrations/rfxtrx#lights
[Statsd]: /integrations/statsd/
[Template]: /integrations/template
[Thermostat]: /integrations/climate/
[time automation]: /getting-started/automation-trigger/#time-trigger
[Twitter]: /integrations/twitter
[Wink]: /integrations/wink/
[Zigbee]: /integrations/zigbee/
[group]: /integrations/group/
[@auchter]: https://github.com/auchter
[@balloob]: https://github.com/balloob
[@Bart274]: https://github.com/Bart274
[@deisi]: https://github.com/deisi
[@fabaff]: https://github.com/fabaff
[@flyte]: https://github.com/flyte
[@FreekingDean]: https://github.com/FreekingDean
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@haraldnagel]: https://github.com/haraldnagel
[@HydrelioxGitHub]: https://github.com/HydrelioxGitHub
[@joshughes]: https://github.com/joshughes
[@kennedyshead]: https://github.com/kennedyshead
[@maddox]: https://github.com/maddox
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@michaelkuty]: https://github.com/michaelkuty
[@molobrakos]: https://github.com/molobrakos
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@rmkraus]: https://github.com/rmkraus
[@stefan-jonasson]: https://github.com/stefan-jonasson
[@TangoAlpha]: https://github.com/TangoAlpha
[@trollkarlen]: https://github.com/trollkarlen
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@zmrow]: https://github.com/zmrow

### 向后不兼容的更改
 - Nest 配置已从 thermostat 移至 [Nest 组件][Nest]。
 - Z-Wave 设备的实体 ID 现在以确定性方式生成，导致从本版本开始所有 ID 都会改变。这是一次性更改。[（在 0.31 中再次更改）](/home-assistant/blog/2016/10/22/flash-briefing-updater-hacktoberfest/)
