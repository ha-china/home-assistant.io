---
title: "0.28：重载自动化与分组、API 文档、汽车追踪、Pi-Hole 统计"
description: "无需重启 Home Assistant 即可重载自动化和分组、Automatic 汽车追踪、Pi-Hole 和电池详情，以及针对 climate 和 cover 的错误修复"
date: 2016-09-10 08:00:00 +0200
date_formatted: "September 10, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
---

由于我们的发布周期非常短，0.28 已经到来了。现在，官方消息……我们在 Github 上达到了 4000 颗星。这太惊人了。抱歉，虽然不像 0.27 的所有内容那样令人惊叹，但仍然相当了不起。

### 重载自动化规则

本次发布为 [automation]（自动化）和 [group]（分组）的处理带来了巨大的改进。现在可以通过调用它们新的重载服务来重载这两者，而无需重启 Home Assistant。自动化可以直接从前端进行控制。

<p class='img'>
  <img src='/home-assistant/images/screenshots/automation-switches.png' />
</p>

### Raspberry Pi 安装指南
单板计算机是运行 Home Assistant 的热门选择。为了支持这一点，Raspberry Pi 设备的[安装文档][rpi]被重写，以便让用户尽快上手。[@Landrash] 在 [@kellerza] 和 [@MartinHjelmare] 的帮助下主导了这项任务。

### Climate 和 cover
本次发布包含无数的错误修复，将改善您使用 `climate` 和 `cover` 平台的体验。两周前，Home Assistant 历史上最大的一次实现合并发布了。感谢 [@turbokongen]、[@pvizeli]、[@djbanks]、[@danielperna84] 以及其他人，代码和前端方面的改进仍在继续……

### API 文档
[Home Assistant API 文档](https://dev-docs.home-assistant.io/en/dev/)是对现有用户文档的一个很好的补充。它的重点不是最终用户，而是那些想要了解代码细节而又无需实际浏览 Github 上代码的开发者。

### 配置验证
配置验证仍在进行中。大约完成了 80%。这意味着我们可能会在下一期的发布说明中再次讨论这个话题。为了统一组件和平台的配置，我们不得不破坏一些配置。请参阅"不向后兼容的更改"部分，检查您是否需要更新配置，或者简单地查看日志中的配置验证错误。感谢 [@kellerza]、[@fabaff]、[@Teagan42] 和 [@pvizeli] 的努力！

### 所有更改

<img src='/home-assistant/images/supported_brands/xbox-live.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='https://brands.home-assistant.io/automatic/icon.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/pi_hole.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- Light：为 Flux LED 添加了 bitfield，因为我们现在支持效果（[@tchellomello]）
- Device tracker：[Owntracks] 航点导入（[@pavoni]）
- Climate：大量错误修复（[@turbokongen]、[@pvizeli]、[@djbanks]）
- Notify：改进了标题处理（[@lwis]）
- RFXtrx：传感器清理（[@turbokongen]）
- Device tracker：修复 BLE 设备追踪器（[@open-homeautomation]）
- Device tracker：允许从 `known_devices` 文件加载 'None' MAC 地址（[@kellerza]）
- Cover：错误修复（[@turbokongen]、[@danielperna84]）
- Sensor：支持显示[加密货币][Coinmarketcap]的详细信息（[@fabaff]）
- Device tracker：支持使用 Automatic 追踪您的车辆（[@Teagan42]）
- Device tracker：为 [Nmap] 设备追踪器添加排除选项（[@danieljkemp]）
- Device tracker：改进了 Asus 设备追踪器的登录错误提示（[@kellerza]）
- Sensor：支持显示 [Xbox] Live 账户的状态（[@mKerix]）
- Notify：为发送 Slack 消息添加 `link_names`（[@salt-lick]）
- Binary sensor：添加占用传感器类（[@robbiet480]）
- Fan：添加对 [MQTT 风扇][mqtt-fan]的支持（[@robbiet480]）
- Docs：添加 Sphinx API 文档生成（[@bbangert]）
- Core：允许在不重启的情况下重载自动化（[@balloob]）
- Sensor：为 [Temper] 传感器添加了 scale 和 offset（[@mKerix]）
- Sensor：新增对 [Trend] 传感器的支持（[@pavoni]）
- Device tracker：持续寻找新的 BLE 设备（[@Bart274]）
- Switch：为 D-Link 开关添加了设备状态属性和对旧版固件的支持（[@LinuxChristian]）
- Sensor：改进 1-Wire 设备系列检测（[@Ardetus]）
- Modbus：更新为线程安全（[@persandstrom]）
- Camera：FFMpeg 现在能够获取图像（[@pvizeli]）
- Core：无需重启即可重载分组（[@balloob]）
- Core：修复移除监听器的问题（[@balloob]）
- Sensor：支持在 Linux 主机上监控您的[电池][battery]（[@fabaff]）
- Core：为 `data_template` 添加对复杂模板结构的支持（[@pvizeli]）
- `check_config`：提高 yaml 容错能力并处理边界情况（[@kellerza]）
- Core：为自定义日期格式添加额外的[模板][template]（[@lwis]）
- Sensor：支持从 Pi-Hole 系统获取统计信息（[@fabaff]）
- Modbus：新增 `write_registers` [Modbus] 服务（[@persandstrom]）
- Device tracker：修复 TP-Link Archer C7 长密码问题（[@snikch]）

### 热修复 0.28.1 - 9 月 12 日

- 修复：Simplisafe 报警控制面板接受任意字符串作为代码（[@tchellomello]）
- 修复：Z-Wave 有时无法检测到所有恒温器（[@turbokongen]）
- 修复：追踪 2 辆或更多汽车时的 Automatic 设备追踪器（[@teagan42]）
- 修复：分组排序现在再次基于配置（[@balloob]、[@kellerza]）

### 热修复 0.28.2 - 9 月 13 日

- Light - pilight：修复发送 RF 代码（[@DavidLP]）
- Recorder：修复指定 SQLite（[@pvizeli]）
- Wink：修复车库门检测（[@turbokongen]）
- Climate - Ecobee：修复高低温颠倒的问题（[@turbokongen]）
- 允许使用场景更改 cover（[@nvella]）
- Device tracker - Automatic：修复轮询（[@teagan42]）

### 不向后兼容的更改

- [OpenweatherMap] 的实体（entity） ID 现在类似于 `sensor.owm_temperature`。之前它们类似于 `sensor.weather_temperature`。对于此更改我们深表歉意，但现在我们有许多天气平台，需要让 OpenWeatherMap 更加通用。
- 由于配置检查或与其他平台保持一致，配置变量有所更新。请根据文档更新您的配置条目：
  - [OctoPrint] 组件
  - mFi 平台（[switch][mfi-switch] 和 [sensor][mfi-sensor]）
  - NX584 报警控制面板
  - Mediaplayer 平台 [FireTV]、[Kodi] 和 [MPD]
  - [switch][command-line-switch] 和 [cover][command-line-cover] 的 `command_line` 平台
- 扩展 `BaseNotificationService` 的自定义组件需要注意，如果未设置标题，`kwargs.get(ATTR_TITLE)` 现在将返回 `None`，如果它们始终需要标题，则需要指定 `kwargs.get(ATTR_TITLE, ATTR_TITLE_DEFAULT)`。

### 如果您需要帮助...
...请随时使用我们的[论坛](https://community.home-assistant.io/)或加入我们的[聊天](https://discord.gg/home-assistant)。


[@DavidLP]: https://github.com/DavidLP
[@nvella]: https://github.com/nvella
[@Ardetus]: https://github.com/Ardetus
[@arsaboo]: https://github.com/arsaboo
[@auchter]: https://github.com/auchter
[@balloob]: https://github.com/balloob
[@Bart274]: https://github.com/Bart274
[@bbangert]: https://github.com/bbangert
[@danieljkemp]: https://github.com/danieljkemp
[@danielperna84]: https://github.com/danielperna84
[@djbanks]: https://github.com/djbanks
[@fabaff]: https://github.com/fabaff
[@infamy]: https://github.com/infamy
[@jnewland]: https://github.com/jnewland
[@kellerza]: https://github.com/kellerza
[@Landrash]: https://github.com/Landrash
[@LinuxChristian]: https://github.com/LinuxChristian
[@lwis]: https://github.com/lwis
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@mKerix]: https://github.com/mKerix
[@nkgilley]: https://github.com/nkgilley
[@open-homeautomation]: https://github.com/open-homeautomation
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@salt-lick]: https://github.com/salt-lick
[@tchellomello]: https://github.com/tchellomello
[@Teagan42]: https://github.com/Teagan42
[@technicalpickles]: https://github.com/technicalpickles
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@snikch]: https://github.com/snikch

[modbus]: /integrations/modbus/
[rpi]: /getting-started/installation-raspberry-pi/
[MPD]: /integrations/mpd
[Coinmarketcap]: /integrations/coinmarketcap
[template]: /topics/templating/
[battery]: /integrations/linux_battery
[group]: /integrations/group/
[automation]: /integrations/automation/
[Temper]: /integrations/temper
[mqtt-fan]: /integrations/fan.mqtt/
[Xbox]: /integrations/xbox_live
[Nmap]: /integrations/nmap_tracker
[Owntracks]: /integrations/owntracks
[OpenweatherMap]: /integrations/openweathermap#sensor
[OctoPrint]: /integrations/octoprint/
[mfi-switch]: /integrations/mfi#switch
[mfi-sensor]: /integrations/mfi#sensor
[FireTV]: /integrations/androidtv
[Kodi]: /integrations/kodi
[command-line-switch]: /integrations/switch.command_line/
[command-line-cover]: /integrations/cover.command_line/
