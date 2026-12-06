---
title: "0.38：Alert、AppleTV、MQTT 发现和 Yeelight"
description: "更快、更可配置的前端，配置检查，以及核心部分完全迁移至异步"
date: 2017-02-11 08:04:05 +0000
date_formatted: "February 11, 2017"
author:
  - Robbie Trencheny
  - Fabian Affolter
author_twitter: robbie
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-02-0.38/social.png
---

又是一个周六，又一个新版本！

### 核心更新
- 感谢 [@pvizeli]，所有核心组件现在都采用异步方式编写。所有实体（entity）组件都已从同步代码迁移为异步代码！

- 现在，当你使用 `homeassistant.restart` 服务重启 Home Assistant 时，会先检查你的配置。如果配置看起来无效，重启将会失败。

### 前端重写
前端已完全重写，针对速度和断线恢复进行了优化。即使在最慢的手机上，现在也应该能流畅运行。前端现在还使用新的 [WebSockets API][websocket-api] 取代了 [EventStream API][event-stream-api]。

### 自定义状态卡片 UI
一个不错的新功能是可以在前端创建[自定义状态卡片][custom-ui-cards]。快来为灯光、传感器、门锁等编写你自己的状态卡片吧。

### MQTT 发现
MQTT 现在支持[发现（discovery）][mqtt-discovery]功能，这与我们的 [`discovery`][discovery] 组件不同。与 HTTP 传感器和 HTTP 二进制传感器类似，MQTT 发现通过让设备向 Home Assistant 声明自己的存在，从而免除了配置的需要。

### Alert 组件
如果你忘了关前门，新的 [`alert`][alert] 组件可以通过按给定间隔重复发送通知来提醒你。

### Yeelight
[`yeelight`][yeelight] 组件已移植为使用更稳定、功能更完整的 [python-yeelight][python-yeelight] 后端，现在同时支持白光和 RGB 灯泡。该组件还支持渐变过渡，并且可以配置为在更改时将设置保存到灯泡中。目前使用自定义 Yeelight 组件的用户建议改回使用内置版本，并将遇到的任何问题报告到我们的 [issue 跟踪器][issue]。

### Apple TV
[Apple TV][apple-tv] 现在是受支持的 [`media_player`][media-player]！它支持几乎所有媒体播放器功能，包括播放状态和封面的实时显示。

### 全部变更
#### 新平台/组件

- 传感器：支持监控 [OpenEVSE][openevse] 充电桩（[@miniconfig]）
- 语音命令 [API.AI][apiai]（[@adrianlzt]）
- [Alert][alert] 组件（[@rmkraus]）
- [Rflink][rflink] 433Mhz 网关平台及组件（[@aequitas]）
- 门锁：支持 [Nuki.io][nuki] 智能门锁（[@pschmitt]）
- 传感器：[QNAP][qnap] 传感器（[@colinodell]）
- 开关：添加对基于 fritzhome 的 FRITZ!DECT 无线开关的支持（[@BastianPoe]）
- 传感器：添加[月亮][moon]传感器（[@fabaff]）
- 媒体播放器：支持 Orange Livebox Play TV 设备（[@pschmitt]）
- 媒体播放器：[Apple TV][apple-tv] 支持（[@postlund]）
- MQTT：[MQTT 发现][mqtt-discovery]支持（[@balloob]、[@fabaff]）
- 通知：[Mailgun][mailgun] 通知服务（[@pschmitt]）
- 图像处理：支持 [Microsoft 人脸检测][face-detect]（[@pvizeli]）

#### 改进

- 开关 - Pilight：验证不再拒绝字母数字 ID（[@DavidLP]）
- 设备追踪器 - ASUSWrt：修复 `ip neigh` 正则表达式以处理可能的 IPv6 "router" 标志（[@kylehendricks]）
- 灯光 - MySensors：修复 mysensors RGB 和 W 灯的打开问题（[@MartinHjelmare]）
- 灯光 - Yeelight：新的 yeelight 后端库，新功能（[@rytilahti]）
- 温控 - Eq3btsmart：清理模式与可用性，提升版本要求（[@rytilahti]）
- 传感器 - SMA：正确处理单位（[@kellerza]）
- MQTT eventstream：防止交叉配置的 MQTT 事件流中出现无限循环（[@aequitas]）
- 灯光 - [Hue][hue]：修复灯光组不同步状态的问题（[@tboyce1]）
- 设备追踪器 - Owntracks：修复 OwnTracks 状态名称（[@tboyce1]）
- Wink：Wink 空调及额外传感器支持（[@w1ll1am23]）
- Modbus：Modbus write_register 接受列表（[@benvm]）
- 设备追踪器 - Ping：将通过 ping 检测到的设备添加为 SOURCE_TYPE_ROUTER 而不是 GPS（[@michaelarnauts]）
- 温控 - Ecobee：清理 climate 和 ecobee（[@Duoxilian]）
- 传感器 - Miflora：允许指定蓝牙适配器（[@Danielhiversen]）
- 传感器 - [Systemmonitor][systemmonitor]：为 systemmonitor 添加平均负载（[@eagleamon]）
- 传感器 - [Openweathermap][owm]：添加风向（[@fabaff]）
- 通知 - Facebook：允许使用 data 以增强消息（[@adrianlzt]）
- 灯光 - Hyperion：更改 CONF_DEFAULT_COLOR CV 类型（[@Joeboyc2]）
- Mysensors：修复 Windows 上串口的验证（[@MartinHjelmare]）
- 通知 - Webostv：将密钥文件存储在配置目录中（[@pschmitt]）
- TTS：TTS ID3 支持（[@robbiet480]）
- 开关 - Broadlink：添加发送数据包服务（[@Yannic-HAW]）
- Wink：为 Wink 窗帘添加位置支持（[@albertoarias]）
- 灯光 - Flux：使亮度显示对 RGB 设备生效。（[@aequitas]）
- 媒体播放器 - Roku：修复 media_player/roku 的属性错误（[@tchellomello]）
- 灯光 - MQTT template：修复 MQTT 模板灯的亮度滑块（[@ray0711]）
- 模板：添加 `min` 和 `max` Jinja2 [过滤器][filters]（[@sbidoul]）
- 设备追踪器 - Skyhub：改进 Sky Hub 错误处理（[@alexmogavero]）
- 通知 - SMTP：为 MIMEImage 编码添加错误检查（[@stratosmacker]）
- 灯光 - MQTT：在确定 MQTT 灯的能力时检查命令主题（[@herm]）
- 核心：重启前检查配置（[@andrey-git]）
- 灯光 - [Hue][hue]：修复同名分组的问题（@tboyce1）
- 模板：为模板传感器添加 icon_template（@tboyce1）
- Recorder：重构、作用域划分以及更好地处理 SQLAlchemy 会话（[@kellerza]）
- 灯光 - Flux：添加 fluxled 发现支持。（[@aequitas]）
- 媒体播放器 - AppleTV：为 Apple TV 添加发现支持（[@postlund]）
- 传感器 - 模板：改进模板渲染中的警告消息（[@Danielhiversen]）
- 灯光 - Demo：添加 available 属性和类型提示（[@rytilahti]）
- 传感器 - ARWN：对 [ARWN][arwn] 平台的增强（[@sdague]）
- 风扇 - ISY994：更改用于过滤的 medium 状态（[@Teagan42]）
- 温控 - Ecobee：支持 away_mode 作为永久保持，hold_mode 作为临时保持。（[@Duoxilian]）
- Tellduslive：与服务器失去连接时不再抛出异常（[@molobrakos]）
- Zoneminder：重构和 JSON 解码错误处理（[@pschmitt]）
- 图像处理：清理 Base face 类，添加对 microsoft face detect 的支持（[@pvizeli]）

Bug 修复：[@balloob]、[@fabaff]、[@pvizeli]、[@mnoorenberghe] [@Danielhiversen]、[@armills]、[@tchellomello]、[@aequitas]、[@mathewpeterson]、[@molobrakos]、[@michaelarnauts]、[@jabesq]、[@turbokongen]、[@JshWright]、[@andriej]、[@jawilson]、[@andrey-git]、[@nodinosaur]、[@konikvranik]，以及如果你在这里没有找到自己的话，还有你。

### 0.38.1 版本 - 2 月 12 日

- 修复 logbook 排序（[@balloob]）
- 修复 AppleTV 冲突依赖导致 websockets 损坏的问题（[@balloob]）

### 0.38.2 版本 - 2 月 12 日

- 配置验证现在会遵循自定义配置位置（[@balloob]）
- 修复 Python 3.4 上的 Nuki 门锁（[@pschmitt]）
- 修复 myusps 的登录问题（[@happyleavesaoc]）
- 修复新的 customize 下的 hdmi_cec（[@andrey-git]）
- 修复 MQTT 发现（[@fabaff]）
- 修复 Z-Wave 温控器单位（[@turbokongen]）

### 0.38.3 版本 - 2 月 15 日

- Sonos：修复断开连接时丢失收藏源的问题（[@pvizeli]）
- Google 日历：修复 timeMin 丢失事件的问题（[@happyleavesaoc]）
- 修复 Wink PubNub 订阅（[@w1ll1am23]）
- Z-Wave：getter 不再忽略标签（[@andrey-git]）
- Moon：移除计量单位（[@fabaff]）
- MySensors：为 notify 和设备追踪器添加版本要求（[@MartinHjelmare]）

### 0.38.4 版本 - 2 月 21 日

 - Discovery：flux_led 发现在某些系统上导致问题，已被移除（[@bazwilliams]）
 - 隐藏的设备不再显示在视图中（[@balloob]）


### 不向后兼容的变更
- 对 [LG webOS 智能电视][webostv] 的支持得到了改进。这要求你将 `$HOME/.pylgtv` 移动到 `$HASS_CONFIG_DIR/webostv.conf`，否则 Home Assistant 将需要与电视重新配对。
- 图像处理事件已重命名：`identify_face` 变为 `image_processing.detect_face`，`found_plate` 变为 `image_processing.found_plate`
- [FFmpeg 二进制传感器][ffmpeg-bin] 将平台名称从 `ffmpeg` 更改为 `ffmpeg_noise` 和 `ffmpeg_motion`。此外，所有与 FFmpeg 相关的服务都从平台实现移至 [FFmpeg 组件][ffmpeg]，并从 `binary_sensor.ffmpeg_xy` 重命名为 `ffmpeg.xy`。
- 前端核心变更导致所有自定义面板失效。文档尚未更新。要点是你必须使用 `this.hass.entities`、`this.hass.callService` 和 `this.hass.callApi`。

### 如果你需要帮助...
...请随时使用我们非常活跃的[论坛][forum]，或加入我们的[聊天][discord]。本发布说明已启用评论，但更建议你使用前述沟通渠道。谢谢。

### 报告问题
遇到了此版本引入的问题？请在我们的 [issue 跟踪器][issue] 中报告。请确保填写问题模板中的所有字段。

[@bazwilliams]: https://github.com/bazwilliams
[@acambitsis]: https://github.com/acambitsis
[@adrianlzt]: https://github.com/adrianlzt
[@aequitas]: https://github.com/aequitas
[@albertoarias]: https://github.com/albertoarias
[@alexmogavero]: https://github.com/alexmogavero
[@andrey-git]: https://github.com/andrey-git
[@andriej]: https://github.com/andriej
[@armills]: https://github.com/armills
[@balloob]: https://github.com/balloob
[@BastianPoe]: https://github.com/BastianPoe
[@benvm]: https://github.com/benvm
[@colinodell]: https://github.com/colinodell
[@Danielhiversen]: https://github.com/Danielhiversen
[@DavidLP]: https://github.com/DavidLP
[@Duoxilian]: https://github.com/Duoxilian
[@eagleamon]: https://github.com/eagleamon
[@fabaff]: https://github.com/fabaff
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@herm]: https://github.com/herm
[@jabesq]: https://github.com/jabesq
[@jawilson]: https://github.com/jawilson
[@Joeboyc2]: https://github.com/Joeboyc2
[@JshWright]: https://github.com/JshWright
[@kellerza]: https://github.com/kellerza
[@konikvranik]: https://github.com/konikvranik
[@kylehendricks]: https://github.com/kylehendricks
[@LinuxChristian]: https://github.com/LinuxChristian
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@mathewpeterson]: https://github.com/mathewpeterson
[@michaelarnauts]: https://github.com/michaelarnauts
[@miniconfig]: https://github.com/miniconfig
[@mnoorenberghe]: https://github.com/mnoorenberghe
[@molobrakos]: https://github.com/molobrakos
[@nodinosaur]: https://github.com/nodinosaur
[@postlund]: https://github.com/postlund
[@pschmitt]: https://github.com/pschmitt
[@pvizeli]: https://github.com/pvizeli
[@ray0711]: https://github.com/ray0711
[@rmkraus]: https://github.com/rmkraus
[@robbiet480]: https://github.com/robbiet480
[@rytilahti]: https://github.com/rytilahti
[@sbidoul]: https://github.com/sbidoul
[@sdague]: https://github.com/sdague
[@stratosmacker]: https://github.com/stratosmacker
[@tchellomello]: https://github.com/tchellomello
[@Teagan42]: https://github.com/Teagan42
[@turbokongen]: https://github.com/turbokongen
[@valentinalexeev]: https://github.com/valentinalexeev
[@w1ll1am23]: https://github.com/w1ll1am23
[@Yannic-HAW]: https://github.com/Yannic-HAW

[alert]: /integrations/alert/
[apiai]: /integrations/dialogflow
[apple-tv]: /integrations/apple_tv
[arwn]: /integrations/arwn
[custom-ui-cards]: /developers/frontend_creating_custom_ui
[discovery]: /integrations/discovery/
[face-detect]: /integrations/microsoft_face_detect
[ffmpeg-bin]: /integrations/ffmpeg_motion
[ffmpeg]: /integrations/ffmpeg/
[filters]: /topics/templating/#home-assistant-template-extensions
[hue]: /integrations/hue
[mailgun]: /integrations/mailgun
[media-player]: /integrations/media_player/
[moon]: /integrations/moon
[mqtt-discovery]: /integrations/mqtt/#discovery
[nuki]: /integrations/nuki
[openevse]: /integrations/openevse
[owm]: /integrations/openweathermap#sensor
[python-yeelight]: https://gitlab.com/stavros/python-yeelight
[qnap]: /integrations/qnap
[rflink]: /integrations/rflink/
[systemmonitor]: /integrations/systemmonitor
[webostv]: /integrations/webostv#media-player
[yeelight]: /integrations/yeelight

[event-stream-api]: /developers/server_sent_events/
[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[websocket-api]: /developers/websocket_api/
[discord]: https://discord.gg/home-assistant
