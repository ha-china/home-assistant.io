---
title: "0.27 来了，打破鸡蛋、留下大名：通知、Hue 模拟、安全与统一化登陆 Home Assistant"
description: "HTML5 推送通知与分组支持、配置验证与检查、cover、climate 和 fan。"
date: 2016-08-28 20:30:25 UTC
date_formatted: "August 28, 2016"
author: Robbie Trencheny
author_twitter: Robbie
categories:
- Release-Notes
- Core
---

本周的博客文章只能用一个话题标签来形容：

## #Amazing

<sup>或者<sup>也许<sup>#supersized</sup></sup></sup>

继续阅读，看看本周我们为你准备了哪些 **#Amazing** 的内容 😄！并且一定要读到最后，因为我在下面为你们中坚持到底的少数人留了一份礼物 :)

但首先……

## 一些日常事务

Paulus（[@balloob]）本周在欧洲度假，所以这次发布博客将由我，Robbie（[@robbiet480]）来负责，大家得先忍一忍。别担心，Paulus 很快就会回来继续"拆解"你们的 pull request 😈。

特别感谢本周发布版中帮我把关、确保我细节无误的出色帮手们：[@Teagan42]、[@infamy] 和 [@fabaff]。

至于我的下一个戏法，让我们颁发一些……

## 奖杯

Paulus（[@balloob]）在 [0.26 博客文章](/home-assistant/blog/2016/08/13/foursquare-fast-com-ffmpeg-gpsd/)中分享了他 50 万页面浏览量的数据，我觉得自己必须在某种程度上超越他，所以在过去两周里，我鞭策自己和整个开发社区，为 Home Assistant 倾注了大量心血，为这次发布带来了不是一个，而是六个 **#Amazing** 的数据。截至 0.27，我们已经超越了以下里程碑：

- Travis 上的 [10,000](https://travis-ci.org/home-assistant/home-assistant/builds/154660811) 次构建（恭喜 [@BluGeni]）
- [3,000](https://github.com/home-assistant/home-assistant/pull/3000) 个 issue 和 pull request（谢谢 [@kellerza]！）
- 仅 pull request 就有 [2,000](https://github.com/home-assistant/home-assistant/pull/2991) 个（太棒了 [@fabaff]！！）
- Github 上 900 个 fork！

此外，

- 我们离 Github 上 4,000 颗星非常接近了！
- [我现在的提交数已排到贡献者第 5 名！！！](https://github.com/home-assistant/home-assistant/graphs/contributors) 咦，等等，这个怎么混进来了 😳……

好消息说完了，接下来是本周的发布版，它将继续推动 **#Amazing** 的浪潮，并进入你们 _真正_ 想看的正题。

## 0.27

虽然这次发布非常 **#Amazing**，但我们不得不打破几个鸡蛋（现在你明白标题的梗了吧！）才能做出漂亮的煎蛋卷（显然是用家庭自动化做的），因此一些平台和组件需要引入不向后兼容的更改。请务必阅读下方的[不向后兼容的更改](#backward-incompatible-changes)部分。

### Hue Bridge 模拟

感谢 [@mgbowen]，之前由 [@blocke] 的 [ha-local-echo](https://github.com/blocke/ha-local-echo) 提供的功能现在[直接内置到 Home Assistant 中](/home-assistant/integrations/emulated_hue/)了！这意味着，对于那些设备缺乏或与 Home Assistant 集成不佳的用户（说的就是你，Amazon Echo），现在可以通过让 Home Assistant 伪装成 Hue Bridge 来获得更好的体验。就我个人而言，我以前用过 [@auchter] 的 [Haaska](https://github.com/auchter/haaska)，但发现它响应缓慢，有时甚至完全失效。有了新的 [`emulated_hue`](/home-assistant/integrations/emulated_hue/) 组件，你可以通过 Amazon Echo 在本地控制实体（entity）。

### 通知改进

在 0.27 中，通知系统有一些出色的升级，由我，[@robbiet480]，倾情奉献。

#### HTML5 推送通知

本次发布增加了对 [HTML5] 推送通知的支持，适用于桌面和 Android 设备上的 Chrome/Firefox/Opera。这意味着即使你的 Home Assistant 没有在移动浏览器中打开，你也可以向手机发送通知。使用 Chrome 时，你甚至可以包含 2 个操作按钮，以便从手机的锁屏界面控制 Home Assistant，让你可以执行诸如响起警报或解锁前门等操作，而无需离开通知。再次感谢我（[@robbiet480]）和 Paulus（[@balloob]）在这方面的辛勤工作！

<p class='img'>
  <img src='/home-assistant/images/screenshots/html5-notify.png' />
</p>

#### 通知分组

使用新的 notify `group` 平台，你可以将多个通知平台和 `target` 合并为一个通知服务，从而大幅减少重复的自动化逻辑。更多信息请查看[文档](/home-assistant/integrations/notify.group/)。

#### 不再需要 `target`

对于支持该功能的平台，从新的 HTML5 平台开始，所有可用的 `target` 都将作为独立的服务公开，因此不再需要记住要使用哪个 `target`。请注意，现有的服务仍然存在，所以如果你愿意，可以继续使用 `target`。

### 在重启 Home Assistant 之前验证配置

你是否曾经为了测试配置更改而重启 Home Assistant，结果却发现存在验证错误？好吧，再也不会了！[@kellerza] 添加了一个命令行脚本，它会像你启动 Home Assistant 一样验证你的配置。

```bash
hass --script check_config
```

### 配置验证

本次发布在确保所有平台都包含适当的配置验证方面做出了重大努力。这应该有助于你把配置写对。感谢 [@fabaff]、[@pavoni]、[@pvizeli]、[@nkgilley] 在这方面的辛勤工作，你们太棒了！

<p class='img'>
  <img src='/home-assistant/images/screenshots/config-validation.png' />
</p>

### FFMpeg 运动/噪声检测

得益于 [@pvizeli] 提供的新的二进制传感器平台，现在可以使用 [FFMpeg] 监控视频流并检测运动。

### 组件清理 - Thermostat & HVAC -> Climate。Rollershutter & Garage Door -> Cover

由于我们的迅猛发展，最终出现了一些功能高度重叠的组件。[@turbokongen] 承担了合并它们的艰巨任务。Thermostat 和 HVAC 平台现在合并为新的 Climate 组件。Rollershutter 和 Garage Door 平台现在合并为新的 Cover 组件。你只需替换名称即可轻松升级。例如，将 `thermostat` 替换为 `climate`。旧组件已被弃用，并将在不久的将来被移除。

### 新的 `fan` 组件

随着新的 `climate` 组件的推出，[@Teagan42] 和我（[@robbiet480]）决定我们需要一个更简单的东西来控制风扇。目前它支持控制 Insteon 风扇。MQTT 支持将在 0.28.0 中出现。我本想在 0.27.0 之前实现它，但写这篇博客花了太长时间 😢。

### 所有更改

<img src='/home-assistant/images/supported_brands/html5.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/mqtt.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/hewlett_packard_enterprise.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/wunderground.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- 将 thermostat 和 HVAC 组件合并为新的 [climate] 组件（[@turbokongen]）
- 将 rollershutter 和 garage door 组件合并为新的 [cover] 组件（[@turbokongen]）
- Alarm Control Panel - Manual: 允许在[触发][trigger]后返回之前的状态（[@tobiebooth]）
- Sensor - DHT: 允许范围[检查][checking]（[@open-homeautomation]）
- 灯光实体（entity）现在将[公开][expose]其功能（[@shmuelzon]）
- Sensor: 监控 [HP] 服务器上的 HP ILO 传感器（[@Juggels]）
- Sensor: 监控 [Fritzbox] 通话（[@DavidMStraub]）
- Notify: 现已支持 LlamaLab [Automate]（[@danielperna84]）
- Sensor: 现已支持串行 [CO2] 传感器（[@open-homeautomation]）
- Sensor: MQTT 房间[存在][presence]检测（[@mKerix]）
- Notify: 新的 group 平台允许跨平台对通知目标进行[分组][grouping]（[@robbiet480]）
- [HTML5] 推送通知（[@robbiet480], [@balloob]）
- Weather: 现已支持 [Wunderground]（[@arsaboo], [@Teagan42]）
- 新的 check config 脚本，用于在重启 HA 之前测试配置有效性（[@kellerza]）
- Binary Sensor: 允许使用 FFMpeg [监控][monitoring]摄像头画面（[@pvizeli]）
- Cover: Z-Wave 平台现在支持[位置][positions]（[@nunofgs]）
- Device tracker: 允许使用 [Gravatar] 作为实体图片（[@robbiet480]）
- Notify: 具有已知目标的平台将把它们作为独立服务公开（[@robbiet480]）
- Camera: [MJPEG] 和 [Generic] 摄像头现在可以使用摘要认证（digest auth）进行身份验证（[@meatz]）
- Weather: Forecast.io 现在可以显示每日温度/降水[预报][forecast]值（[@DavidMStraub]）
- Media Player: WebOS TV 现在允许[自定义][webos]源（[@roidayan]）
- Device tracker: 允许使用 [Bluetooth] 低功耗（Low-Energy）追踪设备（[@open-homeautomation]）
- Notify: 确保 [Slack] 消息以正确的用户身份显示（[@technicalpickles]）
- YAML: [Secrets] 将在配置根目录之前的所有父级文件夹中查找值（[@Teagan42]）
- Camera: Generic camera 现在支持[模板][template]（[@balloob]）
- Slack: 允许发送[附件][attachments]（[@technicalpickles]）
- Device Tracking: TP-Link Archer C7 5 GHz 设备现在也能被[发现][found]（[@dpford]）
- Z-Wave: 新增重命名[节点][node]服务（[@jnewland]）
- Wink: [Bug] 修复（[@w1ll1am23]）
- Homematic: 新设备和控制器变量[支持][support]（[@danielperna84], [@pvizeli], [@mcdeck]）
- 允许模拟 [Hue] bridge 来控制实体（[@mgbowen]）
- 新的 [Fan][fan] 组件（[@Teagan42], [@robbiet480]）

### 不向后兼容的更改
- Ecobee3 占用传感器已从 sensor 平台移至 binary sensor 平台。
- Forecast.io 的实体 ID 现在类似于 `sensor.forecastio_temperature`。之前它们类似于 `sensor.weather_temperature`。对于此更改我们深表歉意，但既然我们已有许多天气平台，就需要让 Forecast.io 更加通用。
- [Loop Energy][Loop] 传感器的配置格式略有变化，请根据修订后的文档重新调整格式。
- [SABnzbd] 传感器的配置略有变化。受监控变量不再需要 `type:` 前缀。
- [IMAP] 传感器现在使用 `username` 而不是 `user`。
- [NZBGet] 传感器的变化太多，我无法一一列举。更多信息请参阅文档。

### 弃用
- 使用 `thermostat` 和 `hvac` 组件已被弃用。请迁移到新的 `climate` 组件。（只需更改组件名称，配置是兼容的）
- 使用 `rollershutter` 和 `garage_door` 组件也已被弃用。请迁移到新的 `cover` 组件。（只需更改组件名称，配置是兼容的）

## 收尾

感谢大家陪我坚持到最后。在 Paulus（[@balloob]）离开期间，我会接手他的很多工作，但正如我所说，别担心，他会在 0.28.0 发布之前很久就回来。希望你没有觉得这篇轻松的博客文章与我们一贯的风格相比太过突兀，我写这篇文章时已经是凌晨 2 点，而且已经清醒了将近 20 个小时，所以我有点晕乎乎的哈哈哈 😴。

另外，一如既往地感谢我们的开发者贡献者、文档贡献者，但最重要的是我们的用户！如果没有你们的热情，这只会是 Paulus（@balloob）用来控制家里灯光的一个脚本。

欢迎在 [Discord](https://discord.gg/home-assistant)、我的 [Twitter](https://twitter.com/robbie)，甚至 [Home Assistant Twitter](https://twitter.com/home_assistant) 上告诉我你对这篇博客文章和本次发布的看法。我有没有提到我们有一个全新的 [Facebook 页面](https://www.facebook.com/homeassistantio)，你绝对应该点赞？侧边栏上就有方便的 Facebook 点赞和 Twitter 关注按钮。

我差点忘了你读到这里应得的 🎁：一块 🍪！祝你吃得开心健康 😄。

很快在 Discord 和你的 pull request 评论中见！

-- Robbie

（附言：对于那些直接滚动到底部来领取礼物的人，要知道你并没有像其他人那样赢得它。😄）

## 热修复 0.27.1 - 8 月 30 日

- 将 APCUPSd 迁移到 voluptuous（[@fabaff]）
- Ecobee 操作模式修复（[@turbokongen]）
- 将 ha-ffmpeg 版本更新到 0.9（[@pvizeli]）
- Device tracker 组件与平台验证。不再有 home_range。（[@kellerza]）
- 为 Flux Led 灯泡添加使用 effect:random 的选项（[@tchellomello]）
- smtp 使用 voluptuous（[@pvizeli]）
- 将 sendgrid 升级到 3.2.10（[@fabaff]）
- 将 TwitterAPI 升级到 2.4.2（[@fabaff]）
- 修复由 voluptuous 引入导致的 wemo 发现 bug。（[@pavoni]）
- asuswrt device_tracker 的 bug 修复。（[@Danielhiversen]）
- 移除 Wundeground 传感器中湿度的单位（[@arsaboo]）
- 修复 media_player 描述和 select_source（[@MartinHjelmare]）
- 允许用户配置要对其进行测速的服务器 id（[@Teagan42]）
- asuswrt device_tracker 的 bug 修复。（[@Danielhiversen]）
- 更多 Ecobee 操作模式修复（[@turbokongen]）
- 将模式映射到设定点索引（[@turbokongen]）
- 修复 voluptuous 和 cover 自动发现（[@pvizeli]）
- 修复错误的状态值和 zwave 设定点问题（[@turbokongen]）

## 热修复 0.27.2 - 9 月 3 日
### home-assistant

- Ble fix ([#3019](https://github.com/home-assistant/home-assistant/pull/3019)) - ([@open-homeautomation](https://github.com/open-homeautomation))
- Reset insteon hub ([#3062](https://github.com/home-assistant/home-assistant/pull/3062)) - ([@Teagan42](https://github.com/Teagan42))
- Host should be optional for apcupsd component ([#3072](https://github.com/home-assistant/home-assistant/pull/3072)) - ([@Danielhiversen](https://github.com/Danielhiversen))
- Zwave climate Bugfix: if some setpoints have different units, we should fetch the o… ([#3078](https://github.com/home-assistant/home-assistant/pull/3078)) - ([@turbokongen](https://github.com/turbokongen))
- Bugfix  unit fix ([#3083](https://github.com/home-assistant/home-assistant/pull/3083)) - ([@turbokongen](https://github.com/turbokongen))
- Ecobee humidity slider ([#3088](https://github.com/home-assistant/home-assistant/pull/3088)) - ([@turbokongen](https://github.com/turbokongen))
- Zwave Climate Bugfix: If device was off target temp was null. Default to Heating setpoint ([#3091](https://github.com/home-assistant/home-assistant/pull/3091)) - ([@turbokongen](https://github.com/turbokongen))
- Climate and cover bugfix ([#3097](https://github.com/home-assistant/home-assistant/pull/3097)) - ([@turbokongen](https://github.com/turbokongen))
- Add missing docstrings (fix PEP257 issues) ([#3098](https://github.com/home-assistant/home-assistant/pull/3098)) - ([@fabaff](https://github.com/fabaff))
- Allow None MAC to be loaded from known_devices ([#3102](https://github.com/home-assistant/home-assistant/pull/3102)) - ([@kellerza](https://github.com/kellerza))
- fix homematic climate implementation ([#3114](https://github.com/home-assistant/home-assistant/pull/3114)) - ([@pvizeli](https://github.com/pvizeli))
- Fixed Homematic cover ([#3116](https://github.com/home-assistant/home-assistant/pull/3116)) - ([@danielperna84](https://github.com/danielperna84))
- Bugfix. climate and covermqt ([#3130](https://github.com/home-assistant/home-assistant/pull/3130)) - ([@turbokongen](https://github.com/turbokongen))

### home-assistant-polymer

- Fix missing attributes on the climate and HVAC more info cards ([7e455e2](https://github.com/home-assistant/home-assistant-polymer/commit/7e455e2be1cb7cc4f55628b063019bea548a3182)) - ([@robbiet480](https://github.com/robbiet480))
- Add a default icon for the fan component ([#101](https://github.com/home-assistant/home-assistant-polymer/pull/101)) - ([@robbiet480](https://github.com/robbiet480))

[@arsaboo]: https://github.com/arsaboo
[@auchter]: https://github.com/auchter
[@balloob]: https://github.com/balloob
[@blocke]: https://github.com/blocke
[@BluGeni]: https://github.com/BluGeni
[@Danielhiversen]: https://github.com/Danielhiversen
[@danielperna84]: https://github.com/danielperna84
[@DavidMStraub]: https://github.com/DavidMStraub
[@dpford]: https://github.com/dpford
[@fabaff]: https://github.com/fabaff
[@infamy]: https://github.com/infamy
[@jnewland]: https://github.com/jnewland
[@Juggels]: https://github.com/Juggels
[@kellerza]: https://github.com/kellerza
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@mcdeck]: https://github.com/mcdeck
[@meatz]: https://github.com/meatz
[@mgbowen]: https://github.com/mgbowen
[@mKerix]: https://github.com/mKerix
[@nkgilley]: https://github.com/nkgilley
[@nunofgs]: https://github.com/nunofgs
[@open-homeautomation]: https://github.com/open-homeautomation
[@pavoni]: https://github.com/pavoni
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@roidayan]: https://github.com/roidayan
[@shmuelzon]: https://github.com/shmuelzon
[@tchellomello]: https://github.com/tchellomello
[@Teagan42]: https://github.com/Teagan42
[@technicalpickles]: https://github.com/technicalpickles
[@tobiebooth]: https://github.com/tobiebooth
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23

[checking]: /integrations/dht
[FFMpeg]: /integrations/ffmpeg_motion
[Climate]: /integrations/climate/
[NZBGet]: /integrations/nzbget
[SABnzbd]: /integrations/sabnzbd
[HP]: /integrations/hp_ilo
[Fritzbox]: /integrations/fritzbox#sensor_callmonitor/
[webos]: /integrations/webostv#media-player
[HTML5]: /integrations/html5
[Gravatar]: /integrations/device_tracker/
[Loop]: /integrations/loopenergy
[cover]: /integrations/cover/
[climate]: /integrations/climate/
[expose]: /integrations/light/
[Automate]: /integrations/llamalab_automate
[Secrets]: /topics/secrets/
[trigger]: /integrations/manual
[CO2]: /integrations/mhz19
[presence]: /integrations/mqtt_room
[grouping]: /integrations/notify.group/
[Wunderground]: /integrations/wunderground
[monitoring]: /integrations/ffmpeg_motion
[MJPEG]: /integrations/mjpeg
[Generic]: /integrations/generic_ip_camera
[positions]: /integrations/zwave#cover
[forecast]: /integrations/darksky
[Bluetooth]: /integrations/bluetooth_le_tracker
[Slack]: /integrations/slack
[template]: /integrations/generic_ip_camera
[Bug]: /integrations/wink/
[support]: /integrations/homematic/
[node]: /integrations/zwave/
[found]: /integrations/tplink
[attachments]: /integrations/slack
[Hue]: /integrations/emulated_hue/
[fan]: /integrations/fan/
[IMAP]: /integrations/imap
