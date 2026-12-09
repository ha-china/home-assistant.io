---
title: "0.11：扩展对 DIY 解决方案的支持"
description: "Home Assistant 0.11 已发布，扩展了对使用 Raspberry Pi 和 MySensors 制作你自己的家庭自动化组件的支持。"
date: 2016-01-17 15:20:00 -0800
date_formatted: "January 17, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

2016 年的首个版本，我们火力全开 🔥！[主仓库][github-ha] 在 GitHub 上的 ⭐ 已超过 2500（目前为 2596 ⭐）。本次发布还拥有[创纪录数量的][release-pr] 20 位贡献者，他们都在改进和扩展 Home Assistant。随着持续增长，我非常期待 2016 年会给我们带来什么 🤘。

[github-ha]: https://github.com/home-assistant/home-assistant/
[release-pr]: https://github.com/home-assistant/home-assistant/pull/883#partial-users-participants

<img src='https://brands.home-assistant.io/mysensors/logo.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/raspberry-pi.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='50' /><img src='/home-assistant/images/supported_brands/telldus_tellstick.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/free_mobile.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/netatmo.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/proliphix.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - [MySensors] 已重构并添加开关支持（[@MartinHjelmare][@MartinHjelmare]）
 - RPi GPIO 全面重构。现在包括[二进制传感器][rpi-bs]和[开关][rpi-s]（[@sfam]）
 - 传感器：[YR] 平台已添加（[@danielhiversen]）
 - 设备追踪器：Geofancy 平台已重命名为 [Locative]（[@philipbl]）
 - 自动化：添加[太阳条件][sun condition]（[@philipbl]）
 - 开关：[command_switch] 现在可以轮询状态（[@happyleavesaoc][@happyleavesaoc]）
 - 开关：[wemo] 现在使用状态订阅而非轮询（[@pavoni][@pavoni]）
 - 添加对 [Telldus Live] 的支持（[@molobrakos]）
 - [Vera] 现在使用状态订阅而非轮询（[@pavoni]）
 - 新增[模板辅助方法][template helper method] `is_state_attr(entity_id, name, value)`（[@andythigpen]）
 - 设备追踪器：现在支持 [OwnTracks] 过渡事件（[@xifle]）
 - 灯光：[Philips Hue] 平台现在支持多个桥接器（[@rhooper]）
 - 通知：[Free Mobile] 平台已添加（[@HydrelioxGitHub]）
 - 新增 [MQTT Eventstream] 组件，可通过 MQTT 连接两个 Home Assistant 实例（[@moonshot]）
 - 媒体播放器：[Cast] 稳定性大幅改进（[@rmkraus]）
 - 媒体播放器：添加 [Universal media player]，用于合并多个媒体播放器（[@rmkraus]）
 - 传感器：[Netatmo] 平台已添加（[@HydrelioxGitHub]）
 - 警报控制面板：[Alarm.com] 平台已添加（[@Xorso]）
 - 恒温器：[Proliphix] 平台已添加（[@sdague]）
 - 新组件 [input_boolean] 将允许自定义自动化（[@balloob]）
 - 支持通过 [Amazon Echo] 调用服务（[@balloob]）

[MySensors]: /integrations/mysensors/
[Locative]: /integrations/locative
[sun condition]: /getting-started/automation-condition/#sun-condition
[command_switch]: /integrations/switch.command_line/
[wemo]: /integrations/wemo
[Telldus Live]: /integrations/tellduslive/
[Vera]: /integrations/vera/
[template helper method]: /topics/templating/#home-assistant-template-extensions
[OwnTracks]: /integrations/owntracks
[Philips Hue]: /integrations/hue
[Free Mobile]: /integrations/free_mobile
[MQTT Eventstream]: /integrations/mqtt_eventstream/
[Cast]: /integrations/cast
[Universal media player]: /integrations/universal
[Netatmo]: /integrations/netatmo#sensor
[Proliphix]: /integrations/proliphix/
[rpi-bs]: /integrations/rpi_gpio#binary-sensor
[rpi-s]: /integrations/rpi_gpio#switch
[input_boolean]: /integrations/input_boolean/
[MySensors sensor platform]: /integrations/sensor.mysensors/
[Amazon Echo]: /integrations/alexa/

### 不向后兼容的变更
 - [RPi.GPIO 传感器平台][rpi-bs] 已移至 `binary_sensor` 组件。
 - [MySensors 传感器平台][MySensors sensor platform] 现在需要配置 [MySensors] 组件。
 - Geofancy 平台已重命名为 [Locative]。

[@MartinHjelmare]: https://github.com/MartinHjelmare
[@danielhiversen]: https://github.com/danielhiversen
[@philipbl]: https://github.com/philipbl
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@pavoni]: https://github.com/pavoni
[@molobrakos]: https://github.com/molobrakos
[@andythigpen]: https://github.com/andythigpen
[@xifle]: https://github.com/xifle
[@rhooper]: https://github.com/rhooper
[@HydrelioxGitHub]: https://github.com/HydrelioxGitHub
[@moonshot]: https://github.com/moonshot
[@rmkraus]: https://github.com/rmkraus
[@Xorso]: https://github.com/Xorso
[@sdague]: https://github.com/sdague
[@balloob]: https://github.com/balloob
[@sfam]: https://github.com/sfam
