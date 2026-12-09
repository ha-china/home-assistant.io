---
title: "Home Assistant 0.44：Zigbee、OpenCV 和 DLib"
description: "以原生方式与 Zigbee 网络通信，使用 OpenCV 检测人脸：0.44 来了。"
date: 2017-05-06 01:04:05 +0000
date_formatted: "May 6, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-05-0.44/components.png
---

<a href='/home-assistant/integrations/#version/0.44'><img src='/home-assistant/images/blog/2017-05-0.44/components.png' style='border: 0;box-shadow: none;'></a>

本次发布带来了一些非常棒的新集成。其中最重要的是由 [Russell Cloran][@rcloran] 开发的 [原生 Zigbee 集成][zha docs]。这将使 Home Assistant 能够以原生方式控制 Philips Hue 灯光，而无需集线器！（IKEA Tradfri 灯光由于使用了不同的配置文件，暂不支持）

另一个很棒的新增功能是由 [Teagan Glenn][@teagan42] 带来的 [OpenCV][opencv docs]。现在你可以在 Home Assistant 中直接使用 OpenCV 的所有酷炫功能了。如果 OpenCV 不合你的口味，你还可以试试本次发布中由 [Pascal Vizeli][@pvizeli] 添加的全新 [DLib 集成][image_processing.dlib_face_identify docs]。

本次发布还包含一个 [新组件][rss_feed_template docs]，可以基于模板动态生成 RSS 订阅源。这意味着你手机、平板或电脑上的任何 RSS 小部件现在都可以用来显示 Home Assistant 的数据！

最后，对于在 UI 中使用配置面板的用户，我们修复了分组编辑器的问题。

祝使用愉快！

## 如果你需要帮助...
...请随时使用我们非常活跃的[论坛][forum]，或加入我们的[聊天][discord]。发布说明已启用评论功能，但更建议你使用上述沟通渠道。谢谢。

## 报告问题
遇到了本次发布引入的问题？请在我们的 [issue 跟踪器][issue] 中报告。请务必填写 issue 模板中的所有字段。

## 新集成

- Pushbullet 通知传感器（[@jotunacorn] - [#7182]）（[sensor.pushbullet docs]）
- 添加 https 证书过期传感器（[@fabfurnari] - [#7272]）（[sensor.cert_expiry docs]）
- RSS 订阅源模板（[@micw] - [#7032]）（[rss_feed_template docs]）
- 添加对 Zigbee Home Automation 的支持（[@rcloran] - [#6263]）（[zha docs]）（[binary_sensor.zha docs]）（[light.zha docs]）（[sensor.zha docs]）（[switch.zha docs]）
- 支持 Raspberry Pi 上的 Blinkt! 灯光（[@imrehg] - [#7377]）（[light.blinkt docs]）
- 植物自动化（[@ChristianKuehnel] - [#7131]）（[plant docs]）
- 添加 Eight sleep 组件（[@mezz64] - [#7275]）（[eight_sleep docs]）（[binary_sensor.eight_sleep docs]）（[sensor.eight_sleep docs]）
- OpenGarage 支持（[@swbradshaw] - [#7338]）（[cover.opengarage docs]）
- 添加 Sensibo 空调平台（[@andrey-git] - [#7379]）（[climate docs]）
- Pilight 二进制传感器组件（[@zeltom] - [#6774]）（[binary_sensor.pilight docs]）
- Opencv（[@Teagan42] - [#7261]）（[opencv docs]）（[image_processing.opencv docs]）
- Enviro pHAT（[@imrehg] - [#7427]）（[sensor.envirophat docs]）
- 添加基于 dlib 的人脸识别支持（[@pvizeli] - [#7421]）（[image_processing.dlib_face_detect docs]）（[image_processing.dlib_face_identify docs]）

## 0.44.2 版本 - 5 月 8 日

- 修复在 Hass.io 商店中打开未安装的附加组件（add-on）的问题（[@balloob]）

## 0.44.1 版本 - 5 月 7 日

- 修复在 Hass.io 商店中打开未安装的附加组件（add-on）的问题（[@balloob]）
- sensor.envirophat：添加缺失的依赖（[@imrehg] - [#7451]）（[sensor.envirophat docs]）
- Weather Underground 的天气预报（[@pezinek] - [#7062]）（[sensor.wunderground docs]）
- 将 pymysensors 升级到 0.10.0（[@MartinHjelmare] - [#7469]）
- 修复 plant 的 MIN_TEMPERATURE、MAX_TEMPERATURE 校验（[@frog32] - [#7476]）（[plant docs]）
- 更新到 pyunifi 2.12（[@finish06] - [#7468]）（[device_tracker.unifi docs]）
- MQTT 窗帘：修复非零基准范围的状态报告（[@cribbstechnologies]）

<!--more-->
## 向后不兼容的更改

- Python Open Z-Wave 发布了一个修复字符串处理的版本。这是一个向后不兼容的更改。我们已经更新了代码，因此你必须在本次发布中更新到最新版的 Python Open Z-Wave。你也可以再等一个版本，因为下个版本我们将引入 Python Open Z-Wave 的自动安装。（[@keatontaylor] - [#7266]）（[climate.zwave docs]）（破坏性更改）
- InfluxDB 用于将域名加入黑名单的配置已更新，以支持更多功能。（[@janLo] - [#7264]）（破坏性更改）

```yaml
# New format
influxdb:
  exclude:
    entities:
       - entity.id1
       - entity.id2
    domains:
       - automation
  include:
    entities:
       - entity.id3
       - entity.id4
```

- Automatic 设备追踪器已从轮询转换为 websocket 推送。这需要你在 Automatic 账户中进行更改，具体操作请参阅我们的文档。（[@armills] - [#7404]）（破坏性更改）
- LimitlessLED 的色温已被反转，以与其他灯光的工作方式保持一致。要保持之前的颜色，你必须将 light.turn_on 调用中的 color_temp 值调整为 654 减去你的旧值（例如，280 变为 374）。（[@amelchio] - [#7359]）（破坏性更改）
- Joao 应用现在要求为所有命令设置 API 密钥。（[@nkgilley] - [#7443]）（[joaoapps_join docs]）（[notify.joaoapps_join docs]）（破坏性更改）

## 全部更改

- LIFX 灯光效果（[@amelchio] - [#7145]）（[light.lifx docs]）
- HassIO API v2（[@pvizeli] - [#7201]）
- 捕获并记录 pip install 的错误输出（[@postlund] - [#7200]）
- LIFX 灯光支持 xy_color（[@amelchio] - [#7208]）（[light.lifx docs]）
- 更新 ios.py（[@biacz] - [#7160]）
- 修复 arwn 平台在接收到事件时更新 hass 状态（[@sdague] - [#7202]）
- Issue 6749 将 pylgtv 更新到 0.1.6 以修复 asyncio 循环中的线程泄漏（[@hmn] - [#7199]）（[media_player.webostv docs]）（[notify.webostv docs]）
- tradfri：改进色温支持检测（[@balloob] - [#7211]）
- 修复 tradfri 灯光（[@MartinHjelmare] - [#7212]）
- 版本号提升到 0.44.0.dev0（[@fabaff] - [#7217]）
- Pushbullet 通知传感器（[@jotunacorn] - [#7182]）（[sensor.pushbullet docs]）（新平台）
- Zwave 窗帘针对 graber 窗帘的变通方案。（[@turbokongen] - [#7204]）（[cover.zwave docs]）
- 修复拼写错误并澄清 Lifx 效果的细节（[@arsaboo] - [#7226]）
- 移除多余的注释并更新排序（[@fabaff] - [#7227]）（[maxcube docs]）（[binary_sensor.maxcube docs]）（[climate.maxcube docs]）
- lyft 传感器：重新启用 Prime Time 费率属性（[@drkp] - [#6982]）（[sensor.lyft docs]）
- 升级几个依赖（[@mjg59] - [#7231]）（[light.avion docs]）（[light.decora docs]）
- 重构 lyft 传感器更新（[@armills] - [#7233]）（[sensor.lyft docs]）
- LIFX：避免"无法移除未知监听器"警告（[@amelchio] - [#7235]）（[light.lifx docs]）
- 将 pygatt 升级到 3.1.1（[@fabaff] - [#7220]）
- 将 mutagen 升级到 1.37.0（[@fabaff] - [#7216]）
- 将 speedtest-cli 升级到 1.0.5（[@fabaff] - [#7215]）
- 将 paho-mqtt 升级到 1.2.3（[@fabaff] - [#7214]）
- 将 aiohttp_cors 升级到 0.5.3（[@fabaff] - [#7213]）
- 使用常量和字符串格式化（[@fabaff] - [#7243]）（notify.instapaper docs）
- 推送到 denonavr 0.4.0 版本，其中还包含对 Marantz 接收器的实验性支持（[@scarface-4711] - [#7250]）
- 添加关于提交分析数据的说明（[@craftyguy] - [#7263]）
- 直接迭代字典（[@fabaff] - [#7251]）
- 不使用 len(SEQUENCE) 作为条件值（[@fabaff] - [#7249]）
- 针对 wemo 订阅 bug 的变通方案。（[@pavoni] - [#7245]）（[wemo docs]）（[switch.wemo docs]）
- 修复 telegram webhooks（[@MartinHjelmare] - [#7236]）（[telegram_bot docs]）（[telegram_bot.webhooks docs]）
- 变通处理 Hook api 响应中错误的 content-type（[@KlaasH] - [#7267]）
- Rfxtrx 升级库到 0.18（[@danielhiversen] - [#7273]）（[rfxtrx docs]）
- WIP：HassIO 允许访问容器日志。（[@pvizeli] - [#7271]）
- 更新 aiolifx（[@amelchio] - [#7279]）（[light.lifx docs]）
- 重构 matrix 通知服务（[@Cadair] - [#7122]）（[notify.matrix docs]）
- 在 Google TTS 中添加对乌克兰语的支持（[@LvivEchoes] - [#7278]）
- 添加 https 证书过期传感器（[@fabfurnari] - [#7272]）（[sensor.cert_expiry docs]）（新平台）
- 修复 telegram_polling 没有 first_name 或 last_name 的问题（[@darookee] - [#7281]）（[telegram_bot docs]）
- 添加将状态事件导入 InfluxDB 的脚本（[@janLo] - [#7254]）
- 修复 HassIO 中 supervisor 更新与日志的 bug（[@pvizeli] - [#7282]）
- 为 ping 二进制传感器添加 Windows 支持（[@patrickeasters] - [#7253]）（[binary_sensor.ping docs]）
- 修复 python-openzwave 0.3.3 不再需要 utf-8 编码的问题（[@keatontaylor] - [#7266]）（[climate.zwave docs]）（破坏性更改）
- Recorder：检查包含 None 值的 ENTITY_ID 键（[@balloob] - [#7287]）（[recorder docs]）
- 将 pytradfri 升级到 1.1（[@balloob] - [#7290]）
- 为 tradfri 灯光组件添加分组控制（[@cyberjunky] - [#7248]）（[light.tradfri docs]）
- 功能/RSS 订阅源模板（[@micw] - [#7032]）（[rss_feed_template docs]）（新平台）
- 添加对 Zigbee Home Automation 的支持（[@rcloran] - [#6263]）（[zha docs]）（[binary_sensor.zha docs]）（[light.zha docs]）（[sensor.zha docs]）（[switch.zha docs]）（新平台）
- 为 vera 组件添加场景控制器支持，并在 vera 设备需要时进行适当的轮询（[@alanfischer] - [#7234]）（[vera docs]）（[sensor.vera docs]）
- 不堆叠错误消息，修复链接和排序（[@fabaff] - [#7291]）（[sensor.cert_expiry docs]）
- 修复测试 HTML5 时破坏 SSL 的问题（[@balloob] - [#7310]）（[notify.html5 docs]）
- 升级 pyhomematic，扩展设备支持（[@danielperna84] - [#7303]）
- Issue 7218 将 pylgtv 更新到 0.1.7（[@hmn] - [#7302]）（[media_player.webostv docs]）（[notify.webostv docs]）
- aioautomatic 版本提升（[@armills] - [#7300]）
- 将 python-telegram-bot 升级到 5.3.1（[@fabaff] - [#7311]）（[notify.telegram docs]）（[telegram_bot.polling docs]）（[telegram_bot.webhooks docs]）
- 在 Docker 中禁用 Open Z-Wave（[@balloob] - [#7315]）
- LIFX：设置特定温度时使用白光（[@amelchio] - [#7256]）（[light.lifx docs]）
- 允许 InfluxDB 将域名加入黑名单（[@janLo] - [#7264]）（破坏性更改）
- Hassio api v3（[@balloob] - [#7323]）
- 更新前端（[@balloob] - [#7324]）
- 将 color_xy_brightness_to_hsv 简化为 color_xy_to_hs（[@amelchio] - [#7320]）（[light.hue docs]）（[light.lifx docs]）
- 修复损坏的 docker 构建（[@turbokongen] - [#7316]）
- 在 Dockerfile 中重新启用 Open Z-Wave（[@balloob] - [#7325]）
- automatic 的版本提升（[@armills] - [#7329]）
- Docker 中 Python Open Z-Wave 的正确修复（[@balloob] - [#7337]）
- 使用四位数字年份（[@fabaff] - [#7336]）
- 允许 SMTP 通知有多个收件人（[@amelchio] - [#7319]）（[notify.smtp docs]）
- 为 ecobee 空调添加 auxheat（[@titilambert] - [#6562]）（[climate.ecobee docs]）
- 在 unit_of_measurement 函数中正确返回 self._unit_of_measurement（[@robbiet480] - [#7341]）（[sensor.ios docs]）
- 多项更改（拼写错误、排序、docstring、超时）（[@fabaff] - [#7343]）（[cover.garadget docs]）
- 将 Flux led lb 升级到 0.19（[@danielhiversen] - [#7352]）（[light.flux_led docs]）
- 为 pyvera 事件添加调试日志。（[@pavoni] - [#7364]）（[vera docs]）
- 将 xmltodict 升级到 0.11.0（[@fabaff] - [#7355]）
- 将 speedtest-cli 升级到 1.0.6（[@fabaff] - [#7354]）（[sensor.speedtest docs]）
- 移除白光温度的全局限制（[@amelchio] - [#7206]）（[light docs]）（[light.hue docs]）（[light.zwave docs]）（[switch.flux docs]）
- 从 alarmdecoder 二进制传感器中移除 state 属性（[@balloob] - [#7370]）（[binary_sensor.alarmdecoder docs]）
- 移除实现了 state 属性的二进制传感器平台（[@balloob] - [#7371]）（[binary_sensor.octoprint docs]）（[binary_sensor.workday docs]）
- 功能/添加 mikrotik 设备追踪器（[@LvivEchoes] - [#7366]）
- Netdisco 现在返回字典而不是以前的元组，已修复（[@JasonCarter80] - [#7350]）
- 创建 knx.py（[@onsmam] - [#7356]）
- light.sensehat：控制 Sense hat 上 8x8 LED 矩阵的插件（[@imrehg] - [#7365]）
- 更新 docstring（[@fabaff] - [#7361]）（[ecobee docs]）（[enocean docs]）（[zha docs]）
- Flux 开关：关闭时避免更新（[@amelchio] - [#7363]）（[switch.flux docs]）
- Zoneminder：修复未定义索引错误（[@bah2830] - [#7340]）
- 优化 webostv 媒体播放器的远程调用和应用（[@hmn] - [#7191]）（[media_player.webostv docs]）
- binary_sensor.workday：修复州与省的处理（[@drkp] - [#7162]）（[binary_sensor.workday docs]）
- 将 voluptuous 升级到 0.10.5（[@fabaff] - [#7107]）
- 移除 ordered_dict 校验器（[@balloob] - [#7375]）
- light.blinkt：添加对 Raspberry Pi 上 Blinkt! 灯光的支持（[@imrehg] - [#7377]）（[light.blinkt docs]）（新平台）
- 改进 RGBW 模式下 flux_led 灯光的处理（[@wuub] - [#7221]）
- 植物（MiGardener 的替代品）（[@ChristianKuehnel] - [#7131]）（[plant docs]）（新平台）
- 为 Spotify 组件添加随机播放切换支持。（[@abmantis] - [#7339]）（[media_player docs]）（[media_player.spotify docs]）
- 将 Ring 升级到 0.1.4（[@tchellomello] - [#7386]）
- 更新 docstring（[@arsaboo] - [#7383]）（[camera.netatmo docs]）
- 修复脉冲事件，为 Homegear 添加错误事件（[@danielperna84] - [#7349]）（[homematic docs]）
- 修复 YAML 转储（[@balloob] - [#7388]）
- 将更新器迁移到 aiohttp（[@balloob] - [#7387]）（[updater docs]）
- 移除 hassio 的路径白名单（[@balloob] - [#7399]）
- 添加 Eight sleep 组件（[@mezz64] - [#7275]）（[eight_sleep docs]）（[binary_sensor.eight_sleep docs]）（[sensor.eight_sleep docs]）（新平台）
- OpenGarage 支持（[@swbradshaw] - [#7338]）（[cover.opengarage docs]）（新平台）
- 清理依赖要求（[@andrey-git] - [#7391]）（[sensor.dht docs]）（[sensor.thinkingcleaner docs]）（[switch.thinkingcleaner docs]）
- 修正 MQTT 订阅过滤器（[@amigian74] - [#7269]）（[mqtt docs]）
- 更新 docstring（[@fabaff] - [#7374]）
- light.blinkt：更新亮度控制逻辑（[@imrehg] - [#7389]）
- 更新 docstring（[@fabaff] - [#7405]）
- 更新 LIFX 呼吸/脉冲效果的默认颜色（[@amelchio] - [#7407]）
- LIFX：为 colorloop 效果添加过渡选项（[@amelchio] - [#7410]）
- light.sensehat：亮度控制逻辑更新（[@imrehg] - [#7409]）（[light.sensehat docs]）
- 添加 Sensibo 空调平台（[@andrey-git] - [#7379]）（[climate docs]）（新平台）
- Pilight 二进制传感器组件（[@zeltom] - [#6774]）（[binary_sensor.pilight docs]）（新平台）
- applx 针对 issue #6573 的建议修复（[@wokar] - [#7390]）（[sensor.zamg docs]）
- 如果在 content type 头中设置了 charset 则移除（[@hmn] - [#7411]）（[media_player docs]）
- 将 automatic 设备追踪器转换为推送更新（[@armills] - [#7404]）（破坏性更改）
- light.piglow 更新（[@imrehg] - [#7408]）（[light.piglow docs]）
- Opencv（[@Teagan42] - [#7261]）（[opencv docs]）（[image_processing.opencv docs]）（新平台）
- 修复变量名中多余的 R。（[@cyberplant] - [#7418]）
- 更新 docstring（[@fabaff] - [#7420]）
- ps - 修复 opencv（[@balloob] - [#7419]）
- 注释掉无法在 arm 上安装的 opencv-python（[@andrey-git] - [#7426]）
- 反转 limitlessled 的 color_temp 范围（[@amelchio] - [#7359]）（破坏性更改）
- 防范没有 content type 的情况（[@balloob] - [#7432]）（[media_player docs]）
- wsock.send_json 是一个协程（[@balloob] - [#7433]）
- ps - 修复 websocket 生成第 2 部分（[@balloob] - [#7434]）
- 将 temperusb 升级到 1.5.3（[@fabaff] - [#7428]）
- 针对 pypi 的更新（[@nkgilley] - [#7430]）
- 添加新传感器：Enviro pHAT（[@imrehg] - [#7427]）（[sensor.envirophat docs]）（新平台）
- 添加 osramlightify 分组。（[@deisi] - [#7376]）（[light.osramlightify docs]）
- 添加基于 dlib 的人脸识别支持（[@pvizeli] - [#7421]）（[image_processing.dlib_face_detect docs]）（[image_processing.dlib_face_identify docs]）（[image_processing.microsoft_face_detect docs]）（新平台）
- 用 pymailgunner 替换 pymailgun（[@pschmitt] - [#7436]）（[notify.mailgun docs]）
- 在 octoprint 离线时抑制日志（[@w1ll1am23] - [#7441]）（[octoprint docs]）
- 更新 join（[@nkgilley] - [#7443]）（[joaoapps_join docs]）（[notify.joaoapps_join docs]）（破坏性更改）
- 提升 pyvera 版本 - 在轮询线程中处理格式错误的 json 回复。（[@pavoni] - [#7440]）（[vera docs]）
- 修复损坏的虚拟按键（[@danielperna84] - [#7439]）（[homematic docs]）
- 获取新 token 以保持 pubnub 更新正常工作（[@w1ll1am23] - [#7437]）（[wink docs]）
- 将 hass 添加到 rfxtrx 对象（[@danielhiversen] - [#6844]）
- sensor.envirophat：添加缺失的依赖（[@imrehg] - [#7451]）（[sensor.envirophat docs]）

[#6263]: https://github.com/home-assistant/home-assistant/pull/6263
[#6562]: https://github.com/home-assistant/home-assistant/pull/6562
[#6774]: https://github.com/home-assistant/home-assistant/pull/6774
[#6844]: https://github.com/home-assistant/home-assistant/pull/6844
[#6982]: https://github.com/home-assistant/home-assistant/pull/6982
[#7032]: https://github.com/home-assistant/home-assistant/pull/7032
[#7107]: https://github.com/home-assistant/home-assistant/pull/7107
[#7122]: https://github.com/home-assistant/home-assistant/pull/7122
[#7131]: https://github.com/home-assistant/home-assistant/pull/7131
[#7145]: https://github.com/home-assistant/home-assistant/pull/7145
[#7160]: https://github.com/home-assistant/home-assistant/pull/7160
[#7162]: https://github.com/home-assistant/home-assistant/pull/7162
[#7182]: https://github.com/home-assistant/home-assistant/pull/7182
[#7191]: https://github.com/home-assistant/home-assistant/pull/7191
[#7199]: https://github.com/home-assistant/home-assistant/pull/7199
[#7200]: https://github.com/home-assistant/home-assistant/pull/7200
[#7201]: https://github.com/home-assistant/home-assistant/pull/7201
[#7202]: https://github.com/home-assistant/home-assistant/pull/7202
[#7204]: https://github.com/home-assistant/home-assistant/pull/7204
[#7206]: https://github.com/home-assistant/home-assistant/pull/7206
[#7208]: https://github.com/home-assistant/home-assistant/pull/7208
[#7211]: https://github.com/home-assistant/home-assistant/pull/7211
[#7212]: https://github.com/home-assistant/home-assistant/pull/7212
[#7213]: https://github.com/home-assistant/home-assistant/pull/7213
[#7214]: https://github.com/home-assistant/home-assistant/pull/7214
[#7215]: https://github.com/home-assistant/home-assistant/pull/7215
[#7216]: https://github.com/home-assistant/home-assistant/pull/7216
[#7217]: https://github.com/home-assistant/home-assistant/pull/7217
[#7220]: https://github.com/home-assistant/home-assistant/pull/7220
[#7221]: https://github.com/home-assistant/home-assistant/pull/7221
[#7226]: https://github.com/home-assistant/home-assistant/pull/7226
[#7227]: https://github.com/home-assistant/home-assistant/pull/7227
[#7231]: https://github.com/home-assistant/home-assistant/pull/7231
[#7233]: https://github.com/home-assistant/home-assistant/pull/7233
[#7234]: https://github.com/home-assistant/home-assistant/pull/7234
[#7235]: https://github.com/home-assistant/home-assistant/pull/7235
[#7236]: https://github.com/home-assistant/home-assistant/pull/7236
[#7243]: https://github.com/home-assistant/home-assistant/pull/7243
[#7245]: https://github.com/home-assistant/home-assistant/pull/7245
[#7248]: https://github.com/home-assistant/home-assistant/pull/7248
[#7249]: https://github.com/home-assistant/home-assistant/pull/7249
[#7250]: https://github.com/home-assistant/home-assistant/pull/7250
[#7251]: https://github.com/home-assistant/home-assistant/pull/7251
[#7253]: https://github.com/home-assistant/home-assistant/pull/7253
[#7254]: https://github.com/home-assistant/home-assistant/pull/7254
[#7256]: https://github.com/home-assistant/home-assistant/pull/7256
[#7261]: https://github.com/home-assistant/home-assistant/pull/7261
[#7263]: https://github.com/home-assistant/home-assistant/pull/7263
[#7264]: https://github.com/home-assistant/home-assistant/pull/7264
[#7266]: https://github.com/home-assistant/home-assistant/pull/7266
[#7267]: https://github.com/home-assistant/home-assistant/pull/7267
[#7269]: https://github.com/home-assistant/home-assistant/pull/7269
[#7271]: https://github.com/home-assistant/home-assistant/pull/7271
[#7272]: https://github.com/home-assistant/home-assistant/pull/7272
[#7273]: https://github.com/home-assistant/home-assistant/pull/7273
[#7275]: https://github.com/home-assistant/home-assistant/pull/7275
[#7278]: https://github.com/home-assistant/home-assistant/pull/7278
[#7279]: https://github.com/home-assistant/home-assistant/pull/7279
[#7281]: https://github.com/home-assistant/home-assistant/pull/7281
[#7282]: https://github.com/home-assistant/home-assistant/pull/7282
[#7287]: https://github.com/home-assistant/home-assistant/pull/7287
[#7290]: https://github.com/home-assistant/home-assistant/pull/7290
[#7291]: https://github.com/home-assistant/home-assistant/pull/7291
[#7300]: https://github.com/home-assistant/home-assistant/pull/7300
[#7302]: https://github.com/home-assistant/home-assistant/pull/7302
[#7303]: https://github.com/home-assistant/home-assistant/pull/7303
[#7310]: https://github.com/home-assistant/home-assistant/pull/7310
[#7311]: https://github.com/home-assistant/home-assistant/pull/7311
[#7315]: https://github.com/home-assistant/home-assistant/pull/7315
[#7316]: https://github.com/home-assistant/home-assistant/pull/7316
[#7319]: https://github.com/home-assistant/home-assistant/pull/7319
[#7320]: https://github.com/home-assistant/home-assistant/pull/7320
[#7323]: https://github.com/home-assistant/home-assistant/pull/7323
[#7324]: https://github.com/home-assistant/home-assistant/pull/7324
[#7325]: https://github.com/home-assistant/home-assistant/pull/7325
[#7329]: https://github.com/home-assistant/home-assistant/pull/7329
[#7336]: https://github.com/home-assistant/home-assistant/pull/7336
[#7337]: https://github.com/home-assistant/home-assistant/pull/7337
[#7338]: https://github.com/home-assistant/home-assistant/pull/7338
[#7339]: https://github.com/home-assistant/home-assistant/pull/7339
[#7340]: https://github.com/home-assistant/home-assistant/pull/7340
[#7341]: https://github.com/home-assistant/home-assistant/pull/7341
[#7343]: https://github.com/home-assistant/home-assistant/pull/7343
[#7349]: https://github.com/home-assistant/home-assistant/pull/7349
[#7350]: https://github.com/home-assistant/home-assistant/pull/7350
[#7352]: https://github.com/home-assistant/home-assistant/pull/7352
[#7354]: https://github.com/home-assistant/home-assistant/pull/7354
[#7355]: https://github.com/home-assistant/home-assistant/pull/7355
[#7356]: https://github.com/home-assistant/home-assistant/pull/7356
[#7359]: https://github.com/home-assistant/home-assistant/pull/7359
[#7361]: https://github.com/home-assistant/home-assistant/pull/7361
[#7363]: https://github.com/home-assistant/home-assistant/pull/7363
[#7364]: https://github.com/home-assistant/home-assistant/pull/7364
[#7365]: https://github.com/home-assistant/home-assistant/pull/7365
[#7366]: https://github.com/home-assistant/home-assistant/pull/7366
[#7370]: https://github.com/home-assistant/home-assistant/pull/7370
[#7371]: https://github.com/home-assistant/home-assistant/pull/7371
[#7374]: https://github.com/home-assistant/home-assistant/pull/7374
[#7375]: https://github.com/home-assistant/home-assistant/pull/7375
[#7376]: https://github.com/home-assistant/home-assistant/pull/7376
[#7377]: https://github.com/home-assistant/home-assistant/pull/7377
[#7379]: https://github.com/home-assistant/home-assistant/pull/7379
[#7383]: https://github.com/home-assistant/home-assistant/pull/7383
[#7386]: https://github.com/home-assistant/home-assistant/pull/7386
[#7387]: https://github.com/home-assistant/home-assistant/pull/7387
[#7388]: https://github.com/home-assistant/home-assistant/pull/7388
[#7389]: https://github.com/home-assistant/home-assistant/pull/7389
[#7390]: https://github.com/home-assistant/home-assistant/pull/7390
[#7391]: https://github.com/home-assistant/home-assistant/pull/7391
[#7399]: https://github.com/home-assistant/home-assistant/pull/7399
[#7404]: https://github.com/home-assistant/home-assistant/pull/7404
[#7405]: https://github.com/home-assistant/home-assistant/pull/7405
[#7407]: https://github.com/home-assistant/home-assistant/pull/7407
[#7408]: https://github.com/home-assistant/home-assistant/pull/7408
[#7409]: https://github.com/home-assistant/home-assistant/pull/7409
[#7410]: https://github.com/home-assistant/home-assistant/pull/7410
[#7411]: https://github.com/home-assistant/home-assistant/pull/7411
[#7418]: https://github.com/home-assistant/home-assistant/pull/7418
[#7419]: https://github.com/home-assistant/home-assistant/pull/7419
[#7420]: https://github.com/home-assistant/home-assistant/pull/7420
[#7421]: https://github.com/home-assistant/home-assistant/pull/7421
[#7426]: https://github.com/home-assistant/home-assistant/pull/7426
[#7427]: https://github.com/home-assistant/home-assistant/pull/7427
[#7428]: https://github.com/home-assistant/home-assistant/pull/7428
[#7430]: https://github.com/home-assistant/home-assistant/pull/7430
[#7432]: https://github.com/home-assistant/home-assistant/pull/7432
[#7433]: https://github.com/home-assistant/home-assistant/pull/7433
[#7434]: https://github.com/home-assistant/home-assistant/pull/7434
[#7436]: https://github.com/home-assistant/home-assistant/pull/7436
[#7437]: https://github.com/home-assistant/home-assistant/pull/7437
[#7439]: https://github.com/home-assistant/home-assistant/pull/7439
[#7440]: https://github.com/home-assistant/home-assistant/pull/7440
[#7441]: https://github.com/home-assistant/home-assistant/pull/7441
[#7443]: https://github.com/home-assistant/home-assistant/pull/7443
[#7451]: https://github.com/home-assistant/home-assistant/pull/7451
[@Cadair]: https://github.com/Cadair
[@ChristianKuehnel]: https://github.com/ChristianKuehnel
[@JasonCarter80]: https://github.com/JasonCarter80
[@JshWright]: https://github.com/JshWright
[@KlaasH]: https://github.com/KlaasH
[@LvivEchoes]: https://github.com/LvivEchoes
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@Teagan42]: https://github.com/Teagan42
[@abmantis]: https://github.com/abmantis
[@alanfischer]: https://github.com/alanfischer
[@amelchio]: https://github.com/amelchio
[@amigian74]: https://github.com/amigian74
[@andrey-git]: https://github.com/andrey-git
[@armills]: https://github.com/armills
[@arsaboo]: https://github.com/arsaboo
[@bah2830]: https://github.com/bah2830
[@balloob]: https://github.com/balloob
[@biacz]: https://github.com/biacz
[@craftyguy]: https://github.com/craftyguy
[@cribbstechnologies]: https://github.com/cribbstechnologies
[@cyberjunky]: https://github.com/cyberjunky
[@cyberplant]: https://github.com/cyberplant
[@danielhiversen]: https://github.com/danielhiversen
[@danielperna84]: https://github.com/danielperna84
[@darookee]: https://github.com/darookee
[@deisi]: https://github.com/deisi
[@drkp]: https://github.com/drkp
[@fabaff]: https://github.com/fabaff
[@fabfurnari]: https://github.com/fabfurnari
[@hmn]: https://github.com/hmn
[@imrehg]: https://github.com/imrehg
[@janLo]: https://github.com/janLo
[@jotunacorn]: https://github.com/jotunacorn
[@keatontaylor]: https://github.com/keatontaylor
[@mezz64]: https://github.com/mezz64
[@micw]: https://github.com/micw
[@mjg59]: https://github.com/mjg59
[@nkgilley]: https://github.com/nkgilley
[@onsmam]: https://github.com/onsmam
[@patrickeasters]: https://github.com/patrickeasters
[@pavoni]: https://github.com/pavoni
[@postlund]: https://github.com/postlund
[@pschmitt]: https://github.com/pschmitt
[@pvizeli]: https://github.com/pvizeli
[@rcloran]: https://github.com/rcloran
[@robbiet480]: https://github.com/robbiet480
[@scarface-4711]: https://github.com/scarface-4711
[@sdague]: https://github.com/sdague
[@swbradshaw]: https://github.com/swbradshaw
[@tchellomello]: https://github.com/tchellomello
[@titilambert]: https://github.com/titilambert
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@wokar]: https://github.com/wokar
[@wuub]: https://github.com/wuub
[@zeltom]: https://github.com/zeltom
[binary_sensor.alarmdecoder docs]: /integrations/alarmdecoder
[binary_sensor.eight_sleep docs]: /integrations/eight_sleep
[binary_sensor.maxcube docs]: /integrations/maxcube
[binary_sensor.octoprint docs]: /integrations/octoprint#binary-sensor
[binary_sensor.pilight docs]: /integrations/pilight#binary-sensor
[binary_sensor.ping docs]: /integrations/ping#binary-sensor
[binary_sensor.workday docs]: /integrations/workday
[binary_sensor.zha docs]: /integrations/zha
[camera.netatmo docs]: /integrations/netatmo#camera
[climate docs]: /integrations/climate/
[climate.ecobee docs]: /integrations/ecobee
[climate.maxcube docs]: /integrations/maxcube
[climate.zwave docs]: /integrations/zwave#climate
[cover.garadget docs]: /integrations/garadget
[cover.opengarage docs]: /integrations/opengarage
[cover.zwave docs]: /integrations/zwave#cover
[device_tracker.zha docs]: /integrations/device_tracker.zha/
[ecobee docs]: /integrations/ecobee/
[eight_sleep docs]: /integrations/eight_sleep/
[enocean docs]: /integrations/enocean/
[homematic docs]: /integrations/homematic/
[image_processing.dlib_face_detect docs]: /integrations/dlib_face_detect
[image_processing.dlib_face_identify docs]: /integrations/dlib_face_identify
[image_processing.microsoft_face_detect docs]: /integrations/microsoft_face_detect
[image_processing.opencv docs]: /integrations/opencv
[joaoapps_join docs]: /integrations/joaoapps_join/
[light docs]: /integrations/light/
[light.avion docs]: /integrations/avion
[light.blinkt docs]: /integrations/blinkt
[light.decora docs]: /integrations/decora
[light.flux_led docs]: /integrations/flux_led
[light.hue docs]: /integrations/hue
[light.lifx docs]: /integrations/lifx
[light.osramlightify docs]: /integrations/osramlightify
[light.piglow docs]: /integrations/piglow
[light.sensehat docs]: /integrations/sensehat#light
[light.tradfri docs]: /integrations/tradfri
[light.zha docs]: /integrations/zha
[light.zwave docs]: /integrations/zwave
[maxcube docs]: /integrations/maxcube/
[media_player docs]: /integrations/media_player/
[media_player.spotify docs]: /integrations/spotify
[media_player.webostv docs]: /integrations/webostv#media-player
[mqtt docs]: /integrations/mqtt/
[notify.html5 docs]: /integrations/html5
[notify.joaoapps_join docs]: /integrations/joaoapps_join
[notify.mailgun docs]: /integrations/mailgun
[notify.matrix docs]: /integrations/matrix/#notifications
[notify.smtp docs]: /integrations/smtp
[notify.telegram docs]: /integrations/telegram
[notify.webostv docs]: /integrations/webostv
[octoprint docs]: /integrations/octoprint/
[opencv docs]: /integrations/opencv/
[plant docs]: /integrations/plant/
[recorder docs]: /integrations/recorder/
[rfxtrx docs]: /integrations/rfxtrx/
[rss_feed_template docs]: /integrations/rss_feed_template/
[sensor.cert_expiry docs]: /integrations/cert_expiry
[sensor.dht docs]: /integrations/dht
[sensor.eight_sleep docs]: /integrations/eight_sleep
[sensor.envirophat docs]: /integrations/envirophat
[sensor.ios docs]: /integrations/sensor.ios/
[sensor.lyft docs]: /integrations/lyft
[sensor.pushbullet docs]: /integrations/pushbullet#sensor
[sensor.speedtest docs]: /integrations/speedtestdotnet
[sensor.thinkingcleaner docs]: /integrations/thinkingcleaner#sensor
[sensor.vera docs]: /integrations/vera#sensor
[sensor.zamg docs]: /integrations/zamg#sensor
[sensor.zha docs]: /integrations/zha
[switch.flux docs]: /integrations/flux
[switch.thinkingcleaner docs]: /integrations/thinkingcleaner#switch
[switch.wemo docs]: /integrations/wemo
[switch.zha docs]: /integrations/zha
[telegram_bot docs]: /integrations/telegram_bot/
[telegram_bot.polling docs]: /integrations/telegram_polling
[telegram_bot.webhooks docs]: /integrations/telegram_webhooks
[updater docs]: /integrations/updater/
[vera docs]: /integrations/vera/
[wemo docs]: /integrations/wemo/
[wink docs]: /integrations/wink/
[zha docs]: /integrations/zha/
[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[#7062]: https://github.com/home-assistant/home-assistant/pull/7062
[#7468]: https://github.com/home-assistant/home-assistant/pull/7468
[#7469]: https://github.com/home-assistant/home-assistant/pull/7469
[#7476]: https://github.com/home-assistant/home-assistant/pull/7476
[@finish06]: https://github.com/finish06
[@frog32]: https://github.com/frog32
[@pezinek]: https://github.com/pezinek
[device_tracker.unifi docs]: /integrations/unifi
[sensor.wunderground docs]: /integrations/wunderground
[discord]: https://discord.gg/home-assistant
