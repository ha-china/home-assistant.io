---
title: "0.19：增强脚本与 Alexa"
description: "Home Assistant 新版本包含大量升级，改进了我们处理脚本的方式，并让脚本可在包括自动化和 Alexa 在内的众多新组件中使用。"
date: 2016-05-07 11:06:00 -0700
date_formatted: "2016年5月7日"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

本次发布规模很大。到目前为止，我们的自动化和脚本一直非常静态。从今天开始，这一切都会变得更动态一些。

**脚本（Script）**现在可以在自动化中使用，也可以在响应 Alexa/Amazon Echo 时使用。这两个组件现在都会公开数据，供脚本模板使用（包括 `from_state`！）。通过将数据传递给脚本服务，即可向脚本实体传递数据。

```yaml
automation:
  trigger:
    platform: mqtt
    topic: some/notify/topic
  action:
    service: notify.notify
    data:
      message: {{ trigger.payload }}

automation 2:
  trigger:
    platform: state
    entity_id: light.hue
  action:
    service: notify.notify
    data:
      message: {{ trigger.to_state.name }} is now {{ trigger.to_state.state }}
```

**实体命名空间（Entity Namespace）**允许你影响特定平台的实体 ID。例如，通过以下配置，你可以将 `light.living_room` 变为 `light.holiday_home_living_room`：

```yaml
light:
  platform: hue
  entity_namespace: holiday_home
```

 - 自动化：动作支持[脚本语法][script syntax]（[@balloob]）
 - 自动化：向脚本模板公开 [`trigger` 变量][trigger-variable]（[@balloob]）
 - 脚本：允许在[脚本服务调用][script service calls]中为脚本模板传递变量（[@balloob]）
 - Alexa/Amazon Echo：动作支持[脚本语法][script syntax]（[@balloob]）
 - Alexa/Amazon Echo：向脚本模板[公开意图变量][expose intent variables]（[@balloob]）
 - 脚本语法：[现在支持条件][conditions now supported]以中断执行（[@balloob]）
 - 自动化：使用[新的条件语法][new condition syntax]（[@balloob]）
 - 脚本语法：新增两个条件 [`and`][con-and] 和 [`or`][con-or] 用于组合条件（[@balloob]）
 - 任意平台：允许设置[实体命名空间][entity namespace]以为实体 ID 添加前缀。（[@balloob]）
 - 开关：现在支持[树莓派通用 433 MHz GPIO 适配器][rpi-rf]（[@milaq]）
 - Z-Wave：使用更合理的默认值（[@danieljkemp]）
 - 媒体播放器：[Snapcast] 现在支持选择音源（[@happyleavesaoc]）
 - MySensors：大幅清理（[@MartinHjelmare]）
 - 二元传感器：[命令行传感器][Command line sensor]现在支持类别（[@fabaff]）
 - MQTT：[允许客户端密钥认证][allow client key authentication]（[@timharton]）
 - 传感器：[Forecast.io] 现在支持分钟级、小时级和每日摘要（[@aceat64]）
 - 媒体播放器：现在支持[先锋 AVR][Pioneer AVR]（[@kylehendricks]）
 - 开关：现在支持[宏碁投影仪][Acer Projectors]（[@deisi]）
 - 新增 [HVAC 组件][HVAC component]，支持 Z-Wave（[@turbokongen]）
 - 新增对 [OctoPrint] 的支持（[@w1ll1am23]）
 - Configuration.yaml 现在可以使用 `!env_var` 引用环境变量（[@bah2830]）
 - 锁：[Z-Wave][lock.zwave] 现在受支持（[@devdelay]）
 - 新增[Dweet 组件][Dweet component]用于导出数据（[@fabaff]）
 - 媒体播放器现在支持停止命令，并初步支持 Kodi（[@hmronline]）
 - Zigbee：现在支持推送更新（[@flyte]）
 - 带电池电量的 Wink 设备现在会显示电量（[@w1ll1am23]）
 - 模板：新增 [`as_timestamp`] 方法（[@srcLurker]）
 - API：新增 [`/api/discovery_info`]，包含基本的实例信息（[@robbiet480]）
 - 传感器：新增[Google 地图行程时间][Google Maps travel time]（[@Danielhiversen]）
 - HTTP：允许添加 [CORS 标头][CORS headers]（[@robbiet480]）
 - 传感器：新增 [Fitbit] 支持（[@robbiet480]）
 - 缺陷修复与调整由 [@turbokongen]、[@danieljkemp]、[@Danielhiversen]、[@TheRealLink]、[@persandstrom]、[@sander76]、[@fabaff]、[@ishults]、[@Bart274]、[@robbiet480]、[@Cinntax]、[@blackdog70]、[@gwendalg]、[@JshWright]、[@kylehendricks]、[@bradsk88]、[@shaftoe]、[@molobrakos]、[@bah2830]、[@nkgilley] 完成

[script syntax]: /getting-started/scripts/
[trigger-variable]: /getting-started/automation-templating/#available-trigger-data
[script service calls]: /integrations/script/#passing-parameters-in-service-calls
[expose intent variables]: /integrations/alexa/#configuring-home-assistant
[conditions now supported]: /getting-started/scripts-conditions/
[new condition syntax]: /getting-started/scripts-conditions/
[con-and]: /getting-started/scripts-conditions/#and-condition
[con-or]: /getting-started/scripts-conditions/#or-condition
[entity namespace]: /topics/platform_options/#entity-namespace
[rpi-rf]: /integrations/rpi_rf
[Forecast.io]: /integrations/darksky
[Snapcast]: /integrations/snapcast
[Command line sensor]: /integrations/sensor.command_line/
[allow client key authentication]: /integrations/mqtt/
[Pioneer AVR]: /integrations/pioneer
[Acer Projectors]: /integrations/acer_projector
[HVAC component]: /integrations/climate/
[OctoPrint]: /integrations/octoprint/
[Z-Wave]: /integrations/zwave/
[lock]: /integrations/lock/
[lock.zwave]: /integrations/zwave#lock
[Dweet component]: /integrations/dweet/
[`as_timestamp`]: /topics/templating/#home-assistant-template-extensions
[Google Maps travel time]: /integrations/google_travel_time
[CORS headers]: /integrations/http/
[Fitbit]: /integrations/fitbit
[@balloob]: https://github.com/balloob/
[@milaq]: https://github.com/milaq/
[@danieljkemp]: https://github.com/danieljkemp/
[@happyleavesaoc]: https://github.com/happyleavesaoc/
[@MartinHjelmare]: https://github.com/MartinHjelmare/
[@fabaff]: https://github.com/fabaff/
[@timharton]: https://github.com/timharton/
[@aceat64]: https://github.com/aceat64/
[@kylehendricks]: https://github.com/kylehendricks/
[@deisi]: https://github.com/deisi/
[@turbokongen]: https://github.com/turbokongen/
[@w1ll1am23]: https://github.com/w1ll1am23/
[@bah2830]: https://github.com/bah2830/
[@devdelay]: https://github.com/devdelay/
[@hmronline]: https://github.com/hmronline/
[@flyte]: https://github.com/flyte/
[@srcLurker]: https://github.com/srcLurker/
[@robbiet480]: https://github.com/robbiet480/
[@Danielhiversen]: https://github.com/Danielhiversen/
[@TheRealLink]: https://github.com/TheRealLink/
[@persandstrom]: https://github.com/persandstrom/
[@sander76]: https://github.com/sander76/
[@ishults]: https://github.com/ishults/
[@Bart274]: https://github.com/Bart274/
[@Cinntax]: https://github.com/Cinntax/
[@blackdog70]: https://github.com/blackdog70/
[@gwendalg]: https://github.com/gwendalg/
[@JshWright]: https://github.com/JshWright/
[@bradsk88]: https://github.com/bradsk88/
[@shaftoe]: https://github.com/shaftoe/
[@molobrakos]: https://github.com/molobrakos/
[@nkgilley]: https://github.com/nkgilley/

### 弃用

 - 自动化中的条件现在应使用 `condition:` 而不是 `platform:` 来指定要使用的条件。例如 `condition: state`。
 - RFXtrx 有新的配置格式。

旧的 RFXtrx 配置格式：

```yaml
  devices:
    123efab1:
      name: My DI.0 light device
      packetid: 1b2200000890efab1213f60
```

新的 RFXtrx 配置格式：

```yaml
  devices:
    1b2200000890efab1213f60:
      name: My DI.0 light device
```
