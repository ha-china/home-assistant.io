---
title: "0.21：改进的 Web 体验，并支持 EnOcean、LIRC 和 Osram Lightify"
description: "这个新的 Home Assistant 版本借助新的 Web 技术栈和渐进式 Web 应用，速度飞快。此外，还新增了若干组件和平台，以支持 EnOcean、LIRC 和 Osram Lightify。"
date: 2016-06-08 01:06:00 +0000
date_formatted: "June 8, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

0.21 版本来了，它包含大量核心改进：用标准化的 WSGI 技术栈替换了我们自研的 HTTP 技术栈。这将提升性能、速度、安全性，并让未来开发高级 HTTP 功能变得轻而易举。

这项工作由出色的 Josh Wright 推动。自他开始帮忙以来，他的知识、高标准以及对安全的追求极大地帮助了 Home Assistant 的改进。为 Josh 欢呼！

好了，来看看变更内容：

<img src='/home-assistant/images/supported_brands/enocean.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/osramlightify.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/lirc.gif' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 基于 WSGI 的新 HTTP 技术栈（[@JshWright]、[@balloob]）
 - 前端：大量性能改进（[@balloob]）
 - 新增对 EnOcean [灯][en-lights]、[传感器][en-sensors] 和 [开关][en-switches] 的初步支持（[@rubund]）
 - 灯：现在支持 [Osram Lightify]（[@olimpiurob]）
 - 灯：[Insteon Hub] 现在支持亮度（[@wkonkel]）
 - 新增将 HA 添加为 Windows 10 磁贴的支持（[@fabaff]）
 - 条件：[时间条件][time condition] 现在可以跨午夜（[@jaharkes]）
 - 基于模板的传感器现在应会抛出更少警告（[@Bart274]）
 - 新的 [LIRC 组件][LIRC component] 可接收红外命令（[@partofthething]）
 - [Feedreader] 组件现在会将数据持久化到磁盘，以防止重复事件（[@shaftoe]）
 - 太阳：新增方位角属性（[@fabaff]）
 - 新的 [类似 Flux 的开关平台][Flux like switch platform] 可在晚间改变灯光强度（[@nkgilley]）
 - 即使你生活在太阳永不落下的地区，程序也不会再崩溃（[@balloob]）
 - 卷帘：现在支持 [RFXTRX]（[@jacobtomlinson]）
 - 开关：[模板开关][Template switches] 现在可以执行脚本（[@kellerza]）
 - Z-Wave：在午夜自动修复网络（[@infamy]）
 - 传感器：现在支持 [DTE Energy Bridge]（[@kylehendricks]）
 - 媒体播放器：[Kodi] 现在支持不同的关闭命令（[@armills]）

### 向后不兼容的变更

 - 我们在 WSGI 技术栈上的工作尚未完全完成。我们仍有一个小问题：在"关于"界面中获取错误日志时可能引发编码错误
 - API 过去会错误地接受带有 form-url-encoded 标头的 JSON 正文。我们网站上的 cURL 示例过去有误，现已[更新][been updated]。
 - 请确保你的 configuration.yaml 文件包含 `frontend:`，以便提供前端服务

### 热修复 0.21.1 和 0.21.2

我们发布了两个热修复，以解决一些无法等到下个版本的问题。

##### 0.21.1 - 6 月 12 日

 - 将 eventlet 添加到基础依赖中，以解决一些安装问题（[@balloob]）
 - GTFS 将过滤掉方向错误的路线（[@imrehg]）
 - 从 LIRC 的罕见错误状况中恢复（[@partofthething]）
 - Z-Wave 自动修复将不再引发异常（[@balloob]）
 - Alexa 现在会在回复之前执行脚本（[@balloob]）
 - 修复 MJPEG 摄像头流传输（[@stjohnjohnson]）
 - 修复旧版浏览器中的前端（[@balloob]）
 - 修复"更多信息"对话框中历史记录被截断的问题（[@balloob]）

##### 0.21.2 - 6 月 15 日

 - 修复 input_select 在更改时再次调用 set_option 服务的问题（[@persandstrom]）
 - 修复"更多信息"对话框在 Safari 上无法打开的问题（[@balloob]）
 - 新增对 OPTIONS HTTP 命令的支持，以使 CORS 正常工作（[@JshWright]）

[@stjohnjohnson]: https://github.com/stjohnjohnson
[@imrehg]: https://github.com/imrehg
[@persandstrom]: https://github.com/persandstrom
[@armills]: https://github.com/armills
[@balloob]: https://github.com/balloob
[@Bart274]: https://github.com/Bart274
[@fabaff]: https://github.com/fabaff
[@infamy]: https://github.com/infamy
[@jacobtomlinson]: https://github.com/jacobtomlinson
[@jaharkes]: https://github.com/jaharkes
[@JshWright]: https://github.com/JshWright
[@kellerza]: https://github.com/kellerza
[@kylehendricks]: https://github.com/kylehendricks
[@nkgilley]: https://github.com/nkgilley
[@olimpiurob]: https://github.com/olimpiurob
[@partofthething]: https://github.com/partofthething
[@rubund]: https://github.com/rubund
[@shaftoe]: https://github.com/shaftoe
[@wkonkel]: https://github.com/wkonkel
[DTE Energy Bridge]: /integrations/dte_energy_bridge
[en-lights]: /integrations/enocean#light
[en-sensors]: /integrations/enocean#sensor
[en-switches]: /integrations/enocean#switch
[Feedreader]: /integrations/feedreader/
[Flux like switch platform]: /integrations/flux
[Insteon Hub]: /integrations/insteon/
[Kodi]: /integrations/kodi
[LIRC component]: /integrations/lirc/
[Osram Lightify]: /integrations/osramlightify
[RFXTRX]: /integrations/rfxtrx/
[Template switches]: /integrations/switch.template/
[time condition]: /getting-started/scripts-conditions/#time-condition
[been updated]: /developers/rest_api/
