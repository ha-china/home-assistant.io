---
title: "0.8：Honeywell 恒温器、Orvibo 开关以及 Z-Wave 开关和灯"
description: "Home Assistant 0.8 现在可以与 Honeywell 恒温器、Orvibo 开关进行交互，并改进了对 Z-Wave 的支持。"
date: 2015-11-16 21:27:00 0000
date_formatted: "November 16, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

<img src='/home-assistant/images/screenshots/custom-icons.png' style='float: right;' />我们一直在努力工作，以便让这个最新版本准备就绪。本次发布的一大亮点是引入了扩展图标集，供前端使用（感谢 [@happyleavesaoc] 提供想法和原型）。要开始自定义，请从 [Material Design Icons] 中挑选任意图标，在名称前加上 `mdi:`，然后将其放入 `configuration.yaml` 的 `customize` 部分：

```yaml
homeassistant:
  customize:
    switch.ac:
      icon: "mdi:air-conditioner"
```

#### 向后不兼容的更改

 - 任何现有的地理位置区域图标都必须替换为 [Material Design Icons] 中的图标。
 - LimitlessLED 灯的服務要求以 RGB 而非 XY 指定颜色。

#### 更改

<img src='/home-assistant/images/supported_brands/honeywell.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 16px;' height='50' /><img src='/home-assistant/images/supported_brands/orvibo.png' style='clear: right;  border:none; box-shadow: none; float: right; margin-bottom: 16px;' height='50' />

- 恒温器：现支持 [Honeywell](/home-assistant/integrations/honeywell/)（[@sander76]）
- 开关：现支持 [Orvibo](/home-assistant/integrations/orvibo)（[@happyleavesaoc]）
- 摄像头：现支持 [mjpeg 摄像头](/home-assistant/integrations/mjpeg)（[@ryanturner]）
- 通知：现支持 Pushetta（[@fabaff]）
- 灯：现支持 [MQTT](/home-assistant/integrations/light.mqtt/)（[@hexxter]）
- 灯：现支持 [Z-Wave](/home-assistant/integrations/zwave/)（[@leoc]）
- 开关：现支持 [Z-Wave](/home-assistant/integrations/zwave/)（[@leoc]）
- 新组件 [logger](/home-assistant/integrations/logger/) 允许过滤日志数据（[@badele]）
- 新组件 [updater](/home-assistant/integrations/updater/) 将在 Home Assistant 有可用更新时通知用户（[@rmkraus]）
- 通知：[PushBullet](/home-assistant/integrations/pushbullet) 现在允许定向发送到联系人/频道/特定设备（[@tomduijf]）
- 灯：允许控制色温（[@tomduijf]）
- 前端：新增关于页面（[@balloob]）
- 将 RGB 切换为灯组件中使用的颜色单位（[@balloob]）
- 在 Home Assistant 版本升级后重新安装平台和组件依赖项（[@balloob]）

[Material Design Icons]: https://pictogrammers.com/library/mdi/
[@sander76]: https://github.com/sander76
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@ryanturner]: https://github.com/ryanturner
[@fabaff]: https://github.com/fabaff
[@hexxter]: https://github.com/hexxter
[@leoc]: https://github.com/leoc
[@badele]: https://github.com/badele
[@rmkraus]: https://github.com/rmkraus
[@tomduijf]: https://github.com/tomduijf
[@balloob]: https://github.com/balloob
