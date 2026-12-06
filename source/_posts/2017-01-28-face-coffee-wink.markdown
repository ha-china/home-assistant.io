---
title: "0.37：人脸检测、咖啡、Wink"
description: "治理、人脸识别、改进的摄像头安全性，以及一台咖啡机"
date: 2017-01-28 08:04:05 +0000
date_formatted: "January 28, 2017"
author: Fabian Affolter et al.
author_twitter: fabaff
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-01-0.37/social.png
---


这次没有统计数据，也没有各种数字。好吧，只有一个数字：0.37。我们恢复了双周发布周期。除了一些组织上的变化之外，本次发布再次带来了很酷的功能和新的集成。请留意"不向后兼容的变更"部分，因为一些平台和组件也有重大改进。

### 治理
正如之前宣布的，新的[治理][gov]要求开发者签署 CLA。[行为准则][coc]、[贡献者许可协议][cla]以及适当的[许可][license]将保护 Home Assistant 生态系统中所有相关方，从用户、社区成员到贡献者。

### 使用 Microsoft Face API 进行人脸识别
[@pvizeli] 在图像处理集成方面一直进展顺利。这次是 [Microsoft Face API][face]。这意味着现在可以用你想要识别的人来训练该 API，并将摄像头拍摄的图像发送到该 API，作为自动化的另一种来源。

想在有人进屋时播放个性化的音乐吗？现在可以了 😎

### 改进的摄像头安全性

在 Stephen O'Conner 进行安全审计后，他发现我们为摄像头画面随机生成的访问令牌相当容易被预测，可以在 2.5 周内被暴力破解。本次发布包含了一个修复，使用系统提供的随机数生成器以获得最大程度的随机性，并每 10 分钟轮换一次密钥，以缩短暴力破解可能发生的时间窗口。

虽然旧方法并非不安全，但新方法要安全得多。建议升级到最新版本。

### 新的自定义选项
[@Andrey-git] 为自定义功能添加了一些很棒的新选项。现在可以为实体（entity）指定通配符自定义，或为特定域（domain）指定自定义。

### Wink 和 HDMI-CEC 的重大改进
[@w1ll1am23] 做了非常出色的工作，修复了 Wink 集成中的大量错误和问题。最大的改进是它现在能够自动刷新身份验证令牌。这意味着，如果你的 `configuration.yaml` 文件中已有电子邮件地址和密码，则不再需要 `client_id` 和 `client_secret`，也不需要使用 [Wink][wink] 文档中生成器生成的令牌。

新的 Wink 支持将导致所有二进制传感器重命名，并且还会为旧版本中未检测到或不支持的设备创建新的传感器。

感谢 [@konikvranik]，[HDMI-CEC][cec] 集成得到了包含大量改进的重大更新。此更新应使 HDMI-CEC 更易于使用，并为你提供更多控制。

### 首款受支持的咖啡机
[@stu-gott] 为 Home Assistant 添加了首款咖啡机的支持：[Mr. Coffee Smart Optimal Brew][coffee]。祝您冲泡愉快！

### 所有变更
#### 新平台/组件

- Netatmo：[Netatmo][netatmo] Presence 支持（[@gieljnssns]）
- 传感器：[Amcrest][amcrest] 摄像头传感器（[@tchellomello]）
- 通知：新的 [Discord][discord] 通知组件（[@Deinara]）
- 设备追踪器：[Tado][tado] 设备追踪器支持（[@jmvermeulen]）
- 传感器：添加 [Skybeacon][skybeacon] BLE 温度/湿度传感器（[@anpetrov]）
- 新的 [Zabbix][zabbix] 组件（[@Whytey]）
- 媒体播放器：新平台 [Anthemav][anthem] 媒体播放器（[@nugget]）
- 灯光：添加对 [Avion][avion] 蓝牙调光开关的支持（[@mjg59]）
- 二进制传感器：[Beaglebone Black][bb-bin] 二进制传感器（[@MatoKafkac]）
- 灯光：[Piglow][piglow] 支持（[@xarnze]）
- 用于自动化的人脸识别 [Face][face]（[@pvizeli]）
- 传感器：新的 [Washington State DOT][wsdot] 传感器（[@partofthething]）
- 支持 Wemo CoffeeMaker 设备（[@stu-gott]）
- 设备追踪器：[Sky hub][sky] 支持（[@alexmogavero]）
- 支持 [Lutron][lutron] RadioRA 2（[@thecynic]）
- TTS：Amazon [Polly TTS][polly] 平台（[@robbiet480]）
- 设备追踪器：支持 Linksys 接入点（[@lukas-hetzenecker]）
- 通知：使用 [Twilio][twilio] 拨打电话（[@fakezeta]）

#### 改进

- 脚本：修复脚本发布（[@balloob]）
- 摄像头 - Amcrest：添加对来自 Amcrest 摄像头的直接 MJPEG 流的支持（[@colinodell]）
- 传感器 - Miflora：移除节流装饰器（[@freol35241]）
- 通知 - Lannouncer：修复 `get_service` 方法（[@mKeRix]）
- 传感器 - WAQI：为 waqi 传感器添加站点参数（[@whhsw]）
- 传感器 - USPS：使用绝对路径保存 USPS 传感器所用的 cookie（[@tchellomello]）
- Nest：修复 python-nest 版本号（[@Danielhiversen]）
- 键盘遥控：改进支持（[@MrMep]）
- 设备追踪器 - VolvoOnCall：修复 timedelta（[@pvizeli]）
- 温控 - eq3btsmart：公开 away 属性（[@rytilahti]）
- 遥控：为损坏的 API 保留测试端口以修复竞态（[@armills]）
- 温控 - Ecobee：使目标温度对自动模式敏感（[@Duoxilian]）
- 配置：修复 load_yaml 默认值（[@balloob]）
- 通知 - Facebook：修复编码错误（[@Danielhiversen]）
- Emulated_hue：添加 `upnp_bind_multicast` 选项、默认类型设为 Google，并持久化模拟 Hue ID（[@hoopty], [@balloob]）
- Docker：在 Docker 容器中安装 phantomjs（[@jnewland]）
- 媒体播放器 - MPD：添加可用 MPD 播放列表的列出和选择（[@partofthething]）
- 媒体播放器 - Denon AVR：Denon 改进（[@glance-]）
- 灯光 - x10.py：改进 x10 状态监控（[@martst]）
- 传感器 - DSMR：TCP、重连和 V4 CRC 支持（[@aequitas]）
- 媒体播放器 - Yamaha.py：修复 Yamaha 在事件循环中进行 I/O 操作（[@balloob]）
- 设备追踪器 UPC：使 upc 更加健壮（[@pvizeli]）
- 温控 - 通用恒温器：更新（[@MrMep]）
- 设备追踪器 - Xiaomi.py：Xiaomi Mi Router 令牌刷新（[@RiRomain]）
- 摄像头 - MJPEG：支持缩略图使用静态图像（[@pvizeli]）
- 传感器 - ZAMG：更新有效站点 ID 列表（[@HerrHofrat]）
- 灯光 - ISY994：不覆盖 `state_attributes`（[@rmkraus]）[emul-hue]
- 灯光 - Zwave：仅使用设备支持的功能（[@turbokongen]）
- 媒体播放器 - Kodi：支持音量步进（[@armills]）
- 媒体播放器 - roku：使用 `is_screensaver`、更新 IDLE 状态并使用设备名称（[@robbiet480], [@xhostplus]）
- 开关 - HDMI-CEC：支持设备和命令（[@konikvranik]）
- 锁 - Zwave：改进 Zwave 锁平台（[@turbokongen]）
- TTS：使损坏的文件缓存条目失效（[@stu-gott]）
- 灯光 - Hue：改进（[@robbiet480]）
- TTS - YandexTTS：为 Yandex TTS 添加速度和情感（[@lupin-de-mid]）
- 灯光 - tellstick.py：Tellstick 灯光修复（[@stefan-jonasson]）
- 开关 - insteon_local.py：仅在配置中未定义设备时才检查设备（[@craigjmidwinter]）
- 通知 - Twitter：允许向用户发送私信（[@fabaff]）
- 风扇 - MQTT：风扇开启时不设置速度（[@robbiet480]）
- 配置：允许更轻松地自定义整个域、实体列表、通配符（[@andrey-git]）
- 传感器 - Homematic：更新设备支持（[@danielperna84]）
- 二进制传感器 - ISS：在属性中添加位置，并添加在地图上显示位置的选项（[@fabaff]）
- 媒体播放器 - Kodi：添加 SSL 配置选项（[@ecksun]）
- 传感器 - WAQI：添加缺失的颗粒物数值（[@fabaff]）
- Wink：支持 python-wink 1.0.0（[@w1ll1am23]）
- 二进制传感器 - RPi GPIO：在读取传感器之前添加短暂休眠（[@snagytx]）
- 传感器 - USPS：在配置中添加名称（[@happyleavesaoc]）
- 传感器 - Miflora：从 miflora 平台移除节流装饰器（[@freol35241]）
- 设备追踪器 - asuswrt.py：解析邻居时添加 IPv6 支持（[@leppa]）
- iOS：iOS 组件加载时发现 notify.ios（[@robbiet480]）
- Homematic：添加 MAX 窗磁接触类（[@jannau]）
- 传感器 - Darksky：添加预报支持（[@nordlead2005]）
- 开关 - Pilight：实现 echo 配置选项（[@janLo]）
- 核心：支持在包（package）中自定义（[@kellerza]）
- 开关 - Flux：允许禁用设置亮度（[@rytilahti]）
- 媒体播放器 - Sonos：添加 `is_coordinator`、在加入/退出后设置协调器，以及不显示空图像（[@pvizeli], [@andrey-git], [@robbiet480]）
- 温控：保持模式（[@Duoxilian]）
- 开关 - TPlink：不再在事件总线中进行 I/O 操作（[@balloob]）
- 灯光 - Insteon local：改进 Insteon 配置（[@craigjmidwinter]）
- Emulated Hue：在 Docker 中未使用 `--net=host` 运行时，Emulated Hue 的 "host-ip" 绑定失败（[@jeremydk]）
- 温控 - EQ3 BT smart：添加可用性报告（[@rytilahti]）

错误修复：[@balloob], [@fabaff], [@freol35241], [@pvizeli], [@Danielhiversen], [@tdickman], [@armills], [@rytilahti], [@EarthlingRich], [@asbach], [@happyleavesaoc], [@robbiet480], [@colinodell], [@joopert], [@dale3h], [@pavoni], [@jaharkes], [@MartinHjelmare], [@mezz64], [@jabesq]，以及如果这份名单中遗漏了你，也感谢你。

### 0.37.1 版本 - 2 月 2 日

- 不再拒绝 PiLight 的字母数字 ID（[@DavidLP]）
- 修复损坏的 Hue 发现功能（[@DanielHiversen]）
- 修复 Amcrest（[@tchellomello]）
- 修复 Telldus Live 启动时的调光级别错误（[@molobrakos]）
- 修复 Sonos 组协调器（[@pvizeli]）
- UPC Connect：在事件循环之外解析 XML（[@pvizeli]）
- 修复 Netatmo 使用 VPN URL 时的 SSL 问题（[@jabesq]）
- Homematic：修复 UNREACH 设备状态/恢复以及变量不更新的错误（[@pvizeli]）
- Sonos：防止收藏列表中出现重复条目（[@pvizeli]）
- 修复通过 Z-Wave 集成的 Schlage Connect 死锁（[@turbokongen]）
- 防止交叉配置的 mqtt 事件流中出现无限循环（[@aequitas]）
- 修复 Hue 灯组启动时失败的问题（@tboyce1）

### 不向后兼容的变更
- [`emulated_hue`][emul-hue] 组件有一个**重大**破坏性变更：除非在启动较新版本的 Home Assistant 之前设置 `type: alexa`，否则你将丢失 Alexa 已发现的所有设备，并且需要重新添加它们以及创建新的组。
- [ISS][iss] 集成的平台已更改为 `binary_sensor`。请查看平台文档。
- [Roku][roku] 媒体播放器现在使用新的实体 ID 格式。
- [OpenALPR][openalpr] 不再是一个组件。它现在是[图像处理][image]的一个平台。
- 由于 [Wink][wink] 集成的重大改进，你的二进制传感器名称将会改变，并且可能会出现新设备。
- [MySensors][mysensors] 组件现在要求：如果用户设置了任何持久化文件路径，则必须设置所有持久化文件路径。这是为了避免路径名称冲突。如果未设置任何路径，Home Assistant 会为你设置所有路径。
- [Sonos][sonos] 服务 `sonos_group_players` 已被移除。请改用 `sonos_join` 来实现此功能。
- TTS 缓存最后一次变更。文件名现在也包含一个选项哈希。如果你想使用缓存，需要将其重命名或清除后重新创建。例如 `HASH_LANG_PLATFORM.xxx` -> `HASH_LANG_OPTIONS_PLATFORM.xxx`，将现有平台中的 *OPTIONS* 替换为 `-`。

### 如果你需要帮助...
...请随时使用我们的[论坛](https://community.home-assistant.io/)或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论，但更建议你使用上述沟通渠道。谢谢。

### 报告问题
遇到此版本引入的问题？请在我们的[问题追踪器](https://github.com/home-assistant/home-assistant/issues)中报告。请确保填写问题模板中的所有字段。

[@DavidLP]: https://github.com/DavidLP
[@molobrakos]: https://github.com/molobrakos
[@MrMep]: https://github.com/MrMep
[@joopert]: https://github.com/joopert
[@armills]: https://github.com/armills
[@janLo]: https://github.com/janLo
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@danielperna84]: https://github.com/danielperna84
[@lukas-hetzenecker]: https://github.com/lukas-hetzenecker
[@robbiet480]: https://github.com/robbiet480
[@mjg59]: https://github.com/mjg59
[@turbokongen]: https://github.com/turbokongen
[@whhsw]: https://github.com/whhsw
[@jabesq]: https://github.com/jabesq
[@asbach]: https://github.com/asbach
[@stefan-jonasson]: https://github.com/stefan-jonasson
[@fabaff]: https://github.com/fabaff
[@RiRomain]: https://github.com/RiRomain
[@freol35241]: https://github.com/freol35241
[@jmvermeulen]: https://github.com/jmvermeulen
[@thecynic]: https://github.com/thecynic
[@aequitas]: https://github.com/aequitas
[@balloob]: https://github.com/balloob
[@konikvranik]: https://github.com/konikvranik
[@jeremydk]: https://github.com/jeremydk
[@alexmogavero]: https://github.com/alexmogavero
[@Duoxilian]: https://github.com/Duoxilian
[@nugget]: https://github.com/nugget
[@mezz64]: https://github.com/mezz64
[@pavoni]: https://github.com/pavoni
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@EarthlingRich]: https://github.com/EarthlingRich
[@andrey-git]: https://github.com/andrey-git
[@kellerza]: https://github.com/kellerza
[@dale3h]: https://github.com/dale3h
[@Deinara]: https://github.com/Deinara
[@jaharkes]: https://github.com/jaharkes
[@tchellomello]: https://github.com/tchellomello
[@jannau]: https://github.com/jannau
[@glance-]: https://github.com/glance-
[@w1ll1am23]: https://github.com/w1ll1am23
[@ecksun]: https://github.com/ecksun
[@nordlead2005]: https://github.com/nordlead2005
[@rytilahti]: https://github.com/rytilahti
[@rmkraus]: https://github.com/rmkraus
[@pvizeli]: https://github.com/pvizeli
[@anpetrov]: https://github.com/anpetrov
[@partofthething]: https://github.com/partofthething
[@craigjmidwinter]: https://github.com/craigjmidwinter
[@Danielhiversen]: https://github.com/Danielhiversen
[@colinodell]: https://github.com/colinodell
[@hoopty]: https://github.com/hoopty
[@martst]: https://github.com/martst
[@Whytey]: https://github.com/Whytey
[@MatoKafkac]: https://github.com/MatoKafkac
[@stu-gott]: https://github.com/stu-gott
[@jnewland]: https://github.com/jnewland
[@tdickman]: https://github.com/tdickman
[@xarnze]: https://github.com/xarnze
[@snagytx]: https://github.com/snagytx
[@gieljnssns]: https://github.com/gieljnssns
[@leppa]: https://github.com/leppa
[@lupin-de-mid]: https://github.com/lupin-de-mid
[@HerrHofrat]: https://github.com/HerrHofrat
[@xhostplus]: https://github.com/xhostplus
[@mKeRix]: https://github.com/mKeRix
[@fakezeta]: https://github.com/fakezeta

[amcrest]: /integrations/amcrest/#binary_sensors
[discord]: /integrations/discord
[tado]: /integrations/tado
[sky]: /integrations/sky_hub
[zabbix]: /integrations/zabbix/
[avion]: /integrations/avion
[anthem]: /integrations/anthemav
[bb-bin]: /integrations/bbb_gpio#binary-sensor
[piglow]: /integrations/piglow
[wsdot]:  /integrations/wsdot
[skybeacon]: /integrations/skybeacon
[lutron]: /integrations/lutron/
[polly]: /integrations/amazon_polly
[emul-hue]: /integrations/emulated_hue/
[netatmo]: /integrations/netatmo/
[face]: /integrations/microsoft_face/
[iss]: /integrations/iss
[roku]: /integrations/roku#media-player
[openalpr]: /integrations/#image-processing
[image]: /integrations/image_processing/
[emul_hue]: https://github.com/home-assistant/home-assistant/pull/5549
[coc]: /developers/code_of_conduct/
[cla]: /developers/cla/
[gov]: /blog/2017/01/21/home-assistant-governance/
[license]: /developers/license/
[wink]: /integrations/wink/
[coffee]: /integrations/wemo
[cec]: /integrations/hdmi_cec/
[mysensors]: /integrations/mysensors/
[sonos]: /integrations/sonos
[twilio]: /integrations/twilio_call
