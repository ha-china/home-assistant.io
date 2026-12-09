---
title: "0.14：Steam、D-Link 智能插座和 Neurio 能源传感器"
description: "Home Assistant 0.14 已发布。"
date: 2016-02-27 14:15:00 -0800
date_formatted: "February 28, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-02-release-14/social.png
---

又过了两周，这意味着是时候发布新版本了：0.14！

<img src='/home-assistant/images/supported_brands/neurio.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/dlink.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/steam.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='90' />

 - 通知：新增[命令行平台][notify.command_line]（[@stefan-jonasson]）
 - 传感器：[Verisure] 现已支持鼠标检测器（[@turbokongen]）
 - 核心：实体现在可以声明其状态表示是否正确（[@balloob]）
 - 传感器：新增 [TCP][sensor.tcp] 平台（[@flyte]）
 - 二进制传感器：新增 [TCP][binary_sensor.tcp] 平台（[@flyte]）
 - 传感器：现已支持 [Neurio energy sensor]（[@infamy]）
 - 二进制传感器：新增 [nx584] 支持（[@kk7ds]）
 - 改进并阐明 CI 测试（[@sdague]）
 - 自动化：状态[触发器]和[条件]现在接受可选的 `for` 配置参数，用于仅在状态在特定时间段内未发生变化时才触发（[@pavoni]、[@stefan-jonasson]）
 - 传感器：新增 [Nest] 天气数据（[@w1ll1am23]）
 - 设备追踪器：现已支持 [Ubiquiti Unifi]（[@kk7ds]）
 - 二进制传感器：现已支持 [MySensors]（[@MartinHjelmare]）
 - 二进制传感器：现已支持 [Bloomsky]（[@balloob]）
 - 二进制传感器：现已支持 [Z-Wave]（[@tpatja]）
 - 开关：现已支持 [D-Link smart plugs]（[@LinuxChristian]）
 - 脚本：新增切换支持（[@Andythigpen]）
 - 灯光：现已支持 [Wemo]（[@jaharkes]）
 - 卷帘：新增命令行平台（[@t30]）
 - 传感器：现已支持 [Steam]（[@GreenTurtwig]）
 - 二进制传感器：现已支持 [Wink]（[@w1ll1am23]）
 - 演示已更新（[@kfgoode]）
 - 前端：全新的摄像头界面（[@balloob]）

<p class='img'>
  <img src='/home-assistant/images/blog/2016-02-release-14/screenshot-webcam.png'>
  摄像头画面现已直接嵌入前端。
</p>

### 向后不兼容的变更
 - 组件：Simple Alarm 已被移除。仍可在 cookbook 中使用。
 - 脚本：打开一个已处于开启状态的[脚本]现在为空操作，而不再跳过当前延迟。
 - Wemo 开关现在必须通过主 [Wemo component] 进行设置
 - [switch][switch.cmd]、[sensor][sensor.cmd] 和 [binary_sensor][binary_sensor.cmd] 的命令行平台已重命名为 `command_line`。
 - rfxtrx 传感器的实体 ID 将发生一次性变更，以迁移到稳定的格式。更多详情请参阅[文档][sensor.rfxtrx]。

[sensor.rfxtrx]: /integrations/rfxtrx#sensors
[notify.command_line]: /integrations/notify.command_line/
[Verisure]: /integrations/verisure
[binary_sensor.tcp]: /integrations/tcp#binary-sensor
[sensor.tcp]: /integrations/tcp#sensor
[Neurio energy sensor]: /integrations/neurio_energy
[nx584]: /integrations/nx584#binary-sensor
[triggers]: /getting-started/automation-trigger/#state-trigger
[conditions]: /getting-started/automation-condition/#state-condition
[Nest]: /integrations/nest#sensor
[Ubiquiti Unifi]: /integrations/unifi
[MySensors]: /integrations/binary_sensor.mysensors/
[Bloomsky]: /integrations/bloomsky#binary-sensor
[Z-Wave]: /integrations/zwave
[D-Link smart plugs]: /integrations/dlink
[Wemo]: /integrations/wemo
[Steam]: /integrations/steam_online
[Wink]: /integrations/wink#binary-sensor
[script]: /integrations/script/
[Wemo component]: /integrations/wemo/
[switch.cmd]: /integrations/switch.command_line/
[sensor.cmd]: /integrations/sensor.command_line/
[binary_sensor.cmd]: /integrations/command_line

[@stefan-jonasson]: https://github.com/stefan-jonasson
[@turbokongen]: https://github.com/turbokongen
[@balloob]: https://github.com/balloob
[@flyte]: https://github.com/flyte
[@infamy]: https://github.com/infamy
[@kk7ds]: https://github.com/kk7ds
[@sdague]: https://github.com/sdague
[@pavoni]: https://github.com/pavoni
[@w1ll1am23]: https://github.com/w1ll1am23
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@tpatja]: https://github.com/tpatja
[@LinuxChristian]: https://github.com/LinuxChristian
[@Andythigpen]: https://github.com/Andythigpen
[@jaharkes]: https://github.com/jaharkes
[@t30]: https://github.com/t30
[@GreenTurtwig]: https://github.com/GreenTurtwig
[@kfgoode]: https://github.com/kfgoode
