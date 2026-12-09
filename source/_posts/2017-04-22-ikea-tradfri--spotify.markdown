---
title: "Home Assistant 0.43：IKEA Trådfri、Spotify，我们的 iOS 应用正式上线"
description: "又一个内容满满的版本。三大重磅新功能，外加大量小改进。"
date: 2017-04-22 01:04:05 +0000
date_formatted: "April 22, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-04-0.43/components.png
---

<a href='/home-assistant/integrations/#added_in_current_version'><img src='/home-assistant/images/blog/2017-04-0.43/components.png' style='border: 0;box-shadow: none;'></a>

太棒了。0.43 版本来了，这将是一个杀手级的版本。一直在社交媒体上关注我们的朋友可能已经注意到，[我们对全新的 IKEA Trådfri 系列产品感到非常兴奋][ikea-blog]。因此我们非常高兴地宣布，感谢 [@ggravlingen]、[@MartinHjelmare] 和我本人的努力，这个版本将首次支持 IKEA 灯泡。Home Assistant 会自动检测你网络中的网关，按照说明操作后，你就可以控制你的灯具了。

<p class='img'>
<img src='/home-assistant/images/blog/2017-04-tradfri/discovery.png' />
自动发现之后，Home Assistant 会要求用户完成与网关的配对。
</p>

如果你错过了另一条大新闻：[@robbiet480] 发布了[我们 iOS 应用的第一个版本][ios]！虽然花了一年多的时间，但它提供了一些很棒的方式，让你的 iDevice 与 Home Assistant 协同工作。热烈祝贺 Robbie 成功发布！与我们其他部分一样，该应用以 APACHE 2 协议开源，欢迎贡献者参与。[快去看看吧。][ios-source]

本版本要特别感谢 [@happyleavesaoc]，他为 Home Assistant 持续贡献了大量优秀的成果。他的第一次贡献要追溯到 2015 年 10 月，从那以后，[@happyleavesaoc] 负责了许多平台和 bug 修复，包括本版本中的 Spotify 平台。谢谢 [@happyleavesaoc]，你是让我们社区如此出色的典范。

新的 Spotify 集成基于全新的 Spotify Connect Playback API。它支持播放控制、专辑封面以及切换所控制的 Spotify 设备。

另外请注意，[申请][application]我们低功耗服务器抽奖活动的截止时间是本周末，这些服务器是[我们赢得 2017 年 Thomas Krenn 奖][krenn]时获得的。[快去申请吧！][application]

[ikea-blog]: /blog/2017/04/17/ikea-tradfri-internet-of-things-done-right/
[ios]: /blog/2017/04/15/ios/
[ios-source]: https://github.com/home-assistant/home-assistant-ios
[krenn]: /blog/2017/04/01/thomas-krenn-award/
[application]: https://community.home-assistant.io/c/contest-2017

## 新平台

- MaryTTS 平台（[@johanpalmqvist] - [#6988]）（[tts.marytts 文档]）（新平台）
- Telegram bot 组件（包括 webhook 和轮询平台）（[@sander76] - [#6913]）（[telegram_bot 文档]）（[telegram_bot.polling 文档]）（[telegram_bot.webhooks 文档]）（破坏性变更）（新平台）
- 支持来自 Neato 的地图数据（[@turbokongen] - [#6939]）（[neato 文档]）（[camera.neato 文档]）（[sensor.neato 文档]）（新平台）
- 支持 IKEA Trådfri（[@ggravlingen] - [#7074]）（[light.tradfri 文档]）（新平台）
- MQTT 摄像头（[@MrMep] - [#7092]）（[camera.mqtt 文档]）（新平台）
- LIFX 云端场景支持（[@amelchio] - [#7124]）（[scene.lifx_cloud 文档]）（新平台）
- Spotify 媒体播放器（[@happyleavesaoc] - [#6980]）（[media_player.spotify 文档]）（新平台）
- JSON MQTT 设备追踪器（[@MrMep] - [#7055]）（新平台）
- Opensky 传感器（[@happyleavesaoc] - [#7061]）（[sensor.opensky 文档]）（新平台）
- Ping 二进制传感器（[@fabaff] - [#7052]）（[binary_sensor.ping 文档]）（新平台）
- myStrom WiFi 灯泡（[@fabaff] - [#7161]）（[light.mystrom 文档]）（新平台）

<!--more-->
## 向后不兼容的变更

- 从 `homeassistant.remote` 中移除已弃用的类（[@balloob] - [#7011]）
- min_max 传感器有了不同的默认名称，并且会忽略未知状态（[@micw] - [#6786]）
- `telegram_webhooks` 已转换为新的 `telegram_bot` 组件。它有两个平台：webhook 平台和轮询平台（[@sander76] - [#6913]）（[telegram_bot 文档]）（[telegram_bot.polling 文档]）（[telegram_bot.webhooks 文档]）

```yaml
telegram_bot:
    platform: webhooks
    api_key : api_key_here
    allowed_chat_ids:
        - 123456
        - 456789
```

- Lutron_Caseta：不再需要在配置中指定用户名和密码。（[@gurumitts] - [#7165]）（[lutron_caseta 文档]）
- mvglive：配置已更新，以支持多班次出发信息（[@mountainsandcode] - [#6953]）（[sensor.mvglive 文档]）

```yaml
sensor:
  - platform: mvglive
    nextdeparture:
     - station: Hauptbahnhof
       name: Hbf
       destinations: ['München Flughafen Terminal','Markt Schwaben']
       products: "S-Bahn"
       timeoffset: 2
     - station: Sendlinger Tor
       lines: ['U2','U8']
     - station: Scheidplatz
       products: ['U-Bahn']
       directions: "1"
```

## 如果你需要帮助……
……请随时使用我们非常活跃的[论坛][forum]，或者加入我们的[聊天][discord]。本发布说明已启用评论，但更建议你使用上述沟通渠道。谢谢。

## 报告问题
遇到了本版本引入的问题？请在我们的[问题追踪器][issue]中报告。请务必填写问题模板中的所有字段。

## 0.43.1 版本 - 4 月 25 日

- Zwave 窗帘针对 graber 卷帘的临时解决方案。（[@turbokongen] - [#7204]）（[cover.zwave 文档]）（zwave.workaround 文档）
- 将 paho-mqtt 升级到 1.2.3（[@fabaff] - [#7214]）
- 针对 wemo 订阅 bug 的临时解决方案。（[@pavoni] - [#7245]）（[wemo 文档]）（[switch.wemo 文档]）
- 修复 telegram webhooks（[@MartinHjelmare] - [#7236]）（[telegram_bot 文档]）（[telegram_bot.webhooks 文档]）
- 规避 Hook api 响应中错误的 content-type（[@KlaasH] - [#7267]）
- Recorder：检查包含 None 值的 ENTITY_ID 键（[@balloob] - [#7287]）（[recorder 文档]）

## 0.43.2 版本 - 4 月 27 日

- 前端：修复历史/日志簿的默认日期（@amelchio）
- 前端：修复日志簿界面（@balloob）
- 将 pytradfri 升级到 1.1（[@balloob] - [#7290]）
- 将 python-telegram-bot 升级到 5.3.1（[@fabaff] - [#7311]）（[notify.telegram 文档]）（[telegram_bot.polling 文档]）（[telegram_bot.webhooks 文档]）
- aioautomatic 版本号提升（[@armills] - [#7300]）
- automatic 版本号提升（[@armills] - [#7329]）
- 修复测试 HTML5 时破坏 SSL 的问题（[@balloob] - [#7310]）（[notify.html5 文档]）
- 修复在 Docker 中构建 Python Open Z-Wave 的问题（[@balloob] - [#7337]）

## 全部变更

- 为 aiohttp2 更新 kodi（[@armills] - [#6967]）（[media_player.kodi 文档]）（[notify.kodi 文档]）
- 修复 current_temperature 被四舍五入的问题（[@aufano] - [#6960]）（[climate 文档]）
- 修复时间和任务协程的 bug（[@pvizeli] - [#6968]）
- HassIO 初始导入（[@pvizeli] - [#6935]）
- 保留 customize glob 的顺序。（[@andrey-git] - [#6963]）
- Foscam 摄像头：获取摄像头图像时增加异常处理，以避免在主机不可达或出现任何 URL 错误时产生 Python 异常（[@viswa-swami] - [#6964]）（[camera.foscam 文档]）
- light.yeelight：捕获后端库的 i/o 相关异常（[@rytilahti] - [#6952]）
- 从日落到黎明（[@BillyNate] - [#6857]）（[sun 文档]）
- 为 zwave 服务添加测试（[@armills] - [#6937]）（[zwave 文档]）
- 修复 control+c 退出 HASS 的问题（[@balloob] - [#6974]）
- 为 aiohttp v2 更新 Emby（[@mezz64] - [#6981]）
- switch.tplink：升级到最新的上游版本，增加了对使用较新通信协议的插头的支持（[@rytilahti] - [#6979]）（[switch.tplink 文档]）
- switch.tplink：提升 pyhs100 版本要求（[@rytilahti] - [#6986]）
- 为 ZWaveDeviceEntityValues 辅助元素添加测试（[@armills] - [#6978]）（[zwave 文档]）
- 将 Amcrest 模块提升到 1.1.8（[@tchellomello] - [#6990]）
- 更新 gstreamer（[@happyleavesaoc] - [#6987]）（[media_player.gstreamer 文档]）
- 启动耗时过长时发出警告。（[@balloob] - [#6975]）
- 升级到 aiohttp 2.0.6（[@balloob] - [#6992]）
- 让发现过程不阻塞启动（[@balloob] - [#6991]）
- 将 aiohttp 降级到 205（[@balloob] - [#6994]）
- 提升 pywemo 版本。（[@pavoni] - [#7004]）
- 修复 Synology 摄像头 content type（[@balloob] - [#7010]）（[camera.synology 文档]）
- 修复另外两处 Synology JSON 解析问题（[@balloob] - [#7014]）
- 提升 pyalarmdotcom 以支持新版 aiohttp（[@Xorso] - [#7021]）
- 修复美国州检查（修复 #7015）（[@fabaff] - [#7017]）
- 移除已弃用的 remote 类（[@balloob] - [#7011]）（破坏性变更）
- 将 'vendor_id' 替换为 'arch'（修复 #7003）（[@fabaff] - [#7023]）
- 为 slugify 增加更多测试（[@micw] - [#7027]）
- 增加 ZWave 测试覆盖率（[@armills] - [#7024]）（[zwave 文档]）
- 提升 ups 版本（[@happyleavesaoc] - [#7033]）
- 更新 usps 版本（[@happyleavesaoc] - [#7035]）
- 更新 fedex（[@happyleavesaoc] - [#7034]）
- Google TTS 无法读取百分号（#6971）（[@pezinek] - [#7030]）（[tts.google 文档]）
- 功能/min max 改进（[@micw] - [#6786]）（破坏性变更）
- 将 psutil 升级到 5.2.2（[@fabaff] - [#7037]）（[sensor.systemmonitor 文档]）
- 将 sendgrid 升级到 4.0.0（[@fabaff] - [#7038]）（[notify.sendgrid 文档]）
- 增加缺失的线路名称限制（修复 #7039）（[@DavidMStraub] - [#7040]）（[sensor.mvglive 文档]）
- 修复 LIFX 注销时的文件泄漏（[@amelchio] - [#7031]）（[light.lifx 文档]）
- 让核心在服务调用时检查设备的可用状态（[@pvizeli] - [#7045]）
- 移除配置示例（[@fabaff] - [#7048]）
- 修复等待启动事件的 bug（[@pvizeli] - [#7013]）
- 修复滑块的 bug（[@pvizeli] - [#7047]）（[input_slider 文档]）
- 添加 MaryTTS 平台（[@johanpalmqvist] - [#6988]）（[tts.marytts 文档]）（新平台）
- 修复 mysensors 回调（[@MartinHjelmare] - [#7057]）（[mysensors 文档]）（[device_tracker.mysensors 文档]）
- 将 chardet 限制在 2.3（[@balloob] - [#7063]）
- 修复带德语变音字母 ss 的 slugify（[@micw] - [#7029]）
- 提升 aiohttp 速度（[@balloob] - [#7064]）
- 将 netdisco 升级到 1.0.0rc2（[@balloob] - [#7008]）
- Telegram bot 组件（包括 webhook 和轮询平台）（[@sander76] - [#6913]）（[telegram_bot 文档]）（[telegram_bot.polling 文档]）（[telegram_bot.webhooks 文档]）（破坏性变更）（新平台）
- 将 paho-mqtt 升级到 1.2.2（[@fabaff] - [#7066]）
- 修复在 added_to_hass 上注册回调的处理（[@pvizeli] - [#7067]）
- Lutron。修复回调注册的 bug。（[@pvizeli] - [#7042]）
- 添加 AlarmDecoder 平台（[@hawk259] - [#6900]）
- 为 Zwave node_entity 添加通信数据属性（[@turbokongen] - [#6813]）（[zwave 文档]）
- 为 zwave 节点添加 product_name 属性。（[@andrey-git] - [#7071]）
- 将 braviarc 版本提升到 0.3.7（[@robbiet480] - [#7078]）（[media_player.braviatv 文档]）
- 修复 fido 传感器中的账户余额（[@titilambert] - [#7077]）（[sensor.fido 文档]）
- MQTT：管理二进制负载（[@MrMep] - [#6976]）（[mqtt 文档]）
- 将 qnapstats 库版本提升到 0.2.4（[@colinodell] - [#7085]）（[sensor.qnap 文档]）
- 添加对来自 Neato 的地图数据的支持（[@turbokongen] - [#6939]）（[neato 文档]）（[camera.neato 文档]）（[sensor.neato 文档]）（新平台）
- 添加对 IKEA Trådfri 网关的初始支持（[@ggravlingen] - [#7074]）（[light.tradfri 文档]）（新平台）
- 提升 zwave node_entity 的线程安全性（[@andrey-git] - [#7087]）
- Uber 版本号提升（[@armills] - [#7100]）（sensor.uber 文档）
- 未配置产品 id 时应获取所有 id（[@armills] - [#7091]）
- 将 aiohttp 升级到 2.0.7（[@fabaff] - [#7106]）
- 更新文件头，为默认值添加常量，并更新日志消息（[@fabaff] - [#7110]）
- 将 speedtest-cli 升级到 1.0.4（[@fabaff] - [#7105]）（[sensor.speedtest 文档]）
- 移除全局禁用的 pylint 问题并更新文档字符串（[@fabaff] - [#7111]）
- 为 automatic 使用第三方库 aioautomatic（[@armills] - [#7126]）
- 将 chardet 升级到 3.0.2（[@fabaff] - [#7112]）
- 将 ping 追踪器的 stderr 发送到 devnull（[@amelchio] - [#7096]）（[device_tracker.ping 文档]）
- 将 Amcrest 模块升级到 1.1.9 以支持新固件版本：（[@tchellomello] - [#7130]）
- MQTT 摄像头（[@MrMep] - [#7092]）（[camera.mqtt 文档]）（新平台）
- 将版本号提升到 0.43.0.dev0（[@MartinHjelmare] - [#7132]）
- 加载 zwave 面板（[@balloob] - [#7127]）（[zwave 文档]）
- IKEA Trådfri 网关：添加对 RGB 的支持（[@ggravlingen] - [#7115]）（[light.tradfri 文档]）
- 让 Trådfri 可被发现（[@balloob] - [#7128]）
- 将版本号改为可选的字符串，以修复 iOS 1.0.1 引入的识别问题（[@robbiet480] - [#7141]）
- 修复 zwave RGB 设置（[@armills] - [#7137]）
- 在演示中用 cover 替换 rollershutter（[@robbiet480] - [#7140]）
- 为自动化的初始状态添加调试日志（[@armills] - [#7068]）（[automation 文档]）
- is_state 和 is_state_attr 始终返回 True/False（[@amelchio] - [#7138]）
- 添加 LIFX 云端场景支持（[@amelchio] - [#7124]）（[scene.lifx_cloud 文档]）（新平台）
- 修复名称消失的 LIFX 灯（[@amelchio] - [#7119]）（[light.lifx 文档]）
- lutron：修复阻止回调注册的拼写错误（[@thecynic] - [#7148]）（[lutron 文档]）
- 修复 HassIO 超时 bug（[@pvizeli] - [#7155]）
- 小幅修复随机效果，以使用完整的 rgb 范围。因此 255 不再被排除。（[@Mister-Espria] - [#7156]）（[light.flux_led 文档]）（[light.yeelight 文档]）
- 在 rest_command 中暴露 content_type（[@cmsimike] - [#7101]）
- 添加 vera 电表。（[@pavoni] - [#7134]）（[vera 文档]）（[sensor.vera 文档]）
- 添加对 tradfri 色温的支持（[@MartinHjelmare] - [#7153]）（[light.tradfri 文档]）
- 禁用 MQTT 摄像头测试（[@balloob] - [#7164]）
- myStrom WiFi 灯泡（[@fabaff] - [#7161]）
- 修复 #7026，添加新的 wol 参数（[@titilambert] - [#7144]）（[switch.wake_on_lan 文档]）
- 为 Wemo 开关添加订阅更新，修复 Insight 开关中的 bug，修复 wemo 动作传感器 bug，修复 wemo 发现（[@pavoni] - [#7135]）（[wemo 文档]）
- 更新 neato.py（[@michaelarnauts] - [#7166]）（[neato 文档]）
- 追踪已添加的播放器（[@molobrakos] - [#7149]）
- 修复 id zone 不匹配的问题（[@gurumitts] - [#7165]）（[lutron_caseta 文档]）（破坏性变更）
- 将 pytradfri 升级到 1.0（[@balloob] - [#7163]）
- 值为 0 不应被视为 `unknown`。（[@aequitas] - [#7139]）
- 升级 netdisco（[@balloob] - [#7171]）
- 为 kodi 平台添加新服务（[@alexmogavero] - [#6426]）（[media_player 文档]）（[media_player.kodi 文档]）
- 抑制回溯并将 PyMata 升级到 2.14（[@fabaff] - [#7176]）（[arduino 文档]）
- 禁用 invalid-sequence-index（[@fabaff] - [#7177]）
- 将 mypy 升级到 0.501（由 mypy-lang 更名而来）（[@fabaff] - [#7117]）
- 为 API 失败添加条件（[@sytone] - [#7181]）
- 将 history 添加到组件优先级列表（[@balloob] - [#7173]）
- 微调 Tradfri（[@balloob] - [#7172]）（[light.tradfri 文档]）
- MQTT 摄像头测试（[@MrMep] - [#7175]）
- 更新 pylgtv 模块以修复超时问题（[@hmn] - [#7184]）（[media_player.webostv 文档]）（[notify.webostv 文档]）
- 修复 wemo 发现（[@balloob] - [#7183]）（[wemo 文档]）（[light.wemo 文档]）（[switch.wemo 文档]）
- 添加 Bose soundtouch 发现支持并升级 libsoundtouch 库（[@CharlesBlonde] - [#7005]）
- Spotify 媒体播放器（[@happyleavesaoc] - [#6980]）（[media_player.spotify 文档]）（新平台）
- JSON MQTT 设备追踪器（[@MrMep] - [#7055]）（新平台）
- Opensky 传感器（[@happyleavesaoc] - [#7061]）（[sensor.opensky 文档]）（新平台）
- 添加 ping 二进制传感器（[@fabaff] - [#7052]）（[binary_sensor.ping 文档]）（新平台）
- 添加 light.pwm 组件。（[@soldag] - [#7009]）
- 修复 LG webos TV 预览缺失时的错误（[@masarliev] - [#6755]）（[media_player.webostv 文档]）
- 修复 Apple TV 的自动发现（[@postlund] - [#7188]）（[media_player.apple_tv 文档]）
- 不可用时不再请求封面图（[@postlund] - [#7189]）（[media_player.apple_tv 文档]）
- mvglive 的 bug 修复与改进（[@mountainsandcode] - [#6953]）（[sensor.mvglive 文档]）（破坏性变更）
- 将 py-cpuinfo 升级到 3.2.0（[@fabaff] - [#7190]）（[sensor.cpuspeed 文档]）
- 查询 modbus 传感器时支持输入寄存器。（[@LvivEchoes] - [#7082]）（[modbus 文档]）（[sensor.modbus 文档]）
- 将 HassIO 添加到发现组件（[@pvizeli] - [#7195]）
- LIFX 灯光效果（[@amelchio] - [#7145]）（[light.lifx 文档]）
- HassIO API v2（[@pvizeli] - [#7201]）
- LIFX 灯支持 xy_color（[@amelchio] - [#7208]）（[light.lifx 文档]）
- 更新 ios.py（[@biacz] - [#7160]）
- 修复 arwn 平台在接收到事件时更新 hass 状态（[@sdague] - [#7202]）
- Issue 6749：将 pylgtv 更新到 0.1.6，以修复 asyncio 循环中的线程泄漏（[@hmn] - [#7199]）（[media_player.webostv 文档]）（[notify.webostv 文档]）

[#6426]: https://github.com/home-assistant/home-assistant/pull/6426
[#6755]: https://github.com/home-assistant/home-assistant/pull/6755
[#6786]: https://github.com/home-assistant/home-assistant/pull/6786
[#6813]: https://github.com/home-assistant/home-assistant/pull/6813
[#6857]: https://github.com/home-assistant/home-assistant/pull/6857
[#6900]: https://github.com/home-assistant/home-assistant/pull/6900
[#6913]: https://github.com/home-assistant/home-assistant/pull/6913
[#6935]: https://github.com/home-assistant/home-assistant/pull/6935
[#6937]: https://github.com/home-assistant/home-assistant/pull/6937
[#6939]: https://github.com/home-assistant/home-assistant/pull/6939
[#6952]: https://github.com/home-assistant/home-assistant/pull/6952
[#6953]: https://github.com/home-assistant/home-assistant/pull/6953
[#6960]: https://github.com/home-assistant/home-assistant/pull/6960
[#6963]: https://github.com/home-assistant/home-assistant/pull/6963
[#6964]: https://github.com/home-assistant/home-assistant/pull/6964
[#6966]: https://github.com/home-assistant/home-assistant/pull/6966
[#6967]: https://github.com/home-assistant/home-assistant/pull/6967
[#6968]: https://github.com/home-assistant/home-assistant/pull/6968
[#6974]: https://github.com/home-assistant/home-assistant/pull/6974
[#6975]: https://github.com/home-assistant/home-assistant/pull/6975
[#6976]: https://github.com/home-assistant/home-assistant/pull/6976
[#6978]: https://github.com/home-assistant/home-assistant/pull/6978
[#6979]: https://github.com/home-assistant/home-assistant/pull/6979
[#6980]: https://github.com/home-assistant/home-assistant/pull/6980
[#6981]: https://github.com/home-assistant/home-assistant/pull/6981
[#6986]: https://github.com/home-assistant/home-assistant/pull/6986
[#6987]: https://github.com/home-assistant/home-assistant/pull/6987
[#6988]: https://github.com/home-assistant/home-assistant/pull/6988
[#6990]: https://github.com/home-assistant/home-assistant/pull/6990
[#6991]: https://github.com/home-assistant/home-assistant/pull/6991
[#6992]: https://github.com/home-assistant/home-assistant/pull/6992
[#6994]: https://github.com/home-assistant/home-assistant/pull/6994
[#7004]: https://github.com/home-assistant/home-assistant/pull/7004
[#7005]: https://github.com/home-assistant/home-assistant/pull/7005
[#7008]: https://github.com/home-assistant/home-assistant/pull/7008
[#7009]: https://github.com/home-assistant/home-assistant/pull/7009
[#7010]: https://github.com/home-assistant/home-assistant/pull/7010
[#7011]: https://github.com/home-assistant/home-assistant/pull/7011
[#7013]: https://github.com/home-assistant/home-assistant/pull/7013
[#7014]: https://github.com/home-assistant/home-assistant/pull/7014
[#7017]: https://github.com/home-assistant/home-assistant/pull/7017
[#7021]: https://github.com/home-assistant/home-assistant/pull/7021
[#7023]: https://github.com/home-assistant/home-assistant/pull/7023
[#7024]: https://github.com/home-assistant/home-assistant/pull/7024
[#7027]: https://github.com/home-assistant/home-assistant/pull/7027
[#7029]: https://github.com/home-assistant/home-assistant/pull/7029
[#7030]: https://github.com/home-assistant/home-assistant/pull/7030
[#7031]: https://github.com/home-assistant/home-assistant/pull/7031
[#7033]: https://github.com/home-assistant/home-assistant/pull/7033
[#7034]: https://github.com/home-assistant/home-assistant/pull/7034
[#7035]: https://github.com/home-assistant/home-assistant/pull/7035
[#7037]: https://github.com/home-assistant/home-assistant/pull/7037
[#7038]: https://github.com/home-assistant/home-assistant/pull/7038
[#7040]: https://github.com/home-assistant/home-assistant/pull/7040
[#7042]: https://github.com/home-assistant/home-assistant/pull/7042
[#7045]: https://github.com/home-assistant/home-assistant/pull/7045
[#7047]: https://github.com/home-assistant/home-assistant/pull/7047
[#7048]: https://github.com/home-assistant/home-assistant/pull/7048
[#7052]: https://github.com/home-assistant/home-assistant/pull/7052
[#7055]: https://github.com/home-assistant/home-assistant/pull/7055
[#7057]: https://github.com/home-assistant/home-assistant/pull/7057
[#7061]: https://github.com/home-assistant/home-assistant/pull/7061
[#7063]: https://github.com/home-assistant/home-assistant/pull/7063
[#7064]: https://github.com/home-assistant/home-assistant/pull/7064
[#7066]: https://github.com/home-assistant/home-assistant/pull/7066
[#7067]: https://github.com/home-assistant/home-assistant/pull/7067
[#7068]: https://github.com/home-assistant/home-assistant/pull/7068
[#7071]: https://github.com/home-assistant/home-assistant/pull/7071
[#7074]: https://github.com/home-assistant/home-assistant/pull/7074
[#7077]: https://github.com/home-assistant/home-assistant/pull/7077
[#7078]: https://github.com/home-assistant/home-assistant/pull/7078
[#7082]: https://github.com/home-assistant/home-assistant/pull/7082
[#7085]: https://github.com/home-assistant/home-assistant/pull/7085
[#7087]: https://github.com/home-assistant/home-assistant/pull/7087
[#7091]: https://github.com/home-assistant/home-assistant/pull/7091
[#7092]: https://github.com/home-assistant/home-assistant/pull/7092
[#7096]: https://github.com/home-assistant/home-assistant/pull/7096
[#7100]: https://github.com/home-assistant/home-assistant/pull/7100
[#7101]: https://github.com/home-assistant/home-assistant/pull/7101
[#7105]: https://github.com/home-assistant/home-assistant/pull/7105
[#7106]: https://github.com/home-assistant/home-assistant/pull/7106
[#7110]: https://github.com/home-assistant/home-assistant/pull/7110
[#7111]: https://github.com/home-assistant/home-assistant/pull/7111
[#7112]: https://github.com/home-assistant/home-assistant/pull/7112
[#7115]: https://github.com/home-assistant/home-assistant/pull/7115
[#7117]: https://github.com/home-assistant/home-assistant/pull/7117
[#7119]: https://github.com/home-assistant/home-assistant/pull/7119
[#7124]: https://github.com/home-assistant/home-assistant/pull/7124
[#7126]: https://github.com/home-assistant/home-assistant/pull/7126
[#7127]: https://github.com/home-assistant/home-assistant/pull/7127
[#7128]: https://github.com/home-assistant/home-assistant/pull/7128
[#7130]: https://github.com/home-assistant/home-assistant/pull/7130
[#7132]: https://github.com/home-assistant/home-assistant/pull/7132
[#7134]: https://github.com/home-assistant/home-assistant/pull/7134
[#7135]: https://github.com/home-assistant/home-assistant/pull/7135
[#7137]: https://github.com/home-assistant/home-assistant/pull/7137
[#7138]: https://github.com/home-assistant/home-assistant/pull/7138
[#7139]: https://github.com/home-assistant/home-assistant/pull/7139
[#7140]: https://github.com/home-assistant/home-assistant/pull/7140
[#7141]: https://github.com/home-assistant/home-assistant/pull/7141
[#7144]: https://github.com/home-assistant/home-assistant/pull/7144
[#7145]: https://github.com/home-assistant/home-assistant/pull/7145
[#7148]: https://github.com/home-assistant/home-assistant/pull/7148
[#7149]: https://github.com/home-assistant/home-assistant/pull/7149
[#7153]: https://github.com/home-assistant/home-assistant/pull/7153
[#7155]: https://github.com/home-assistant/home-assistant/pull/7155
[#7156]: https://github.com/home-assistant/home-assistant/pull/7156
[#7160]: https://github.com/home-assistant/home-assistant/pull/7160
[#7161]: https://github.com/home-assistant/home-assistant/pull/7161
[#7163]: https://github.com/home-assistant/home-assistant/pull/7163
[#7164]: https://github.com/home-assistant/home-assistant/pull/7164
[#7165]: https://github.com/home-assistant/home-assistant/pull/7165
[#7166]: https://github.com/home-assistant/home-assistant/pull/7166
[#7171]: https://github.com/home-assistant/home-assistant/pull/7171
[#7172]: https://github.com/home-assistant/home-assistant/pull/7172
[#7173]: https://github.com/home-assistant/home-assistant/pull/7173
[#7175]: https://github.com/home-assistant/home-assistant/pull/7175
[#7176]: https://github.com/home-assistant/home-assistant/pull/7176
[#7177]: https://github.com/home-assistant/home-assistant/pull/7177
[#7181]: https://github.com/home-assistant/home-assistant/pull/7181
[#7183]: https://github.com/home-assistant/home-assistant/pull/7183
[#7184]: https://github.com/home-assistant/home-assistant/pull/7184
[#7188]: https://github.com/home-assistant/home-assistant/pull/7188
[#7189]: https://github.com/home-assistant/home-assistant/pull/7189
[#7190]: https://github.com/home-assistant/home-assistant/pull/7190
[#7195]: https://github.com/home-assistant/home-assistant/pull/7195
[#7199]: https://github.com/home-assistant/home-assistant/pull/7199
[#7201]: https://github.com/home-assistant/home-assistant/pull/7201
[#7202]: https://github.com/home-assistant/home-assistant/pull/7202
[#7208]: https://github.com/home-assistant/home-assistant/pull/7208
[@BillyNate]: https://github.com/BillyNate
[@CharlesBlonde]: https://github.com/CharlesBlonde
[@DavidMStraub]: https://github.com/DavidMStraub
[@JesseWebDotCom]: https://github.com/JesseWebDotCom
[@LvivEchoes]: https://github.com/LvivEchoes
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@Mister-Espria]: https://github.com/Mister-Espria
[@MrMep]: https://github.com/MrMep
[@Xorso]: https://github.com/Xorso
[@aequitas]: https://github.com/aequitas
[@alexmogavero]: https://github.com/alexmogavero
[@amelchio]: https://github.com/amelchio
[@andrey-git]: https://github.com/andrey-git
[@armills]: https://github.com/armills
[@aufano]: https://github.com/aufano
[@balloob]: https://github.com/balloob
[@biacz]: https://github.com/biacz
[@cmsimike]: https://github.com/cmsimike
[@colinodell]: https://github.com/colinodell
[@fabaff]: https://github.com/fabaff
[@ggravlingen]: https://github.com/ggravlingen
[@gurumitts]: https://github.com/gurumitts
[@happyleavesaoc]: https://github.com/happyleavesaoc
[@hawk259]: https://github.com/hawk259
[@hmn]: https://github.com/hmn
[@johanpalmqvist]: https://github.com/johanpalmqvist
[@masarliev]: https://github.com/masarliev
[@mezz64]: https://github.com/mezz64
[@michaelarnauts]: https://github.com/michaelarnauts
[@micw]: https://github.com/micw
[@molobrakos]: https://github.com/molobrakos
[@mountainsandcode]: https://github.com/mountainsandcode
[@pavoni]: https://github.com/pavoni
[@pezinek]: https://github.com/pezinek
[@postlund]: https://github.com/postlund
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@rytilahti]: https://github.com/rytilahti
[@sander76]: https://github.com/sander76
[@sdague]: https://github.com/sdague
[@soldag]: https://github.com/soldag
[@sytone]: https://github.com/sytone
[@tchellomello]: https://github.com/tchellomello
[@thecynic]: https://github.com/thecynic
[@titilambert]: https://github.com/titilambert
[@turbokongen]: https://github.com/turbokongen
[@viswa-swami]: https://github.com/viswa-swami

[arduino docs]: /integrations/arduino/
[automation docs]: /integrations/automation/
[binary_sensor.ping docs]: /integrations/ping#binary-sensor
[binary_sensor.wemo docs]: /integrations/wemo
[camera.foscam docs]: /integrations/foscam
[camera.mqtt docs]: /integrations/camera.mqtt/
[camera.neato docs]: /integrations/neato#camera
[camera.synology docs]: /integrations/synology
[climate docs]: /integrations/climate/
[device_tracker.mysensors docs]: /integrations/device_tracker.mysensors/
[device_tracker.ping docs]: /integrations/ping
[hassio docs]: /integrations/hassio/
[input_slider docs]: /integrations/input_number
[light.flux_led docs]: /integrations/flux_led
[light.lifx docs]: /integrations/lifx
[light.lutron_caseta docs]: /integrations/lutron_caseta/
[light.mystrom docs]: /integrations/mystrom#light
[light.services.yaml docs]: /integrations/light.services.yaml/
[light.tradfri docs]: /integrations/tradfri
[light.wemo docs]: /integrations/wemo
[light.yeelight docs]: /integrations/yeelight
[lutron docs]: /integrations/lutron/
[lutron_caseta docs]: /integrations/lutron_caseta/
[media_player docs]: /integrations/media_player/
[media_player.apple_tv docs]: /integrations/apple_tv
[media_player.braviatv docs]: /integrations/braviatv
[media_player.gstreamer docs]: /integrations/gstreamer
[media_player.kodi docs]: /integrations/kodi
[media_player.spotify docs]: /integrations/spotify
[media_player.webostv docs]: /integrations/webostv#media-player
[modbus docs]: /integrations/modbus/
[mqtt docs]: /integrations/mqtt/
[mysensors docs]: /integrations/mysensors/
[neato docs]: /integrations/neato/
[notify.kodi docs]: /integrations/kodi
[notify.sendgrid docs]: /integrations/sendgrid
[notify.webostv docs]: /integrations/webostv
[scene.lifx_cloud docs]: /integrations/lifx_cloud
[sensor.cpuspeed docs]: /integrations/cpuspeed
[sensor.crimereports docs]: /integrations/crimereports
[sensor.fido docs]: /integrations/fido
[sensor.modbus docs]: /integrations/sensor.modbus/
[sensor.mvglive docs]: /integrations/mvglive
[sensor.neato docs]: /integrations/neato/
[sensor.opensky docs]: /integrations/opensky
[sensor.qnap docs]: /integrations/qnap
[sensor.speedtest docs]: /integrations/speedtestdotnet
[sensor.systemmonitor docs]: /integrations/systemmonitor
[sensor.vera docs]: /integrations/vera#sensor
[sun docs]: /integrations/sun/
[switch.tplink docs]: /integrations/tplink
[switch.wake_on_lan docs]: /integrations/wake_on_lan#switch
[switch.wemo docs]: /integrations/wemo
[telegram_bot docs]: /integrations/telegram_bot/
[telegram_bot.polling docs]: /integrations/telegram_polling
[telegram_bot.webhooks docs]: /integrations/telegram_webhooks
[tts.google docs]: /integrations/google_translate
[tts.marytts docs]: /integrations/marytts
[vera docs]: /integrations/vera/
[wemo docs]: /integrations/wemo/
[zwave docs]: /integrations/zwave/
[zwave.node_entity docs]: /integrations/zwave.node_entity/
[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[#7204]: https://github.com/home-assistant/home-assistant/pull/7204
[#7214]: https://github.com/home-assistant/home-assistant/pull/7214
[#7236]: https://github.com/home-assistant/home-assistant/pull/7236
[#7245]: https://github.com/home-assistant/home-assistant/pull/7245
[#7267]: https://github.com/home-assistant/home-assistant/pull/7267
[#7287]: https://github.com/home-assistant/home-assistant/pull/7287
[@KlaasH]: https://github.com/KlaasH
[cover.zwave docs]: /integrations/zwave#cover
[recorder docs]: /integrations/recorder/
[switch.wemo docs]: /integrations/wemo
[telegram_bot docs]: /integrations/telegram_bot/
[telegram_bot.webhooks docs]: /integrations/telegram_webhooks
[wemo docs]: /integrations/wemo/
[#7271]: https://github.com/home-assistant/home-assistant/pull/7271
[#7282]: https://github.com/home-assistant/home-assistant/pull/7282
[#7290]: https://github.com/home-assistant/home-assistant/pull/7290
[#7300]: https://github.com/home-assistant/home-assistant/pull/7300
[#7310]: https://github.com/home-assistant/home-assistant/pull/7310
[#7311]: https://github.com/home-assistant/home-assistant/pull/7311
[#7323]: https://github.com/home-assistant/home-assistant/pull/7323
[#7324]: https://github.com/home-assistant/home-assistant/pull/7324
[#7329]: https://github.com/home-assistant/home-assistant/pull/7329
[#7337]: https://github.com/home-assistant/home-assistant/pull/7337
[hassio docs]: /integrations/hassio/
[notify.html5 docs]: /integrations/html5
[notify.telegram docs]: /integrations/telegram
[telegram_bot.polling docs]: /integrations/telegram_polling
[discord]: https://discord.gg/home-assistant
