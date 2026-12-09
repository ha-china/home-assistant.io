---
title: "0.32: Hacktoberfest、InfluxDB 传感器、错误报告和天气"
description: "Hacktoberfest 结束，新增 InfluxDB 传感器、CUPS 传感器和 ThingSpeak。"
date: 2016-11-05 03:04:05 +0000
date_formatted: "November 05, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
---


又过去了两个星期，我们很高兴地推出 Home Assistant 0.32。

### Hacktoberfest
[Hacktoberfest] 现在已经结束了。在近 30'000 个参与的仓库中，Home Assistant 获得了第 2 名和第 3 名，总共关闭了 528 个 pull request——平均每天 17 个！感谢所有贡献者，也感谢评审团队。没有你们，这一切都不可能实现 👏 。

### 改进的错误报告
本次版本改进了配置验证错误发生时的报告。感谢 [@kellerza]，现在发生这种情况时，您会在 UI 中收到一条持久通知。

### 异步
本次版本包含了第一批异步的传感器和摄像头平台。[@pvizeli] 和 [@fabaff] 将大部分"内部"传感器移植到了异步编程。希望您会喜欢新的速度。

[@balloob] 和 [@pvizeli] 在核心本身的改进上做了大量工作。

### 天气组件

长期以来，我们已经拥有许多[天气传感器][weather-sensors]，但情况正在变得更好：现在有了一个[天气组件（Weather component）][weather-component]。抱歉，目前没有更多可说的了。计划是创建一个天气 UI 元素，并改进最初的实现。

### 所有变更

<img src='/home-assistant/images/supported_brands/icloud.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/influxdb.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/emby.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/synology.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/garadget.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/yeelight.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/philips.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='https://brands.home-assistant.io/androidtv/logo.png' srcset='https://brands.home-assistant.io/androidtv/logo@2x.png 2x' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/currencylayer.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/influxdb.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- 窗帘（Cover）：新增 [garadget] 平台（[@JasonCarter80]）
- 媒体播放器：新增对 [Emby][emby-media] 的支持（[@mezz64]）
- [LiteJet][litejet] 开关和灯的支持（[@joncar]）
- 灯：现已支持 [Yeelight][yeelight] Wifi 灯泡（[@HydrelioxGitHub]）
- 媒体播放器：现已支持带有 jointSPACE API 的 [Philips 电视][philips_player]（[@danielperna84]）
- 传感器：支持 [Synology DSM][synologydsm]（[@StaticCube]）
- 传感器：支持 [Dovado 路由器][dovado-sensor]的监控（[@molobrakos]）
- 传感器：支持监控[打印机][cups-sensor]（[@fabaff]）
- 新增 mochad 组件（[@mtreinish]）
- 通知：新增对 [Android TV/FireTV](/home-assistant/integrations/nfandroidtv) 的支持 - 传感器：新增金融平台 [CurrencyLayer][currencylayer]（[@arsaboo]）
- 传感器：支持 [InfluxDB 传感器][influx-sensor]（[@bestlibre]）
- 传感器：新增对 [HDDTemp 传感器][hddtemp-sensor]的支持（[@fabaff]）
（[@danielperna84]）
- 媒体播放器：[Sonos] 改进，包括定时器设置功能（[@bjarniivarsson]、[@americanwookie]）
- 媒体播放器：[Yamaha] 的发现支持（[@sdague]）
- 配置：排除以 . 为前缀的目录/文件（[@lwis]）
- HTTP：将 WSGI 迁移到 asyncio（[@balloob]）
- 配置器：支持 `entity_picture`（[@armills]）
- 核心：配置验证错误会打印行号（[@persandstrom]）
- Zoneminder：SSL/TLS 支持（[@Khabi]）
- 摄像头：[RPi 摄像头][rpi-camera]的改进（[@postlund]）
- [ThingSpeak][thingspeak] 组件（[@simonszu]）
- 核心：新增用于存储内部数据的 `hass.data` 属性（[@balloob]）
- 开关：[REST][rest-switch] 的模板化和可配置超时（[@aa755]）
- 传感器：新增[随机数][random-sensor]传感器（[@fabaff]）
- Pilight：`send_delay` 功能（[@janLo]）
- 配置：`known_devices` 的改进（[@kellerza]）
- 设备追踪器：新增发现事件（[@lwis]）
- 设备追踪器：Volvo on Call 平台的改进和新功能（[@molobrakos]）
- 温控（Climate）：使用来自 Vera 设备的计量单位（[@pavoni]）
- 设备追踪器：[iCloud][icloud] 的改进（[@Bart274]）
- 由 [@fabaff]、[@kellerza]、[@robbiet480]、[@balloob]、[@DavidLP]、[@Bart274]、[@sdague]、[@mtreinish]、[@Khabi]、[@bbesset]、[@bestlibre]、[@pvizeli]、[@turbokongen]、[@devdelay]、[@molobrakos]、[@postlund]、[@wokar]、[@armills]、[@arsaboo]、[@hartmms]、[@nsideras]、@tbeckha 和 [@kirichkov] 提供的小功能和错误修复。

### 0.32.1 版本 - 11 月 6 日

我们在 0.32 中添加了一个警告，用于捕捉意外拖慢 Home Assistant 的平台。我们的目标是在被报告后快速修复它们，因此这里是 0.32.1，所有被报告的平台都已修复。

 - 修复 Sonos 在事件循环内进行 I/O（[@pvizeli]）
 - 修复 Radiotherm 在事件循环内进行 I/O（[@balloob]）
 - 修复使用 HTTP 1.0 时的摄像头 MJPEG 流（[@balloob]）

### 0.32.2 版本 - 11 月 7 日

 - 将 Honeywell 的 I/O 移出事件循环（[@balloob]）
 - 对非异步实体使用顺序更新以防止竞态条件（[@pvizeli]）
 - 修复在 Radiotherm CT50 温控器上设置摄氏温度的问题（[@andyat]）
 - 修复 PiLight 配置验证（[@DavidLP]）

### 0.32.3 版本 - 11 月 11 日

 - 修复 OpenWeather 天气平台在事件循环中进行 I/O（[@lwis]）
 - 修复 Alarm.com 在事件循环中进行 I/O（[@jnewland]）
 - 修复 Tellstick 在事件循环中进行 I/O（[@balloob]）
 - 修复 KNX 在事件循环中进行 I/O（[@balloob]）
 - 提高捕捉进行 I/O 的平台的警告阈值（[@balloob]）
 - 更改 pilight systemcode 验证（[@janLo]）
 - 修复 Yamaha 发现已配置的接收器的问题（[@sdague]）
 - 修复 Sonos 在每次启动 HA 时都安装依赖的问题（[@pvizeli]）
 - 修复 Synology 摄像头的 SSL 和错误处理（[@pvizeli]）
 - 修复 Panasonic Viera 在事件循环中进行 I/O（[@balloob]）
 - 改进通用摄像头的错误处理（[@kellerza]）
 - 灯 - Flux Led 灯：当灯不支持白光模式时允许指定模式（[@DanielHiversen]）
 - 修复 Rest 开关的默认模板（[@pvizeli]）

### 0.32.4 版本 - 11 月 15 日

 - 修复设备追踪器在发现新设备时导致 HASS 崩溃的问题（[@balloob]）
 - HTTP：修复 X-Forwarded-For 功能（[@mweinelt]）

### 其他

我们的网站现在多了一个名为"Ecosystem"的分类。这将成为 Home Assistant 生态系统中的工具、应用和其他辅助工具存放其文档或指南的地方。

- [iOS](/home-assistant/ecosystem/ios/)
- SceneGen

### 向后不兼容的变更

- Yahoo Finance 平台现在支持多只股票。请调整您的配置。
- 已弃用的组件 `garage_door`、`rollershutter`、`thermostat` 和 `hvac` 已被移除。
- Windows 上的最低 Python 版本已提升至 Python 3.5。
- 由于 [Insteon 的要求][req-insteon]，Insteon Hub 集成已被禁用。

### 如果您需要帮助...

...请随时使用我们的[论坛](https://community.home-assistant.io/)，或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论，但更建议您使用上述沟通渠道。谢谢。

[@mweinelt]: https://github.com/mweinelt
[@aa755]: https://github.com/aa755
[@americanwookie]: https://github.com/americanwookie
[@armills]: https://github.com/armills
[@andyat]: https://github.com/andyat
[@arsaboo]: https://github.com/arsaboo
[@balloob]: https://github.com/balloob
[@Bart274]: https://github.com/Bart274
[@bbesset]: https://github.com/bbesset
[@bestlibre]: https://github.com/bestlibre
[@bjarniivarsson]: https://github.com/bjarniivarsson
[@danielperna84]: https://github.com/danielperna84
[@DavidLP]: https://github.com/DavidLP
[@devdelay]: https://github.com/devdelay
[@fabaff]: https://github.com/fabaff
[@hartmms]: https://github.com/hartmms
[@HydrelioxGitHub]: https://github.com/HydrelioxGitHub
[@janLo]: https://github.com/janLo
[@JasonCarter80]: https://github.com/JasonCarter80
[@joncar]: https://github.com/joncar
[@kellerza]: https://github.com/kellerza
[@Khabi]: https://github.com/Khabi
[@kirichkov]: https://github.com/kirichkov
[@lwis]: https://github.com/lwis
[@mezz64]: https://github.com/mezz64
[@molobrakos]: https://github.com/molobrakos
[@mtreinish]:  https://github.com/mtreinish
[@nsideras]: https://github.com/nsideras
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@postlund]: https://github.com/postlund
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@sdague]: https://github.com/sdague
[@simonszu]: https://github.com/simonszu
[@StaticCube]: https://github.com/StaticCube
[@tchellomello]: https://github.com/tchellomello
[@turbokongen]: https://github.com/turbokongen
[@wokar]: https://github.com/wokar
[@jnewland]: https://github.com/jnewland
[@DanielHiversen]: https://github.com/DanielHiversen

[currencylayer]: /integrations/currencylayer
[mochat]: /integrations/mochat/
[firetv]: /integrations/notify.firetv/
[Yamaha]: /integrations/yamaha
[hddtemp-sensor]: /integrations/hddtemp
[Sonos]: /integrations/sonos
[weather-sensors]: /integrations/#weather
[rpi-camera]: /integrations/rpi_camera
[rest-switch]: /integrations/switch.rest/
[emby-media]: /integrations/emby
[random-sensor]: /integrations/random#sensor
[yeelight]: /integrations/yeelight
[influx-sensor]: /integrations/influxdb#sensor
[weather-component]: /integrations/weather/
[cups-sensor]: /integrations/cups
[litejet]: /integrations/litejet/
[garadget]: /integrations/garadget/
[philips_player]: /integrations/philips_js
[icloud]: /integrations/icloud
[synologydsm]: /integrations/synologydsm
[dovado-sensor]: /integrations/dovado#sensor
[ios]: /ecosystem/ios/
[Hacktoberfest]: https://hacktoberfest.digitalocean.com/
[req-insteon]: https://github.com/home-assistant/home-assistant/issues/3811
[updater]: /blog/2016/10/25/explaining-the-updater/
[thingspeak]: /integrations/thingspeak/
