---
title: "2015 年 11 月调查"
description: "关于 Home Assistant 各个部分使用情况的调查结果。"
date: 2015-11-22 15:51:18 +0100
date_formatted: "November 22, 2015"
author: Fabian Affolter
categories: Survey
og_image: /images/blog/2015-11-survey/releases.png
---

<img src='/home-assistant/images/blog/2015-11-survey/releases.png' style='float: right; margin-left: 8px; margin-bottom: 8px;' height='120'/>大约一周前，我们启动了首次调查。现在已有 30 人参与。如果你参与了，非常感谢。我们认为这段时间已经足够获得一些"仅部分具有代表性"的数据。很难说清外面到底有多少 Home Assistant 用户。目前我们的 [Discord 聊天服务器](https://discord.gg/home-assistant)上有 215 名成员，而上周 [PyPI](https://pypi.python.org/pypi/homeassistant/) 统计的下载量为 5063 次。

这个想法是匿名收集一些关于 Home Assistant 各个部分使用情况的详细信息，以及一些关于其运行环境的信息。

<!--more-->
得益于 Python，用户可以在最流行的 Linux 发行版以及其他操作系统（包括 OS X 和 Microsoft Windows）上运行 Home Assistant。四分之一的操作系统未知，这让人推测如今在大多数可用的操作系统上都能运行 Home Assistant。我们希望 *BSD 用户也能玩得开心。首选的硬件平台似乎是 x86_64 和 ARM。

当然，大多数用户都在使用[自动化](/home-assistant/getting-started/automation/)组件，否则使用 Home Assistant 就没有太大意义了。[sun](/home-assistant/integrations/sun/) 组件的使用率也很高。我们希望这不是因为该组件默认启用。

[警报控制面板](/home-assistant/integrations/alarm_control_panel/)和[摄像头组件](/home-assistant/integrations/camera/)都约有三分之一的调查参与者使用。可以肯定地说，它们覆盖的是一个细分领域，但当人们发现如何用 Home Assistant 构建警报系统时，它们将获得更多关注。

[Philips Hue](/home-assistant/integrations/hue) 是灯光类别中的"赢家"，紧随其后的是 [MQTT 灯](/home-assistant/integrations/light.mqtt/)。[Google Cast](/home-assistant/integrations/cast) 和 [Plex](/home-assistant/integrations/plex#media-player) 是最受欢迎的媒体播放器平台。[Pushbullet](/home-assistant/integrations/pushbullet) 是迄今为止使用最多的[通知平台](/home-assistant/integrations/notify/)。如果你关注过最近为改进这个平台所做的努力，就不难理解这一点。

有趣的是，大多数传感器、开关和恒温器平台都有被使用。很多人似乎对 [Forecast 传感器](/home-assistant/integrations/darksky)提供的天气数据感兴趣。MQTT 传感器和开关部署在近 50% 的所有 Home Assistant 配置中。


<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/releases.png' />
  Home Assistant 版本发布
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/os.png' />
  操作系统
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/platforms.png' />
  硬件平台
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/components.png' />
  组件
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/alarm-cameras.png' />
  警报控制面板和摄像头
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/trackers.png' />
  设备追踪器
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/lights.png' />
  灯光
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/players.png' />
  媒体播放器
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/notifications.png' />
  通知
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/sensors.png' />
  传感器
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/switches.png' />
  开关
</p>

<p class='img'>
  <img src='/home-assistant/images/blog/2015-11-survey/thermostats.png' />
  恒温器
</p>

结论是，[MQTT](http://mqtt.org/) 在几乎每个部分都很流行，从警报控制面板、使用 [owntracks](http://owntracks.org/) 的存在检测、传感器和开关，到如今甚至用于灯光。

数据的解读由你决定。再次感谢你参与本次调查。
