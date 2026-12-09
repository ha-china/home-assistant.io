---
title: "0.25：自定义前端面板、Jupyter notebook、DirecTV。"
description: "前端变得极其快速且可扩展。新增了对 DirecTV 的支持。"
date: 2016-07-30 12:00:00 +0000
date_formatted: "July 30, 2016"
author:
  - Fabian Affolter
  - Paulus Schoutsen
author_twitter: fabaff
categories:
- Release-Notes
- Core
---

Home Assistant 从一开始就始终专注于打造出色的开发者体验，让任何人都能轻松地为 Home Assistant 添加对其喜爱设备的支持。这一专注取得了巨大成功，如今我们已拥有 339 个组件和平台！

从本次发布开始，我们将可扩展性延伸到了前端。从这一版本起，任何组件都可以[向前端添加自己的页面][custom-panels]。目前的例子有地图、日志簿和历史记录。我们期待看到你们想出的各种新奇面板！

我们还注意到一个令人兴奋的趋势：人们开始使用 [Jupyter] Notebook 来可视化他们的物联网数据。Jupyter Notebook 是创建和分享包含代码、可视化和说明文字的文档的绝佳方式。如果你错过了，[@kireyeu] 的[博客][blog]文章展示了一个高级用例，而 [Home Assistant Notebooks 仓库][jupyter-repo]中的我们的 [Notebook][jupyter-notebooks] 则涵盖了基础知识。

本次发布还包含许多新的集成，其中包括三个新的媒体播放器平台。这意味着如今 Home Assistant 可以与 26 种不同的媒体播放器通信！

全新的 [iFrame 面板组件][iframe_panel]允许你将其他网站作为页面添加到 Home Assistant 前端中。它们会显示在侧边栏中，使用方式与在浏览器中打开前端相同，而且全部都在同一个视图中。

我要特别感谢 [@fabianhjr]。他已开始为 Home Assistant 核心添加[类型][typing]标注（[PEP484]）。这将帮助我们在发布之前发现问题。

<img src='/home-assistant/images/supported_brands/russound.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/jupyter.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='https://brands.home-assistant.io/directv/icon.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

- 前端：支持 [iFrame 面板][iframe_panel]，可将其他网站添加到侧边栏（[@balloob]）
- 允许组件注册[自定义前端面板][custom-panels]（[@balloob]）
- 添加示例 custom_component react_panel 展示自定义面板（[@balloob]）
- 灯光：[MagicLight/Flux WiFi Color LED Light][flux] 支持（[@Danielhiversen]）
- 脚本：[使用模板][script]指定延迟（[@Teagan42]）
- 媒体播放器：[Russound RNET][Russound] 集成（[@laf]）
- 遥控器：调用 Home Assistant API 时可指定自定义超时（[@n8henrie]）
- 温控器：集成 [KNX] 温控器（[@open-homeautomation]）
- 温控器：支持 [Nest] 设备的 HVAC 模式（[@vladonemo]）
- InfluxDB：可指定额外的 [tags]（[@open-homeautomation]）
- 输入滑块：支持浮点数值（[@ngraziano]）
- 模板：新增[过滤器][filters]（`timestamp_local` 和 `timestamp_utc`）（[@fabaff]）
- 二进制传感器 - Wink：新增水浸传感器支持（[@w1ll1am23]）
- 传感器 - Tellduslive：支持 Fibaro Motion Sensor 的亮度（[@PetitCircuitLab]）
- 开关 - RPi GPIO：修复反相逻辑问题（@zeroDenial）
- Z-Wave：Rollershutter 更新（[@turbokongen]）
- RFXtrx：接收传感器信号时触发事件，并添加了测试（[@Danielhiversen]）
- 核心：使用 mypy 为核心添加[类型][typing]检查（[@fabianhjr]）
- 遥控器：支持通过 Python API 获取[配置][Configuration]（[@fabaff]）
- 媒体播放器：支持 [DirecTV]（[@cbulock]）
- 前端日志簿和历史记录的日期使用浏览器时区（[@armills]）
- 灯光：新增对 [X10] 灯光的支持（[@fotoetienne]）
- 传感器：支持监测 [IMAP] 账户（[@danieljkemp]）
- 媒体播放器：集成 [MPC-HC]（Media Player Classic - Home Cinema）媒体播放器（[@abcminiuser]）
- 通知：为 [Telegram] 添加 `location` 扩展并修复照片 bug（[@keatontaylor] 和 [@pvizeli]）
- 分组：锁的状态现在会被正确分组（[@jwl17330536]）
- 媒体播放器：为 Sonos 添加测试以提升代码质量（[@americanwookie]）
- 设备追踪器：iCloud 稳定性修复（[@kellerza]）
- 传感器：Speedtest 改进了错误处理和状态恢复（[@nkgilley]）
- Recorder：稳定性修复（[@kellerza]）
- Qwikswitch：稳定性修复（[@kellerza]）
- 灯光：[Hyperion] 现在会跟踪当前活动颜色（[@schneefux]）

### 修复版本 0.25.1 - 8 月 1 日

- 灯光 - Z-Wave：恢复延迟更新数值的行为（[@jnewland]）
- Recorder：执行后正确关闭会话（[@kellerza]）
- 媒体播放器 - Kodi：连接到错误端口时不再阻塞启动（[@shoekstra]）
- 将 voluptuous 降级到 0.8.9，因为它曾阻碍部分用户升级（[@balloob]）

### 修复版本 0.25.2 - 8 月 2 日

- 修复版本，确保 Z-Wave 锁恢复正常。感谢 @tobiebooth 的快速修复。

### 向后不兼容的变更

- 移除了 Google Voice 短信通知支持。

[@nkgilley]: https://github.com/nkgilley
[@abcminiuser]: https://github.com/abcminiuser
[@americanwookie]: https://github.com/americanwookie
[@armills]: https://github.com/armills
[@balloob]: https://github.com/balloob
[@cbulock]: https://github.com/cbulock
[@Danielhiversen]: https://github.com/Danielhiversen
[@danieljkemp]: https://github.com/danieljkemp
[@fabaff]: https://github.com/fabaff
[@fabianhjr]: https://github.com/fabianhjr
[@fotoetienne]: https://github.com/fotoetienne
[@jwl17330536]: https://github.com/jwl17330536
[@keatontaylor]: https://github.com/keatontaylor
[@kellerza]: https://github.com/kellerza
[@kireyeu]: https://github.com/kireyeu
[@laf]: https://github.com/laf
[@n8henrie]: https://github.com/n8henrie
[@ngraziano]: https://github.com/ngraziano
[@open-homeautomation]: https://github.com/open-homeautomation
[@PetitCircuitLab]: https://github.com/PetitCircuitLab
[@pvizeli]: https://github.com/pvizeli
[@schneefux]: https://github.com/schneefux
[@Teagan42]: https://github.com/Teagan42
[@turbokongen]: https://github.com/turbokongen
[@usul27]: https://github.com/usul27
[@vladonemo]: https://github.com/vladonemo
[@w1ll1am23]: https://github.com/w1ll1am23
[@jnewland]: https://github.com/jnewland
[@shoekstra]: https://github.com/shoekstra

[custom-panels]: /developers/frontend_creating_custom_panels/
[iframe_panel]: /integrations/panel_iframe/
[flux]: /integrations/flux_led
[script]: /getting-started/scripts/#delay
[Russound]: /integrations/russound_rnet
[tags]: /integrations/influxdb/
[filter]: /topics/templating/
[jupyter-notebooks]: /cookbook/#jupyter-notebooks
[jupyter-repo]: https://github.com/home-assistant/home-assistant-notebooks
[Jupyter]: http://jupyter.org/
[blog]: /blog/2016/07/23/internet-of-things-data-exploration-with-jupyter-notebooks/
[DirecTV]: /integrations/directv
[Configuration]: /developers/python_api/#get-configuration
[X10]: /integrations/x10
[IMAP]: /integrations/imap
[typing]: https://docs.python.org/3/library/typing.html
[PEP484]: https://www.python.org/dev/peps/pep-0484/
[MPC-HC]: /integrations/mpchc
[Telegram]: /integrations/telegram
[KNX]: /integrations/climate.knx/
[Nest]: /integrations/nest/#climate
[filters]: /topics/templating/#home-assistant-template-extensions
[Hyperion]: /integrations/hyperion
