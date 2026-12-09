---
title: "0.10：Amazon Echo、iCloud、Dweet.io、Twitch 以及模板支持！"
description: "Home Assistant 0.10 已发布，新增了大量组件以及全新的模板支持。"
date: 2015-12-22 01:30:00 -0800
date_formatted: "December 22, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2015-12-release-10/alexa-fb.png
---

好了，Home Assistant 0.10 登场了。许多了不起的东西发生了变化，遗憾的是我们也必须引入一批向后不兼容的变更。我要特别感谢 Philip Lundrigan（[@philipbl]），他投入了大量精力帮助完成向在各类平台上广泛使用模板的迁移。

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/1Ke3mtWd_cQ" frameborder="0" allowfullscreen></iframe>
</div>

<img src='/home-assistant/images/supported_brands/icloud.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/heatmiser.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/dweet.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/amazon-echo.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/eliq.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 设备追踪器：新增 [iCloud] 平台（[@xorso]、[@kevinpanaro]）
 - 前端：若通过 SSL 提供服务，则使用 service worker 改进缓存（[@balloob]）
 - 传感器：新增 [Twitch] 平台（[@happyleavesaoc]）
 - [Template] 支持（[@balloob]、[@philipbl]、[@fabaff]）
 - 温控器：新增 [Heatmiser] 平台（[@andylockran]）
 - 传感器：新增 [Dweet.io] 平台（[@fabaff]）
 - 新增 [Alexa/Amazon echo] 组件（[@balloob]）
 - 设备追踪器：新增 [FritzBox] 平台（[@deisi]、[@caiuspb]）
 - 传感器：[Wink] 现在支持 Egg minder（[@w1ll1am23]）
 - 传感器：新增 [ELIQ Online] 平台（[@molobrakos]）
 - 二元传感器：新增 [REST] 平台（[@fabaff]）
 - 传感器：新增 [Torque (OBD2)] 平台（[@happyleavesaoc]）

[iCloud]: /integrations/icloud
[Twitch]: /integrations/twitch
[Template]: /topics/templating/
[Heatmiser]: /integrations/heatmiser/
[Dweet.io]: /integrations/dweet#sensor
[Alexa/Amazon echo]: /integrations/alexa/
[FritzBox]: /integrations/fritz
[Wink]: /integrations/wink#sensor
[ELIQ Online]: /integrations/eliqonline
[REST]: /integrations/binary_sensor.rest/
[Torque (OBD2)]: /integrations/torque
[@andylockran]: https://github.com/andylockran
[@balloob]: https://github.com/balloob
[@caiuspb]: https://github.com/caiuspb
[@deisi]: https://github.com/deisi
[@fabaff]: https://github.com/fabaff
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@kevinpanaro]: https://github.com/kevinpanaro
[@molobrakos]: https://github.com/molobrakos
[@philipbl]: https://github.com/philipbl
[@w1ll1am23]: https://github.com/w1ll1am23
[@xorso]: https://github.com/xorso

<!--more-->

### 模板

本次发布引入了模板。这让你可以在数据处理之前先对其进行解析，或基于 Home Assistant 内的数据即时生成用于通知的消息。通知组件以及新的 Alexa/Amazon Echo 组件都使用了新的模板功能来渲染响应。应用中开发者工具区新增了模板编辑器，让你能即时看到模板是否正常工作。

{% raw %}

```text
The temperature at home is {{ states('sensor.temperature') }}.
```

{% endraw %}

更多信息和示例请参阅[模板文档][Template]。

### 向后不兼容的变更

现在，模板将是唯一从 REST、CommandSensor 或 MQTT 等"原始"来源提取数据的方式。它将取代此前用于完成这一任务的所有专用选项。这意味着 `precision`、`factor`、`attribute` 或 `json_path` 等将不再起作用。

受影响的组件和平台：

 - 传感器：[arest][sensor.arest]
 - 传感器：[command_sensor][sensor.command]
 - 传感器：[rest][sensor.rest]
 - 传感器：[MQTT][sensor.mqtt]
 - 开关：[MQTT][switch.mqtt]
 - 卷帘：MQTT
 - 灯：[MQTT][light.mqtt]
 - 二元传感器：[MQTT][binary_sensor.mqtt]
 - 自动化：[numeric_state][automation-numeric-state]

[sensor.arest]: /integrations/arest#sensor
[sensor.command]: /integrations/sensor.command_line/
[sensor.rest]: /integrations/rest
[sensor.mqtt]: /integrations/sensor.mqtt/
[switch.mqtt]: /integrations/switch.mqtt/
[light.mqtt]: /integrations/light.mqtt/
[binary_sensor.mqtt]: /integrations/binary_sensor.mqtt/
[automation-numeric-state]: /getting-started/automation-trigger/#numeric-state-trigger
