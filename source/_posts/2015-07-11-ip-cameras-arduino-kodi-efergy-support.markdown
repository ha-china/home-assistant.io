---
title: "现已支持 IP 摄像头、Arduino、Kodi 和 Efergy 能源监测器"
description: "新增对 IP 摄像头、Arduino、Kodi 和 Efergy 监测器的支持"
date: 2015-07-11 01:37 -0700
date_formatted: "July 11, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

又一个月过去了，Home Assistant 中新增了一些很棒的新功能。本月的版本由 [balloob](https://github.com/balloob)、[ettisan](https://github.com/ettisan)、[fabaff](https://github.com/fabaff)、[gyran](https://github.com/gyran)、[jamespcole](https://github.com/jamespcole)、[michaelarnauts](https://github.com/michaelarnauts)、[miniconfig](https://github.com/miniconfig) 和 [rmkraus](https://github.com/rmkraus) 共同实现。

此版本包含了我做出的一些架构变更。首先是前端现在基于 [NuclearJS](http://optimizely.github.io/nuclear-js/) JavaScript 后端。这极大地帮助了前端代码的组织和优化。另一项变更是，Home Assistant 现在会按需安装依赖，而不是为所有支持的设备安装依赖。

__IP 摄像头支持__
James 非常努力地为 Home Assistant 添加了 IP 摄像头支持，并已包含在此版本中。初始版本侧重于提供通用 IP 摄像头支持。这意味着任何能通过 URL 提供 JPEG 图像的网络摄像头都可以集成。

Home Assistant 会通过服务器将请求路由到你的摄像头，让你可以通过 Home Assistant 应用将网络内部的 IP 摄像头暴露出来。

```yaml
# Example configuration.yaml entry
camera:
  platform: generic
  name: my sample camera
  username: MY_USERNAME
  password: MY_PASSWORD
  still_image_url: http://194.218.96.92/jpg/image.jpg
```

{% note %}
要更新到最新版本，请运行 <code>scripts/update</code>。请在 <a href='https://github.com/home-assistant/home-assistant/issues'>GitHub</a> 上报告任何问题。
{% endnote %}

<!--more-->

__Arduino__
<img src='/home-assistant/images/supported_brands/arduino.png' style='border:none; box-shadow: none; float: right;' height='50' /> Fabian 贡献了与 Arduino 对接的支持。这样你就可以通过 USB 连接 Arduino，将引脚暴露为传感器数据，并通过开关写入引脚。请查看[文档](/home-assistant/integrations/arduino/)获取详尽的入门指南。

```yaml
# Example configuration.yaml entry
switch:
  platform: arduino
  pins:
    11:
      name: Fan Office
      type: digital
    12:
      name: Light Desk
      type: digital

sensor:
  platform: arduino
  pins:
    1:
      name: Door switch
      type: analog
    0:
      name: Brightness
      type: analog
```

__Kodi (XBMC)__
<img src='/home-assistant/images/supported_brands/kodi.png' style='border:none; box-shadow: none; float: right;' height='50' /> Ettisan 为媒体播放器组件贡献了 Kodi (XBMC) 平台。这样你就可以跟踪正在播放的所有媒体，并对其进行控制。

```yaml
# Example configuration.yaml entry
media_player:
  platform: kodi
  name: Kodi
  url: http://192.168.0.123/jsonrpc
  user: kodi
  password: my_secure_password
```

__TP-Link__
<img src='/home-assistant/images/supported_brands/tp-link.png' style='border:none; box-shadow: none; float: right;' width='150' /> Michael 为设备追踪器添加了 TP-Link 支持。这样如果你有 TP-Link 路由器，现在就可以检测在家状态。

```yaml
# Example configuration.yaml entry
device_tracker:
  platform: tplink
  host: YOUR_ROUTER_IP
  username: YOUR_ADMIN_USERNAME
  password: YOUR_ADMIN_PASSWORD
```

__Efergy 能源监测器__
<img src='/home-assistant/images/supported_brands/efergy.png' style='border:none; box-shadow: none; float: right;' height='50' /> Miniconfig 贡献了对 [Efergy 电能表](https://efergy.com)的支持。要获取应用令牌，请登录你的 Efergy 账户，前往设置页面，点击 App tokens，然后点击"Add token"。

```yaml
# Example configuration.yaml entry
sensor:
  platform: efergy
  app_token: APP_TOKEN
  utc_offset: UTC_OFFSET
  monitored_variables:
    - type: instant_readings
    - type: budget
    - type: cost
      period: day
      currency: $
```

__Forecast.io__
Fabian 为 Home Assistant 添加了对 [Forecast.io](https://forecast.io/) 的支持，以获取天气预报。你需要一个 API 密钥，它是免费的，但需要[注册](https://developer.forecast.io/register)。要将 Forecast.io 添加到你的安装中，请将以下内容添加到你的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  platform: forecast
  api_key: YOUR_APP_KEY
  monitored_conditions:
    - summary
    - precip_type
    - precip_intensity
    - temperature
    - dew_point
    - wind_speed
    - wind_bearing
    - cloud_cover
    - humidity
    - pressure
    - visibility
    - ozone
```
