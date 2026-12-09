---
title: "0.16：嵌入式 MQTT 代理、Uber、Yamaha 接收器和 Growl"
description: "Home Assistant 0.16 已发布。"
date: 2016-03-26 0:10:00 -0700
date_formatted: "March 26, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

各位，0.16 来了！本次发布的一大亮点是，我们通过能够启动嵌入式 MQTT 服务器，彻底消除了使用 MQTT 入门的障碍：[hbMQTT]。只需在配置中添加 `mqtt:`，就会启动一个代理（broker）并连接到 Home Assistant。

此外，本次发布还包含许多酷炫的新功能、错误修复，以及对 Vera 和 Tellstick 组件的重写（有关这一点，请参阅底部的向后不兼容变更部分！）。

尽情享受吧。

<img src='/home-assistant/images/supported_brands/message_bird.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/pulseaudio.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/uber.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/gntp.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/yamaha.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 设备跟踪器 - [OwnTracks]：允许使用 iBeacon 进入被动区域 ([@pavoni])
 - Tellstick：重写为[组件][Tellstick]以解决并发问题 ([@stefan-jonasson])
 - Z-Wave：添加[服务][Z-Wave]以修复和软重置网络 ([@srcLurker])
 - 新增组件 [input_slider] ([@persandstrom])
 - 灯光 - [Hue]：新增忽略不可达属性的选项 ([@maddox])
 - 通知：新增 [MessageBird] 支持 ([@florianholzapfel])
 - HTTP：现在会记录失败的登录尝试 ([@fabaff])
 - Vera：重写为[组件][Vera]，以简化代码并组织以便复用 ([@pavoni])
 - 发现：新增对 Squeezebox（Logitech media）服务器的支持 ([@jaharkes])
 - 发现：修复 uPNP 发现导致某些路由器崩溃的问题 ([@jaharkes])
 - 开关：新增 [Wake on LAN] 平台 ([@joopert])
 - 恒温器、通知和媒体播放器的服务现在会验证传入的参数 ([@MartinHjelmare])
 - 开关 - [Arduino]：支持默认状态和端口取反功能 (@tilutza)
 - 开关：现在支持 [PulseAudio loopback] ([@Cinntax])
 - 传感器：现在支持 Uber ([@robbiet480])
 - 通知：现在支持 [Growl (GNTP)] ([@robbiet480])
 - 媒体播放器：现在支持 [Yamaha 接收器] ([@aoakeson])

[hbMQTT]: https://github.com/beerfactory/hbmqtt
[@aoakeson]: https://github.com/aoakeson
[@balloob]: https://github.com/balloob
[@Cinntax]: https://github.com/Cinntax
[@fabaff]: https://github.com/fabaff
[@florianholzapfel]: https://github.com/florianholzapfel
[@jaharkes]: https://github.com/jaharkes
[@joopert]: https://github.com/joopert
[@maddox]: https://github.com/maddox
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@robbiet480]: https://github.com/robbiet480
[@srcLurker]: https://github.com/srcLurker
[@stefan-jonasson]: https://github.com/stefan-jonasson
[Arduino]: /integrations/arduino#switch
[Discovery]: /integrations/discovery/
[Growl (GNTP)]: /integrations/gntp
[Hue]: /integrations/hue
[input_slider]: /integrations/input_number
[MessageBird]: /integrations/message_bird
[OwnTracks]: /integrations/owntracks
[PulseAudio loopback]: /integrations/pulseaudio_loopback
[Tellstick]: /integrations/tellstick/
[Vera]: /integrations/vera/
[Wake on LAN]: /integrations/wake_on_lan#switch
[Z-Wave]: /integrations/zwave/#services
[Yamaha receivers]: /integrations/yamaha

### 向后不兼容的变更
 - 自动化：已移除对旧弃用配置的支持

 - Tellstick 配置已更改

```yaml
tellstick:
  signal_repetitions: X
```

- Vera 配置已更改

```yaml
vera:
  vera_controller_url: http://192.168.1.161:3480/
  # Optional to exclude devices - this is a list of vera device ids
  exclude: [ 13, 14, 16, 20, 23, 72, 73, 74, 75, 76, 77, 78, 88, 89, 99]
  # Optional to import switches as lights - this is a list of vera device ids
  lights: [15, 17, 19, 21, 22, 24, 26, 43, 64, 70, 87]
```
