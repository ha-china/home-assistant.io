---
title: "Home Assistant 通过 OwnTracks 实现地理定位"
description: "Home Assistant 0.7.4 已发布，支持 OwnTracks 和地理围栏。"
date: 2015-10-05 21:49:00 0000
date_formatted: "October 5, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/screenshots/map.png
---

几周过去了，又到了发布新版本的时候：0.7.4 版。这一次我们非常高兴能够推出与 OwnTracks 的全新集成，从而可以在地图上追踪人员。地理定位支持由三个不同的部分组成：

 - [用于设备追踪器的 OwnTracks 平台][platform-owntracks]，用于获取设备的位置
 - 全新的[区域组件][component-zone]，用于定义区域以识别位置，并[触发自动化][zone-automation]
 - UI 中的地图，用于查看所有这些内容（[在演示中查看实际效果](/home-assistant/demo/)）

我们新增了一个全新的[入门指南章节][start-presence]，帮助你快速上手。

[platform-owntracks]: /integrations/owntracks
[component-zone]: /integrations/zone/
[zone-automation]: /getting-started/automation-trigger/#zone-trigger
[start-presence]: /getting-started/presence-detection/

<p class='img'>
<img src='/home-assistant/images/screenshots/map.png' />
Home Assistant 中的地图，显示两个人与三个区域（家、学校、工作）
</p>

当然，过去三周里还发生了更多事情。我打算改掉以往长篇大论的习惯，改为简要总结亮点：

<a href='/home-assistant/integrations/plex#media-player'>
<img src='/home-assistant/images/supported_brands/plex.png' style='border:none; box-shadow: none; float: right;' height='50' />
</a>

 - 传感器：新增 [REST 平台](/home-assistant/integrations/rest)（[@fabaff](https://github.com/fabaff)）
 - 警报控制面板：新增 [MQTT 平台](/home-assistant/integrations/alarm_control_panel.mqtt/)（[@sfam](https://github.com/sfam)）
 - 媒体播放器：新增 [Plex 平台](/home-assistant/integrations/plex#media-player)（[@miniconfig](https://github.com/miniconfig, [@adrienbrault](https://github.com/adrienbrault)）
 - 开发者工具：服务现在可以显示字段的描述（[@balloob](https://github.com/balloob)）
 - MQTT：支持证书并改进错误报告（[@balloob](https://github.com/balloob)）
 - 灯光：[limitlessled 平台](/home-assistant/integrations/limitlessled)扩展了对白光的支持（[@auchter](https://github.com/auchter)）
 - 场景的模糊匹配（[@pavoni](https://github.com/pavoni)）
 - 媒体播放器对场景的支持（[@maddox](https://github.com/maddox)）
