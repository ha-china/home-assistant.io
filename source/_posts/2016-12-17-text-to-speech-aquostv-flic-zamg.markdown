---
title: "0.35：文本转语音、VLC、Flic、netdata"
description: "Home Assistant 学会了说话，VLC 和 AquosTV 媒体播放器、Netdata、ZMAG、Flic 以及 Broadlink"
date: 2016-12-17 08:04:05 +0000
date_formatted: "December 17, 2016"
author: Fabian Affolter et al.
author_twitter: fabaff
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-12-0.35/social.png
---

GitHub 上 5000 颗星，我们的[聊天室][discord]里有 2000 人，每月页面浏览量超过一百万。我想在 2016 年底，我们不可能期望有比这更好的成绩了。感觉就像提前收到了圣诞礼物！而给你们的礼物就是 0.35。它不是包装精美的一件东西，更像是 0.35 盒子里的几份小礼物。

这将是 2016 年的最后一个版本，因为我们的开发者们要享受一个当之无愧的假期。我们 2017 年再见！

## 文本转语音
随着 [@pvizeli] 添加了[文本转语音（text-to-speech）][tts]组件，我们得以将 Home Assistant 带到一个全新的高度。文本转语音组件可以接收任意文本，并在支持播放媒体的媒体播放器上播放。我们已经在 Sonos、Chromecast 和 Google Home 上进行了测试。

[https://www.youtube.com/watch?v=Ke0QuoJ4tRM](https://www.youtube.com/watch?v=Ke0QuoJ4tRM)

## 请求帮助完善 HASSbian（我们的 Raspberry Pi 镜像）
为了完善 Home Assistant，我们计划扩展 HASSbian（我们的 Raspberry Pi 镜像）开箱即用的功能。你可能知道，该镜像目前由 [@Landrash] 维护。然而，他还花费了大量时间改进文档，并协助处理许多其他事务。

所以，如果你精通 Linux 并且乐于为开源做贡献，请加入[开发者聊天室][discord-devs]，尝试解决[我们的一个开放问题](https://github.com/home-assistant/pi-gen/issues)。

## VLC 媒体播放器、Broadlink 和 GPSLogger
让你可以控制 [VLC 媒体播放器][vlc-media]，并在已连接的音箱上播放声音。

这个 Broadlink [开关][bl-switch]平台让你可以控制 Broadlink RM2 Pro 和 RM mini 红外+射频设备。这个 Broadlink [传感器][bl-sensor]平台增加了对 Broadlink RM2 和 A1 设备的支持。

[GPSLogger](/home-assistant/integrations/gpslogger) 现在还支持速度、方向、海拔、提供商和活动等属性。

## 全部变更
- 媒体播放器：支持 Sharp [AquaosTV][aquostv]（[@titilambert]）
- 媒体播放器：[VLC][vlc-media] 支持（[@Danielhiversen]）
- 开关：Digital Loggers 继电器（[@dethpickle]）
- 传感器：支持 [Netdata][netdata]（[@fabaff]、[@ezar]）
- 传感器：支持来自奥地利 [ZAMG][zamg] 的天气状况（[@mjl]）
- Verisure：添加 Verisure 智能摄像头截图服务（[@turbokongen]）
- 二进制传感器：添加 [Flic][flic] 按钮支持（[@soldag]）
- 传感器：支持 [Sense HAT][sensehat]（[@farminf]）
- 二进制传感器：[Hikvision][hikvision] 二进制传感器支持（[@mezz64]）
- [文本转语音][tts]支持（[@pvizeli]）
- 传感器：支持 Broadlink [传感器][bl-sensor]（[@Danielhiversen]）
- 开关：现已支持 Broadlink [开关][bl-switch]（[@Danielhiversen]）

- 媒体播放器：为通用媒体播放器添加 `source_list`（[@danieljkemp]）
- 二进制传感器：改进对 Wink 的支持（[@w1ll1am23]）
- 传感器：为 DSMR 添加更多功能（[@aequitas]）
- 自动化：将载荷解析为 JSON（[@balloob]）
- 媒体播放器 - Cast：新的进度指示器（[@balloob]）
- 设备追踪器：新属性（[@balloob]、[@Danielhiversen]）
- 二进制传感器 - netatmo：添加对标签的支持（[@jabesq]）
- 温控：为 RadioThermostat 添加 `away_mode`（[@trisk]）
- 设备追踪器 - nmap：使扫描选项可配置（[@Danielhiversen]）
- 温控 - Ecobee：添加 SmartAway 选项（[@devdelay]）
- 灯 - Hue：添加对 Hue LightGroups 的支持（[@michaelarnauts]）
- 媒体播放器 - Emby：新增对预告片和媒体位置的支持（[@mezz64]）
- 摄像头 - Amcrest：支持分辨率（[@tchellomello]）
- 媒体播放器 - Kodi：修复身份验证问题并添加背景图（[@balloob]、[@joopert]）
- 次要及不那么次要的功能和错误修复来自 [@pvizeli]、[@jminn]、[@magicus]、[@teodoc]、[@fabaff]、[@technicalpickles]、[@balloob]、[@lukas-hetzenecker]、[@rubund]、[@dasos]、[@trisk]、[@armills]、[@auduny]、[@lwis]、[@nkgilley]、[@janLo]、[@keatontaylor]、[@stefan-jonasson]、[@Jypy]、[@jawilson]、[@DavidLP]、[@molobrakos]、[@jabesq]、[@joerocklin]、[@kellerza]、[@kirichkov]、[@r-jordan] 和 [@danielperna84]。

### 0.35.1 版本 - 12 月 18 日

我们收到了一些关于 TTS 的问题报告，这些问题将在 0.35.1 中得到解决。如果你使用 Docker 或 SSL 证书，TTS 组件在将媒体播放器与正确的媒体文件关联时会出问题。可以通过在 HTTP 配置中公开你用于托管 Home Assistant 的 URL 来解决：

```yaml
http:
  base_url: example.duckdns.org
```

 - 修复 OS X 上异步日志导致退出挂起的问题（[@balloob]）
 - 修复文本转语音清除缓存的问题（[@pvizeli]）
 - 允许在 HTTP 组件中设置基础 API URL（[@balloob]）
 - 修复自动化中的偶发错误（[@pvizeli]）

### 0.35.2 版本 - 12 月 19 日

 - 指定基础 URL 时，不再将其与 `server_port` 组合（[@balloob]）

### 0.35.3 版本 - 12 月 23 日

 - 修复 voicerrs 和 post api 的问题（[@pvizeli]）
 - 修复服务调用时异步组件更新的问题（[@pvizeli]）
 - 修复异步日志句柄未关闭的问题（[@pvizeli]）
 - 修复 nest 组件的各种 KeyError 异常（[@technicalpickles]）

###  如果你需要帮助...
...请随时使用我们的[论坛](https://community.home-assistant.io/)，或加入我们的[聊天室][discord]聊一聊。发布说明已启用评论功能，但更建议你使用上述沟通渠道。谢谢。

###  报告问题
遇到了此版本引入的问题？请在我们的[问题追踪器](https://github.com/home-assistant/home-assistant/issues)中报告。请确保填写问题模板中的所有字段。


[@r-jordan]: https://github.com/r-jordan
[@aequitas]: https://github.com/aequitas
[@armills]: https://github.com/armills
[@auduny]: https://github.com/auduny
[@balloob]: https://github.com/balloob
[@Danielhiversen]: https://github.com/Danielhiversen
[@danieljkemp]: https://github.com/danieljkemp
[@danielperna84]: https://github.com/danielperna84
[@dasos]: https://github.com/dasos
[@DavidLP]: https://github.com/DavidLP
[@dethpickle]: https://github.com/dethpickle
[@devdelay]: https://github.com/devdelay
[@ezar]: https://github.com/ezar
[@fabaff]: https://github.com/fabaff
[@farminf]: https://github.com/farminf
[@jabesq]: https://github.com/jabesq
[@janLo]: https://github.com/janLo
[@jawilson]: https://github.com/jawilson
[@jminn]: https://github.com/jminn
[@joerocklin]: https://github.com/joerocklin
[@joopert]: https://github.com/joopert
[@Jypy]: https://github.com/Jypy
[@keatontaylor]: https://github.com/keatontaylor
[@kellerza]: https://github.com/kellerza
[@kirichkov]: https://github.com/kirichkov
[@Landrash]: https://github.com/Landrash
[@lukas-hetzenecker]: https://github.com/lukas-hetzenecker
[@lwis]: https://github.com/lwis
[@magicus]: https://github.com/magicus
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@mezz64]: https://github.com/mezz64
[@michaelarnauts]: https://github.com/michaelarnauts
[@mjl]: https://github.com/mjl
[@molobrakos]: https://github.com/molobrakos
[@nkgilley]: https://github.com/nkgilley
[@pvizeli]: https://github.com/pvizeli
[@rubund]: https://github.com/rubund
[@soldag]: https://github.com/soldag
[@stefan-jonasson]: https://github.com/stefan-jonasson
[@tchellomello]: https://github.com/tchellomello
[@technicalpickles]: https://github.com/technicalpickles
[@teodoc]: https://github.com/teodoc
[@titilambert]: https://github.com/titilambert
[@trisk]: https://github.com/trisk
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23

[vlc-media]: /integrations/vlc
[aquostv]: /integrations/aquostv
[digitalloggers]: /integrations/digitalloggers
[netdata]: /integrations/netdata
[bl-sensor]: /integrations/broadlink#sensor
[bl-switch]: /integrations/broadlink#switch
[hikvision]: /integrations/hikvision
[zamg]: /integrations/zamg#sensor
[flic]: /integrations/flic
[sensehat]: /integrations/sensehat/
[tts]: /integrations/tts/
[discord]: https://discord.gg/home-assistant
[discord-devs]: https://discord.gg/8X8DTH4
