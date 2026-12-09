---
title: "0.13：Speedtest.net、Bloomsky、Splunk 和车库门"
description: "Home Assistant 0.13 将测试覆盖率提升至高达 90%，并新增了大量新组件。"
date: 2016-02-13 22:15:00 UTC
date_formatted: "February 13, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2016-02-release-13/social-img.png
---

0.13 的重点是测试覆盖率，特别感谢 [@rmkraus] 在这方面的辛勤付出。我很自豪地宣布，核心以及重要组件的测试覆盖率已达到 90%。这是该项目的一个重要里程碑。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-02-release-13/input_select__input_boolean__weblink.png'>
  新的 [input_select] 和 weblink 组件示例。
</p>

我们不仅大幅提升了测试覆盖率，还吸引了许多新开发者，他们贡献了各种组件和平台：

<img src='/home-assistant/images/supported_brands/speedtest.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='70' /><img src='/home-assistant/images/supported_brands/apcupsd.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/splunk.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/bloomsky.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/ubiquiti.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/networx.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/samsung.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 核心：新增重启 Home Assistant 的服务（[@rmkraus]）
 - 核心：允许设备报告为不可用（[@MartinHjelmare]）
 - 核心：允许在平台中以及通过配置覆盖轮询间隔（[@balloob]）
 - 前端：新增对[默认视图][default view]的支持，以替代显示全部视图（[@balloob]）
 - 组件：新增 [apcupsd] 组件（[@flyte]）
 - 组件：新增将数值记录到 [Splunk] 的组件（[@miniconfig]）
 - 组件：新增[车库门][garage door]组件，包括 [Wink] 支持（[@xrolfex]）
 - 组件：新增 [input_select] 组件（[@balloob]）
 - 组件：新增[proximity]组件，用于追踪距离某位置最近的人员（[@nickwaring]、[@Bart274]）
 - 组件：新增对 [Bloomsky Weather Station] 的支持（[@haraldnagel]）
 - 组件：新增将统计数据推送到 [graphite] 的支持（[@kk7ds]）
 - 组件：新增对 [SCSGate] 设备的支持（[@flavio]）
 - 组件：新增 weblink 组件，用于链接到其他页面（[@MagnusKnutas]）
 - 组件：新增对 Ubiquiti mFI [传感器][mfi.sensor]和[可开关设备][mfi.switch]的支持（[@kk7ds]）
 - 报警控制面板：新增 [Caddx/GE/Interlogix NetworX][nx584] 支持（[@kk7ds]）
 - 摄像头：[MJPEG] 摄像头现在会显示真实视频流，而非 2fps 视频流（[@stjohnjohnson]）
 - 摄像头：新增对 [Unifi 摄像头][unifi] 的支持（[@kk7ds]）
 - 设备追踪器：[Aruba] 平台现在使用 SSH 而非 telnet（[@carlosmgr]）
 - 历史记录：为恒温器显示正确的图表（[@sdague]）
 - 灯光：新增 [MySensors] 支持（[@MartinHjelmare]）
 - 锁：新增 [Verisure] 支持（[@turbokongen]）
 - 媒体播放器：新增 [Samsung TV] 支持（[@stefan-jonasson]）
 - 媒体播放器：新增 [Snapcast] 支持（[@happyleavesaoc]）
 - MQTT：允许在[发布服务][mqtt-publish]中使用模板（[@flyte]）
 - 通知：新增 [REST] 支持（[@Theb-1]）
 - 传感器：新增 [Speedtest.net] 支持（[@nkgilley]）
 - 开关：新增[模板][template]平台（[@pavoni]）
 - 恒温器：新增对美国地区 [Honeywell] 的支持（[@kk7ds]）
 - Z-Wave：允许[配置轮询][zwave-polling]和[支持场景][zwave-scene]（[@lukas-hetzenecker]）
 - 由 [@persandstrom]、[@fabaff]、[@balloob]、[@pavoni]、[@philipbl]、[@MartinHjelmare]、[@rmkraus]、[@molobrakos]、[@lukas-hetzenecker]、[@TangoAlpha]、[@deisi]、[@Danielhiversen]、[@roqeer]、[@jaharkes] 完成的错误修复和改进

[@rmkraus]: https://github.com/rmkraus/
[@MartinHjelmare]: https://github.com/MartinHjelmare/
[@balloob]: https://github.com/balloob/
[@flyte]: https://github.com/flyte/
[@miniconfig]: https://github.com/miniconfig/
[@xrolfex]: https://github.com/xrolfex/
[@nickwaring]: https://github.com/nickwaring/
[@Bart274]: https://github.com/Bart274/
[@haraldnagel]: https://github.com/haraldnagel/
[@kk7ds]: https://github.com/kk7ds/
[@flavio]: https://github.com/flavio/
[@MagnusKnutas]: https://github.com/MagnusKnutas/
[@stjohnjohnson]: https://github.com/stjohnjohnson/
[@carlosmgr]: https://github.com/carlosmgr/
[@sdague]: https://github.com/sdague/
[@turbokongen]: https://github.com/turbokongen/
[@stefan-jonasson]: https://github.com/stefan-jonasson/
[@happyleavesaoc]: https://github.com/happyleavesaoc/
[@Theb-1]: https://github.com/Theb-1/
[@nkgilley]: https://github.com/nkgilley/
[@pavoni]: https://github.com/pavoni/
[@lukas-hetzenecker]: https://github.com/lukas-hetzenecker/
[@persandstrom]: https://github.com/persandstrom/
[@fabaff]: https://github.com/fabaff/
[@philipbl]: https://github.com/philipbl/
[@molobrakos]: https://github.com/molobrakos/
[@TangoAlpha]: https://github.com/TangoAlpha/
[@deisi]: https://github.com/deisi/
[@Danielhiversen]: https://github.com/Danielhiversen/
[@roqeer]: https://github.com/roqeer/
[@jaharkes]: https://github.com/jaharkes/
[default view]: /integrations/group/
[apcupsd]: /integrations/apcupsd/
[Splunk]: /integrations/splunk/
[garage door]: /integrations/cover/
[Wink]: /integrations/wink/#cover
[input_select]: /integrations/input_select/
[proximity]: /integrations/proximity/
[Bloomsky Weather Station]: /integrations/bloomsky/
[graphite]: /integrations/graphite/
[SCSGate]: /integrations/scsgate/
[mfi.switch]: /integrations/mfi#switch
[mfi.sensor]: /integrations/mfi#sensor
[nx584]: /integrations/nx584
[MJPEG]: /integrations/mjpeg
[unifi]: /integrations/uvc
[Aruba]: /integrations/aruba
[History]: /integrations/history/
[MySensors]: /integrations/light.mysensors/
[Verisure]: /integrations/verisure
[Speedtest.net]: /integrations/speedtestdotnet
[Samsung TV]: /integrations/samsungtv
[Snapcast]: /integrations/snapcast
[mqtt-publish]: /integrations/mqtt/#publish-service
[REST]: /integrations/notify.rest/
[template]: /integrations/template/#switch
[Honeywell]: /integrations/honeywell/
[zwave-polling]: /integrations/zwave/#configuration
[zwave-scene]: /integrations/zwave/#events
