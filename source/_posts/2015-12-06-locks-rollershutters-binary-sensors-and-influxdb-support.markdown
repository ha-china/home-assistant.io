---
title: "0.9：卷帘、门锁、二元传感器与 InfluxDB"
description: Home Assistant 0.9 版本已发布。
date: 2015-12-06 12:29:00 -0700
date_formatted: "December 6, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2015-12-release-09/facebook-09.png
---

已经过去几周了，但我们为大家打磨出了一个不错的新版 Home Assistant！

<img src='/home-assistant/images/supported_brands/homematic.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='238' /><img src='/home-assistant/images/supported_brands/ecobee.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='238' /><img src='/home-assistant/images/supported_brands/influxdb.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='238' />

 - 新增[门锁组件]，包含 [Wink][lock.wink] 支持（[@miniconfig]）
 - 新增[二元传感器组件]，包含 [aRest][binary_sensor.arest] 和 [MQTT][binary_sensor.mqtt] 支持（[@fabaff]）
 - 新增卷帘组件，包含 MQTT 支持（[@sfam]）
 - 新增 [InfluxDB 组件]，可将数据存入 InfluxDB（[@fabaff]）
 - 恒温器：现已支持 [Ecobee]（[@nkgilley]）
 - 恒温器：现已支持 [Homematic]（[@goir]）
 - 支持[解析通过 MQTT 接收的 JSON 值]（[@mcdeck]）
 - 一批缺陷修复与优化

如需更新，请运行 `pip3 install --upgrade homeassistant`。

[lock component]: /integrations/lock/
[lock.wink]: /integrations/wink#lock
[binary sensor component]: /integrations/binary_sensor/
[binary_sensor.arest]: /integrations/arest#binary-sensor
[binary_sensor.mqtt]: /integrations/binary_sensor.mqtt/
[InfluxDB component]: /integrations/influxdb/
[Ecobee]: /integrations/ecobee/#thermostat
[Homematic]: /integrations/homematic/
[parsing JSON values]: /integrations/mqtt/#processing-json

[@miniconfig]: https://github.com/miniconfig
[@fabaff]: https://github.com/fabaff
[@sfam]: https://github.com/sfam
[@fabaff]: https://github.com/fabaff
[@nkgilley]: https://github.com/nkgilley
[@mcdeck]: https://github.com/mcdeck
[@goir]: https://github.com/goir

<p class='img'>
<img src='/home-assistant/images/screenshots/lock-and-rollershutter-card.png'>
</p>
