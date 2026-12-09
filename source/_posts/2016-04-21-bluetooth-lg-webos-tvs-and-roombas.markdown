---
title: "0.18：蓝牙、LG WebOS 电视和 Roomba。"
description: "Home Assistant 0.18 已发布。"
date: 2016-04-20 23:10:00 UTC
date_formatted: "April 20, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-04-release-18/social.png
---

0.18 来了。本次发布周期比通常短 2 天，因为我要去欧洲旅行。这也意味着你收到 PR 反馈可能需要更长时间。

自上个版本以来，我们已将 Home Assistant 的所有源代码等迁移到其在 GitHub 上的独立[组织](https://github.com/home-assistant)。我们正在成长！遗憾的是，这导致我们不得不迁移所有 Docker 镜像。查看向后不兼容变更部分以了解更多信息。

<a href='/home-assistant/demo/'><img src='/home-assistant/images/blog/2016-04-release-18/media_player.png' style='box-shadow: none; border: 0;' /></a>

<img src='/home-assistant/images/supported_brands/bluetooth.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/webos.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/rss.gif' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/eq3.gif' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/thinkingcleaner.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- 媒体播放器：UI 重新设计！([@DesignFirst], [@balloob])
- 新组件：[Zeroconf] 用于 Home Assistant 发现 ([@robbiet480])
- 车库门：[MQTT] 现已支持 ([@joelash])
- 恒温器：[Homematic 平台][Homematic platform] 现在支持 Max! 设备 ([@bimbar])
- 新组件 Thinkingcleaner（[开关][switch.thinkingcleaner]/[传感器][sensor.thinkingcleaner]）可将你的 Roomba 接入 Home Assistant ([@TheRealLink])
- 新组件：[upnp] 可自动在路由器上为 Home Assistant 打开 UPnP 端口 ([@robbiet480])
- 恒温器：现已支持 [EQ3 蓝牙智能恒温器][EQ3 Bluetooth Smart Thermostats] ([@bimbar])
- 新组件 [Feedreader] 将追踪 RSS 订阅源 ([@shaftoe])
- 设备追踪器：新增 [蓝牙追踪平台][Bluetooth tracking platform] ([@vmulpuru])
- 媒体播放器：现已支持 [LG WebOS 电视][media_player.lg] ([@TheRealLink])
- 通知：现已支持 [LG WebOS 电视][notify.lg] ([@TheRealLink])
- HTTP：认证使用恒定时间比较 ([@JshWright])
- 配置和服务验证 ([@jaharkes], [@Danielhiversen])
- MySensors：实体 ID 将更清晰地区分节点 ID 和子 ID ([@oeysteinhansen])
- MySensors：新增对 [以太网网关][mysensors] 的支持 ([@MartinHjelmare])
- 媒体播放器：[Plex] 现在会监控服务器，并在客户端出现时将其添加 ([@infamy])
- 核心：我们现在使用 iso8601 表示日期时间 ([@balloob])。
- 媒体播放器：[MPD] 现在支持播放播放列表的服务 ([@Cinntax])
- Z-Wave 应该会稍微更稳定一些 ([@Turbokongen])
- 媒体播放器：[Sonos] 现在只会添加可见设备 ([@jpmossin])
- 灯光：[Wink] 现在允许控制颜色 ([@bradsk88])

[@balloob]: https://github.com/balloob/
[@bimbar]: https://github.com/bimbar/
[@bradsk88]: https://github.com/bradsk88/
[@Cinntax]: https://github.com/Cinntax/
[@Danielhiversen]: https://github.com/Danielhiversen/
[@DesignFirst]: https://github.com/DesignFirst/
[@infamy]: https://github.com/infamy/
[@jaharkes]: https://github.com/jaharkes/
[@joelash]: https://github.com/joelash/
[@jpmossin]: https://github.com/jpmossin/
[@JshWright]: https://github.com/JshWright/
[@MartinHjelmare]: https://github.com/MartinHjelmare/
[@oeysteinhansen]: https://github.com/oeysteinhansen/
[@robbiet480]: https://github.com/robbiet480/
[@shaftoe]: https://github.com/shaftoe/
[@TheRealLink]: https://github.com/TheRealLink/
[@Turbokongen]: https://github.com/Turbokongen/
[@vmulpuru]: https://github.com/vmulpuru/
[Bluetooth tracking platform]: /integrations/bluetooth_tracker
[EQ3 Bluetooth Smart Thermostats]: /integrations/eq3btsmart/
[mysensors]: /integrations/mysensors/
[Feedreader]: /integrations/feedreader/
[Homematic platform]: /integrations/homematic/
[media_player.lg]: /integrations/webostv#media-player
[notify.lg]: /integrations/webostv
[MPD]: /integrations/mpd
[MQTT]: /integrations/cover.mqtt/
[Plex]: /integrations/plex#media-player
[Sonos]: /integrations/sonos
[sensor.Thinkingcleaner]: /integrations/thinkingcleaner#sensor
[switch.Thinkingcleaner]: /integrations/thinkingcleaner#switch
[upnp]: /integrations/upnp/
[Wink]: /integrations/wink#light
[Zeroconf]: /integrations/zeroconf/

### 向后不兼容的变更
- 我们已将日期时间格式迁移为 iso8601。这只会影响直接从 API 读取日期时间的用户。如果你仅通过配置和前端使用 Home Assistant，可忽略此项。
- 常量 `TEMP_CELCIUS` 现在已正确命名为 `TEMP_CELSIUS`。旧常量已弃用，最终将被移除。
- Docker 镜像的位置已更改。我们无法继续维护旧镜像（因为它绑定到我名下的 GitHub 仓库），也无法进行重定向。因此，如果你使用 Home Assistant Docker 镜像，请将其改为运行 `homeassistant/home-assistant:latest` 以获取最新版本，运行 `homeassistant/home-assistant:dev` 以获取最新开发版本。
- MySensors 有两项重大变更，需要你更新配置。请参阅[组件页面][mysensors]获取新的示例配置。
  1. 所有 MySensors 实体 ID 都不同了！命名中存在一个错误，导致 MySensors 将节点 ID 和子 ID 直接拼接，而不是用下划线分隔。此问题已修复，但会导致所有 MySensors 实体 ID 发生变化。这是一次性破坏性变更。
  2. 第二项变更是我们现在支持 TCP 以太网网关。这会导致配置格式略有变化：你需要将 `gateways` 下的 `port:` 改为 `device:`。
