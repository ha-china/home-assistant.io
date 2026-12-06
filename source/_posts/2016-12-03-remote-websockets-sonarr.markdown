---
title: "0.34：新增 Remote 组件、Websockets、Sonarr、GPSLogger"
description: "HomeMatic、Tellstick、HTTP 组件的重大改进，以及更多内容。"
date: 2016-12-03 08:04:05 +0000
date_formatted: "December 3, 2016"
author: Fabian Affolter et al.
author_twitter: fabaff
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-12-0.34/social.png
---

来了……0.34。我们把它称为"圣诞老人"版本。鲁道夫比预期跑得更快，雪橇上装满了好东西。当然，还有 [@pvizeli] 和 [@balloob] 在异步编程方面的更多工作、新组件、新平台、重大改进等等。

### GPSLogger

[@dainok] 的工作让你可以在 Android 设备上启用地理定位功能，使用 [GPSLogger](https://github.com/mendhak/gpslogger/releases) 应用通过 GPS 或 WiFi 网络进行自我追踪。GPSLogger 可以使用多种数据源：被动模式只是获取 Android 最近一次已知的位置，而不会激活 GPS 传感器或扫描 WiFi 网络。

###  Remote 组件

由 [@iandday] 制作的全新 [`remote`][remote] 组件将简化各种遥控设备的集成。本版本中包含了 [Harmony][harmony] 的第一个平台。

### HomeMatic

[HomeMatic][homematic] 组件收到了一些值得一提的更新：

- 新增服务
  - `reconnect`：无需重启 Home Assistant 即可重新连接到你的 CCU/Homegear。
  - `set_dev_value`：手动控制设备，即使 Home Assistant 尚不支持该设备。
- 支持多个 HomeMatic 主机
- 支持 HomeMatic Wired（大多数设备）和 HomeMatic IP（少数设备）
- 各种改进和修复，尤其是针对 HM-Sec-Key（KeyMatic）

对多主机的支持是允许无线、有线和 IP 设备混合配置的结果。这带来的缺点是使本次更新成为破坏性变更（连同重命名的 `set_value` 服务）。不过，所获得的收益和可能性将是值得的。

### Websocket API

本版本包含了由 [@balloob] 开发的基于 [websockets][websockets] 的新 API，用于驱动下一代 Home Assistant 前端。当前前端已部分迁移以使用它，未来还将进一步迁移。

## 所有变更

- 为 [HomeMatic][homematic] 新增服务并改进设备支持（[@pvizeli], [@danielperna84]）
- 设备追踪器：新增对 [GPSLogger][gpslogger] 的支持（[@dainok]）
- 传感器：支持 [Sonarr][sonarr]（[@hborawski]）
- 传感器：[世界空气质量指数][waqi] 传感器（[@valentinalexeev], [@fabaff]）
- 传感器：支持 [荷兰智能电表要求][dsmr]（[@aequitas]）
- 开关：hooksmarthome.com 提供的 Hook 支持（[@dasos]）
- 摄像头：[Nest 摄像头][nest-cam] 集成（[@technicalpickles]）
- 灯光：支持灯光效果（[@Diaoul]）
- 传感器：新增 [Threshold][threshold] 传感器（[@fabaff]）
- 媒体播放器：新增 [DuneHD][dunehd] 集成（[@valentinalexeev]）
- 媒体播放器：支持控制 [Philips 电视][philips]（[@aequitas]）
- 摄像头：支持 [Amcrest][amcrest] 摄像头（[@tchellomello]）
- 传感器：支持监控 [Network UPS Tools (NUT)][nut]（[@mezz64]）

- 媒体播放器 - Denon：支持音源选择（[@Gilles95]）
- 传感器 - MinMax：精度现在可配置（[@exxamalte]）
- Tellstick：大规模[改进][tellstick]（[@magicus]）
- 灯光 - Osram：新增要求（[@tfriedel]）
- 传感器 - Systemmonitor：支持可移动网络适配器（[@mnoorenberghe]）
- LiteJet：新增触发器选项（[@joncar]）
- 媒体播放器 - Bose：添加 Bose SoundTouch 设备支持（[@CharlesBlonde]）
- HTTP：重组并支持 [websockets]（[@balloob]）
- HTTP：高级 [IP 过滤][filtering]（[@vkorn]）
- 传感器 - KNX：修复测量单位（[@cyberjunky]）
- 温控：新增精度属性（[@sdague]）
- 传感器 - TEMPer：在地址变更时重置[设备][temper]（[@vemek]）
- 核心：颜色名称现在遵循 w3.org 的建议（[@srcLurker]）
- 更新器：健壮性改进（[@balloob]]）
- 媒体播放器 - MPD：重新连接到守护进程（[@janLo]）
- 设备追踪器：MAC 地址查询的回退机制（[@aequitas]）
- 传感器 - Efergy：获取[已消耗电量][efergy]（[@gonzalezcalleja]）
- Zeroconf：修复 IPv6 支持（[@rcloran]）
- 由 [@turbokongen], [@sdague], [@pvizeli], [@fabaff], [@chapple], [@mweinelt], [@Khabi], [@balloob], [@mnestor], [@kellerza], [@Morrisai],
[@michaelarnauts], [@tchellomello], [@lwis], [@bjarniivarsson], [@danielperna84], [@LinuxChristian], [@MartinHjelmare], [@dethpickle], [@jnewland], [@lichtteil], [@brandonweeks], [@partofthething], [@mnoorenberghe], [@bah2830], 和 [@albertoarias] 贡献的或大或小的功能和错误修复。

### 0.34.1 版本 - 12 月 4 日

本版本包含一系列错误修复，其中包括一个重大修复：emulated_hue 现在可以与 Google Home 一起工作了！我们通常将补丁版本保留给小的错误修复，但我们认为这个影响较大的错误修复非常重要，因此现在就包含它，而不是让人们再等两周。

为了使修复向后兼容（毕竟这是一个补丁版本），你需要在 emulated_hue 中添加两个新的配置选项，才能使其与 Google Home 一起工作：

```yaml
emulated_hue:
  type: google_home
  # This is important. Sadly, Google Home will not work with other ports.
  listen_port: 80
```

我们正在为 0.35 开发更好的解决方案。

- 修复 emulated_hue 与 Google Home 的问题（[@balloob]）
- 修复 Sonos 无效配置错误（[@pvizeli]）
- 修复 Synology DSM 在事件循环内进行 I/O 操作的问题（[@balloob]）
- 修复 Nest 摄像头问题（[@technicalpickles]）
- 修复 Homematic 偶尔卡死的问题（[@pvizeli]）
- 回退 TP-Link 升级以修复问题（[@mweinelt]）
- 修复 CORS（[@balloob]）

### 0.34.2 版本 - 12 月 5 日

- 修复 Nest 将摄氏度误认为华氏度并进行转换的问题（[@balloob]）
- 修复 Nest 传感器平台抛出错误的问题（[@technicalpickles]）
- 前端现在始终显示 persistent_notification 和 configurator 实体，即使它们不属于当前活动视图（[@balloob]）
- 修复媒体播放器卡片占用不必要空间的问题（[@balloob]）

### 0.34.3 版本 - 12 月 6 日

 - 修复 Hook 连接（[@dasos]）
 - 修复随机的 websocket 连接（[@balloob]）
 - 修复 Google Home 有时找不到我们的 emulated_hue 的问题（[@jawilson]）
 - 修复 EnOcean 配置验证（[@rubund]）

### 0.34.4 版本 - 12 月 7 日

 - 修复无身份验证的 InfluxDB（[@balloob]）
 - 修复无身份验证的 Kodi（[@balloob]）
 - 修复 /api/error_log 的错误缓存（[@armills]）
 - 修复服务调用的错误顺序，该问题可能导致开启多个实体之间出现延迟（[@balloob]）
 - 修复 Nest 温控温度问题（[@technicalpickles]）

### 0.34.5 版本 - 12 月 12 日

 - 修复 Nest 传感器在事件循环内进行 I/O 操作的问题（[@balloob]）
 - 修复 Nest 版本升级未触发重新安装的问题（[@EarthlingRich]）
 - 修复没有活动区域的 Nest 摄像头（[@technicalpickles]）
 - 修复 Plex 在事件循环内进行 I/O 操作的问题（[@balloob]）

### 向后不兼容的变更

- [HomeMatic][homematic] 组件现在对主机使用不同的语法，并且 `set_value` 服务已被重命名。
- 所有 [RFXtrx][rfxtrx] 传感器将获得新的实体 ID。
- 前端现在使用 websockets。如果你在 Home Assistant 前面运行了一个服务器，你将需要更新你的配置（示例见 [nginx][nginx]）
- [Nest][nest] 包含一些需要你注意的变更。

### 如果你需要帮助……

……请随时使用我们的[论坛](https://community.home-assistant.io/)或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论，但更建议你使用这些沟通渠道。谢谢。

### 报告问题

遇到了本版本引入的问题？请在我们的[问题追踪器](https://github.com/home-assistant/home-assistant/issues)中报告。请确保填写问题模板中的所有字段。

[@EarthlingRich]: https://github.com/EarthlingRich
[@armills]: https://github.com/armills
[@jawilson]: https://github.com/jawilson
[@rubund]: https://github.com/rubund
[@aequitas]: https://github.com/aequitas
[@albertoarias]: https://github.com/albertoarias
[@bah2830]: https://github.com/bah2830
[@balloob]: https://github.com/balloob
[@bjarniivarsson]: https://github.com/bjarniivarsson
[@brandonweeks]: https://github.com/brandonweeks
[@cawilliamson]: https://github.com/cawilliamson
[@chapple]: https://github.com/chapple
[@CharlesBlonde]: https://github.com/CharlesBlonde
[@cyberjunky]: https://github.com/cyberjunky
[@dainok]: https://github.com/dainok
[@danielperna84]: https://github.com/danielperna84
[@dasos]: https://github.com/dasos
[@dethpickle]: https://github.com/dethpickle
[@Diaoul]: https://github.com/Diaoul
[@exxamalte]: https://github.com/exxamalte
[@fabaff]: https://github.com/fabaff
[@Gilles95]: https://github.com/Gilles95
[@gonzalezcalleja]: https://github.com/gonzalezcalleja
[@hartmms]: https://github.com/hartmms
[@hborawski]: https://github.com/hborawski
[@iandday]: https://github.com/iandday
[@janLo]: https://github.com/janLo
[@jnewland]: https://github.com/jnewland
[@joncar]: https://github.com/joncar
[@kellerza]: https://github.com/kellerza
[@Khabi]: https://github.com/Khabi
[@lichtteil]: https://github.com/lichtteil
[@LinuxChristian]: https://github.com/LinuxChristian
[@lwis]: https://github.com/lwis
[@magicus]: https://github.com/magicus
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@mezz64]: https://github.com/mezz64
[@mezz64]: https://github.com/mezz64
[@michaelarnauts]: https://github.com/michaelarnauts
[@mnestor]: https://github.com/mnestor
[@mnoorenberghe]: https://github.com/mnoorenberghe
[@molobrakos]: https://github.com/molobrakos
[@Morrisai]: https://github.com/Morrisai
[@mtreinish]:  https://github.com/mtreinish
[@mweinelt]: https://github.com/mweinelt
[@nsideras]: https://github.com/nsideras
[@partofthething]: https://github.com/partofthething
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@postlund]: https://github.com/postlund
[@pvizeli]: https://github.com/pvizeli
[@rcloran]: https://github.com/rcloran
[@sdague]: https://github.com/sdague
[@skyval]: https://github.com/skyval
[@srcLurker]: https://github.com/srcLurker
[@tchellomello]: https://github.com/tchellomello
[@technicalpickles]: https://github.com/technicalpickles
[@tfriedel]: https://github.com/tfriedel
[@turbokongen]: https://github.com/turbokongen
[@valentinalexeev]: https://github.com/valentinalexeev
[@vemek]: https://github.com/vemek
[@vkorn]: https://github.com/vkorn

[amcrest]: /integrations/amcrest
[boradlink]: /integrations/broadlink#sensor
[dsmr]: /integrations/dsmr
[dunehd]: /integrations/dunehd
[efergy]: /integrations/efergy
[filtering]: /integrations/http/
[gpslogger]: /integrations/gpslogger
[harmony]: /integrations/harmony
[homematic]: /integrations/homematic/
[nest-cam]: /integrations/nest#camera
[nest]: /integrations/nest/
[nginx]: /docs/ecosystem/nginx
[nut]: /integrations/nut
[philips]: /integrations/philips_js
[remote]: /integrations/remote/
[rfxtrx]: /integrations/rfxtrx/
[sonarr]: /integrations/sonarr
[tellstick]: /integrations/tellstick/
[temper]: /integrations/temper
[threshold]: /integrations/threshold
[websockets]: /developers/websocket_api/
[waqi]: /integrations/waqi
