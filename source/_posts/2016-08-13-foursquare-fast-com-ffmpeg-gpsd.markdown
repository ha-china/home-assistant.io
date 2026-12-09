---
title: "0.26：Foursquare、Fast.com、FFMPEG 和 GPSD"
description: "基于签到、缓慢的网络速度进行自动化，或者直接使用 FFMPEG 串流摄像头。"
date: 2016-08-13 12:00:00 -0700
date_formatted: "August 13, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

0.26 版本来了，这次又带来了许多新功能和修复。首先我想强调的是，我们网站的月页面浏览量已经达到了 50 万。这对我们来说是一个重要的里程碑！这是一段精彩的旅程。非常感谢 Home Assistant 社区如此令人愉快的伙伴们。

本次发布包含了 31 位不同贡献者提交的代码。此版本最大的变化是全新的单位系统。现在您不再需要选择摄氏度或华氏度，而是需要选择英制或公制。这会影响您的温度、距离和重量的单位。这将简化任何需要了解这些信息的平台或组件。非常感谢 [@Teagan42] 在这方面付出的辛勤工作！

<img src='/home-assistant/images/supported_brands/foursquare.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/ohmconnect.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/fastdotcom.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/gpsd.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='https://brands.home-assistant.io/ffmpeg/logo.png' srcset='https://brands.home-assistant.io/ffmpeg/logo@2x.png 2x' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- 核心：引入单位系统概念（弃用温度单位选项）（[@Teagan42]）
- 前端：速度提升（[@balloob]）
- 前端：改进状态开发工具的布局（[@balloob]）
- [Proximity]\: 允许定义测量单位（[@Teagan42]）
- [Flux]\: 添加 mired 和 kelvin 模式（[@HBDK]）
- 温控器 - [Proliphix]：支持制冷（[@sdague]）
- 媒体播放器 - [LG Netcast TV]：显示当前播放内容的截图（[@shmuelzon]）
- Z-Wave 改进（[@jnewland]、[@turbokongen]）
- 温控器 - [heat control]：现在也可以控制空调（[@mtreinish]）
- 温控器 - [heat control]：允许指定切换前的最短持续时间（[@mtreinish]）
- [InfluxDB]\: 新增实体白名单选项（[@tchellomello]）
- 传感器：现在支持串口[颗粒物][particulate]传感器（[@open-homeautomation]）
- 传感器 - [Fitbit]：修复单位系统（[@tchellomello]）
- 灯 - [Flux LED]：添加对[颜色和亮度][color]的支持（[@Danielhiversen]）
- 媒体播放器 - [Plex]：现在能够报告音乐播放（[@abcminiuser]）
- 报警控制面板 - [Verisure]：现在能够查看谁更改了报警状态（@persandtrom）
- 温控器 - [Honeywell]：添加读取和控制 HVAC 模式的选项（[@Teagan42]）
- [Foursquare] 组件，用于接收签到的即时通知（[@robbiet480]）
- 摄像头：全新的 [FFMPEG] 平台，允许通过前端串流任何内容（[@pvizeli]）
- 使用新的命令行脚本管理[密钥][secrets]（[@kellerza]）
- 通知 - [SMTP]：允许嵌入图片（[@partofthething]）
- 传感器：现在支持 [OhmConnect]（[@robbiet480]）
- [panel_custom] 组件允许注册新面板（[@balloob]）
- 灯：全新的 [mqtt_json] 平台，用于处理 JSON 载荷（[@corbanmailloux]）
- 传感器：全新的 [Fast.com] 平台，用于测量网络带宽性能（[@nkgilley]）
- 全新的 [pilight] 组件，用于控制 433 Mz 设备（[@DavidLP]）
- 传感器：现在支持 [GPSD]（[@fabaff]）

### 热修复 0.26.1 - 8 月 14 日

- 修复 serial_pm 配置验证（[@open-homeautomation]）
- 检查 Honeywell 温控器上系统模式是否存在（[@mKeRix]）
- 修复 hvac 和温控器组件的未知测量单位（[@turbokongen]）

### 热修复 0.26.2 - 8 月 15 日

- 修复 Wemo：让 PyWemo 与最新版本的 Requests 兼容（[@pavoni]）

### 热修复 0.26.3 - 8 月 19 日

- 设置了 API 密码时，媒体播放器封面图片无法正常显示。感谢 [@maddox] 报告此问题，以及 [@balloob] 提供的修复。

### 不向后兼容的变更

 - 全新的单位系统已取代核心配置中的温度单位选项。目前它仍然向后兼容，但您应该尽快更新：

```yaml
# Configuration.yaml example
homeassistant:
  # 'metric' for the metric system, 'imperial' for the imperial system
  unit_system: metric
```

[@maddox]: https://github.com/maddox
[@pavoni]: https://github.com/pavoni
[@mKeRix]: https://github.com/mKeRix
[@abcminiuser]: https://github.com/abcminiuser
[@balloob]: https://github.com/balloob
[@corbanmailloux]: https://github.com/corbanmailloux
[@Danielhiversen]: https://github.com/Danielhiversen
[@DavidLP]: https://github.com/DavidLP
[@fabaff]: https://github.com/fabaff
[@HBDK]: https://github.com/HBDK
[@jnewland]: https://github.com/jnewland
[@kellerza]: https://github.com/kellerza
[@mtreinish]: https://github.com/mtreinish
[@nkgilley]: https://github.com/nkgilley
[@open-homeautomation]: https://github.com/open-homeautomation
[@partofthething]: https://github.com/partofthething
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@sdague]: https://github.com/sdague
[@shmuelzon]: https://github.com/shmuelzon
[@tchellomello]: https://github.com/tchellomello
[@Teagan42]: https://github.com/Teagan42
[@turbokongen]: https://github.com/turbokongen
[@fabaff]: https://github.com/fabaff

[Foursquare]: /integrations/foursquare/
[OhmConnect]: /integrations/ohmconnect
[FFMPEG]: /integrations/camera.ffmpeg/
[SMTP]: /integrations/smtp
[panel_custom]: /integrations/panel_custom/
[Verisure]: /integrations/verisure#alarm-control-panel
[Flux LED]: /integrations/flux_led
[InfluxDB]: /integrations/influxdb/
[particulate]: /integrations/serial_pm/
[LG Netcast TV]: /integrations/lg_netcast
[mqtt_json]: /integrations/light.mqtt
[Fast.com]: /integrations/fastdotcom
[pilight]: /integrations/pilight/
[GPSD]: /integrations/gpsd
[heat control]: /integrations/generic_thermostat
[Proximity]: /integrations/proximity/
[Flux]: /integrations/flux
[Proliphix]: /integrations/proliphix/
[Fitbit]: /integrations/fitbit
[Plex]: /integrations/plex#media-player
[Honeywell]: /integrations/honeywell/
[Secrets]: /topics/secrets/
