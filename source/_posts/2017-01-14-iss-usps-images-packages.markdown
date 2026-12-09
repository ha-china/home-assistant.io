---
title: "0.36：ISS、USPS、图像处理、Insteon"
description: "追踪包裹、空间站、TrackR 设备、小米和 UPC connect 盒子"
date: 2017-01-14 08:04:05 +0000
date_formatted: "January 15, 2017"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-01-0.36/social.png
---

欢迎来到 2017 年和 0.36 版本。我们很自豪地宣布今年的第一个版本。虽然我们仍在将部分代码迁移到异步（async），但 0.36 主要聚焦于新功能和大量错误修复。

### 包（Packages）
[包（Packages）][packages]提供了一种将不同组件的配置部分组织在一起的新方式。通过包，我们可以使用任意 `!include` 指令来包含不同的组件或配置的一部分。

### InfluxDB 导出
[InfluxDB][influx] 组件在许多使用场景中都会引发问题。[@titilambert] 改进了我们的 InfluxDB 导出功能。您可能需要运行[迁移脚本](/home-assistant/integrations/influxdb/#migration-script)来更新您的 InfluxDB 数据库。

```bash
$ hass --script influxdb_migrator \
    -H IP_INFLUXDB_HOST -u INFLUXDB_USERNAME -p INFLUXDB_PASSWORD \
    -d INFLUXDB_DB_NAME
```

### 国际空间站（ISS）
不，很遗憾我们不会去太空。`iss` 传感器可以追踪国际空间站的位置，并为您提供一些详细信息。

### Insteon 本地
由于一些问题，对 Insteon 的支持在不久前被移除了。随着 `insteon_local` 组件的推出，对 [Insteon][insteon] 的支持回归了，让您可以在本地操作 Insteon 设置。

### 图像处理
新的[图像处理组件][image]目前适用于[车牌识别][plates]。但这为集成人脸识别、运动检测或手势控制等功能铺平了道路。

## 所有变更

- 传感器：支持 HydroQuebec（[@titilambert]）
- 传感器：追踪 [ISS][iss]（[@HydrelioxGitHub]）
- 传感器：USPS 包裹投递追踪（[@happyleavesaoc]）
- 设备追踪器：新的[基于 ping][ping] 的追踪器（[@michaelarnauts]）
- TTS：支持 [Pico][pico]（[@doudz]）
- 开关：现已支持 [BeagleBone Black][beaglebone] GPIO（[@MatoKafkac]）
- 灯：新增对 [Tikteck][tik] 蓝牙灯泡的支持（[@mjg59]）
- 开关：支持自定义的 [Kankun SP3 Wifi][kankun] 开关（[@webworxshop]）
- Insteon 本地：本地 [insteon][insteon] 支持（[@craigjmidwinter]）
- `rest_command`：支持使用 [REST][rest]（[@pvizeli]）
- 传感器：显示 [Dublin RTPI][dublin] 信息的详细信息（[@ttroy50]）
- 灯：[Zengge 蓝牙][zengge]灯泡（[@mjg59]）
- 风扇：Wink 对[风扇][wink-fan]的支持（[@w1ll1am23]）
- 设备追踪器：新的 [TrackR][trackr] 设备追踪器支持（[@w1ll1am23]）
- 设备追踪器：支持[小米路由器][xiaomi]（[@RiRomain]）
- 传感器：新的 [SMA Solar Webconnect][sma] 传感器（[@kellerza]）
- 通知：[Lannouncer][lannouncer] TTS 支持（[@michaelarnauts]）
- 图像处理：支持[图像处理][image]（[@pvizeli]）
- 设备追踪器：[UPC][upc] Connect box 平台支持（[@pvizeli]）
- 天气：支持澳大利亚 BOM（气象局）（[@Zac-HD]）
- 通知：支持 [MySensors][mysensors] 通知（[@MartinHjelmare]）
- TTS：新的 [Yandex SpeechKit TTS][yandex] 集成（[@lupin-de-mid]）
- 通知：[Facebook Messenger][facebook] 支持（[@gopalkildoliya]）

- 传感器 - sonarr：为 [Sonarr][] 添加 `urlbase`（[@quadportnick]）
- 开关 - broadlink：支持 [SP][bl-switch] 设备（[@Danielhiversen]）
- Homematic：支持 HMIP-PSM 或 HMWIOSwitch（[@danielperna84]、[@pvizeli]）
- 灯 - flux：Flux LED 的 Ledenet 协议支持（[@bah2830]）
- 设备追踪器：支持更长的时间间隔（[@partofthething]）
- ISY994：添加天气传感器（[@rmkraus]）
- InfluxDB：改进以避免存储详细信息时出现问题（[@titilambert]）
- 灯 - Yeelight：[Yeelight][yeelight] 的自动发现支持和色温功能（[@jjensn]）
- 媒体播放器 - SqueezeBox：切换到 JSON-RPC（[@dasos]）
- 脚本：支持 `last_triggered`（[@Danielhiversen]）
- 媒体播放器：支持 `SUPPORT_PLAY` 标志（[@armills]）
- Docker：`ffmpeg` 现已默认包含（[@colinodell]）
- 由 [@balloob]、[@pvizeli]、[@fabaff]、[@mezz64]、[@andrey-git]、[@aequitas]、[@abmantis]、[@turbokongen]、[@jabesq]、[@michaelarnauts]、[@kellerza]、[@titilambert]、[@btorresgil]、[@henworth]、[@armills]、[@mjg59]、[@Giannie]、[@n8henrie]、[@magicus]、[@florianholzapfel]、[@MrMep]、[@bah2830]、[@happyleavesaoc]、[@lwis]、[@glance-]、[@markferry] 和 [@nikdoof] 贡献的或大或小的功能和错误修复。

### 0.36.1 版本 - 1 月 17 日

 - 修复 load_yaml 默认值（[@balloob]）
 - 修复 flux_led 的发现（[@Danielhiversen]）
 - 修复 Python Nest 依赖的重新安装（[@Danielhiversen]）
 - 让 USPS 使用绝对路径保存 cookie（[@tchellomello]）
 - 修复 UPC_connect cookie（[@pvizeli]）
 - 修复 Eq3bt 导入问题（[@rytilahti]）
 - 修复蓝牙和 Volvo 追踪器（[@pvizeli]）
 - 修复 lannouncer 通知平台（[@mKeRix]）

### 不向后兼容的变更

- [APNS][apns] 服务已移至 `notify` 域。请使用 `notify.apns_NOTIFIER_NAME` 而不是 `apns.NOTIFIER_NAME`。
- [InfluxDB][influx] 组件使用新的[模式（schema）](/home-assistant/integrations/influxdb/#data-migration)在 InfluxDB 数据库中存储值。您可能需要运行 [`influxdb_migrator`](/home-assistant/integrations/influxdb/#migration-script) 脚本。
  您需要注意：
  - 不再有任何名为 time 的标签/字段。
  - 所有数字字段（int/float/bool）在 influx db 中都将存储为 float。
  - 所有对应状态属性（state attribute）的字符串字段将重命名为 FIELDNAME_str，其中 FIELDNAME 是状态属性，以避免类型冲突。
  - 所有对应状态（state）的字符串字段将重命名为 state（原值）。
  - 名为 value 的字段将始终存储为 float。
  - 名为 state 的字段将始终存储为 string。
- TTS 缓存文件现在使用语言缩写作为文件名的一部分。如果您想使用缓存，需要将其重命名或清除后重新创建。例如 `HASH_PLATFORM.xxx` -> `HASH_LANG_PLATFORM.xxx`。

### 如果您需要帮助...
...请随时使用我们的[论坛](https://community.home-assistant.io/)或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论，但更建议您使用上述沟通渠道。谢谢。

### 报告问题
遇到了此版本引入的问题？请在我们的[问题追踪器](https://github.com/home-assistant/home-assistant/issues)中报告。请确保填写问题模板中的所有字段。

[@tchellomello]: https://github.com/tchellomello
[@rytilahti]: https://github.com/rytilahti
[@mKeRix]: https://github.com/mKeRix
[@abmantis]: https://github.com/abmantis
[@aequitas]: https://github.com/aequitas
[@andrey-git]: https://github.com/andrey-git
[@armills]: https://github.com/armills
[@bah2830]: https://github.com/bah2830
[@balloob]: https://github.com/balloob
[@brandonweeks]: https://github.com/brandonweeks
[@btorresgil]: https://github.com/btorresgil
[@colinodell]: https://github.com/colinodell
[@Danielhiversen]: https://github.com/Danielhiversen
[@danieljkemp]: https://github.com/danieljkemp
[@danielperna84]: https://github.com/danielperna84
[@dasos]: https://github.com/dasos
[@DavidLP]: https://github.com/DavidLP
[@doudz]: https://github.com/doudz
[@eieste]: https://github.com/eieste
[@fabaff]: https://github.com/fabaff
[@florianholzapfel]: https://github.com/florianholzapfel
[@Giannie]: https://github.com/Giannie
[@glance-]: https://github.com/glance-
[@gopalkildoliya]: https://github.com/gopalkildoliya
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@henworth]: https://github.com/henworth
[@HydrelioxGitHub]: https://github.com/HydrelioxGitHub
[@jabesq]: https://github.com/jabesq
[@jjensn]: https://github.com/jjensn
[@kellerza]: https://github.com/kellerza
[@kk7ds]: https://github.com/kk7ds
[@lupin-de-mid]: https://github.com/lupin-de-mid
[@lwis]: https://github.com/lwis
[@magicus]: https://github.com/magicus
[@markferry]: https://github.com/markferry
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@MatoKafkac]: https://github.com/MatoKafkac
[@mezz64]: https://github.com/mezz64
[@michaelarnauts]: https://github.com/michaelarnauts
[@mjg59]: https://github.com/mjg59
[@MrMep]: https://github.com/MrMep
[@n8henrie]: https://github.com/n8henrie
[@nikdoof]: https://github.com/nikdoof
[@partofthething]: https://github.com/partofthething
[@pvizeli]: https://github.com/pvizeli
[@quadportnick]: https://github.com/quadportnick
[@RiRomain]: https://github.com/RiRomain
[@rmkraus]: https://github.com/rmkraus
[@scmmmh]: https://github.com/scmmmh
[@technicalpickles]: https://github.com/technicalpickles
[@titilambert]: https://github.com/titilambert
[@ttroy50]: https://github.com/ttroy50
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@craigjmidwinter]: https://github.com/craigjmidwinter
[@webworxshop]: https://github.com/webworxshop
[@Zac-HD]: https://github.com/Zac-HD

[apns]: /integrations/apns
[beaglebone]: /integrations/bbb_gpio/
[bl-switch]: /integrations/broadlink#switch
[dublin]: /integrations/dublin_bus_transport/
[facebook]: /integrations/facebook
[image]: /integrations/image_processing/
[influx]: /integrations/influxdb/
[insteon]: /integrations/insteon/
[iss]: /integrations/iss
[kankun]: /integrations/kankun
[lannouncer]: /integrations/lannouncer
[mysensors]: /integrations/notify.mysensors/
[packages]: /topics/packages/
[pico]: /integrations/picotts
[ping]: /integrations/ping
[plates]: /integrations/openalpr_local/
[rest]: /integrations/rest_command/
[sma]: /integrations/sma#sensors
[sonarr]: /integrations/sonarr
[tik]: /integrations/tikteck
[trackr]: /integrations/trackr
[upc]: /integrations/upc_connect
[usps]: /integrations/usps#sensor
[wink-fan]: /integrations/wink#fan
[xiaomi]: /integrations/device_tracker.xiaomi/
[yandex]: /integrations/yandextts
[yeelight]: /integrations/yeelight
[zengge]: /integrations/zengge
