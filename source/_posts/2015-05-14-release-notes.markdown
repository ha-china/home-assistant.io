---
title: "2015 年 5 月 14 日发布说明"
description: "新增对 MySensors、InstaPush、Notify My Android、OpenWeatherMap 和 Jabber 的支持。"
date: 2015-05-14 22:25 0000
date_formatted: "May 14, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

距离上一个版本发布已经过去了忙碌的近三周。我们利用这段时间完成了内部日期时间格式改用 UTC 的重大改造。在此过程中，我们增加了大量测试覆盖，以确保过渡顺利进行。有关向后不兼容的变更，请参阅[关于 UTC 重构的博客文章](/home-assistant/blog/2015/05/09/utc-time-zone-awareness/#backwards-incompatible-stuff)。

此版本显著提升了前端的启动速度，并修复了 Wemo 在其最新固件升级后的发现（discovery）问题。

我要特别感谢我们最新的贡献者 [fabaff](https://github.com/fabaff)，感谢他抽出时间改进文档。

{% note %}
要更新到最新版本，请运行 <code>scripts/update</code>。请在任何问题上通过 <a href='https://github.com/home-assistant/home-assistant/issues'>GitHub</a> 报告。
{% endnote %}

<!--more-->

__覆盖实体属性__
在深入介绍新支持的设备和服务之前，我想强调一下由 [rmkraus](https://github.com/rmkraus) 带来的一个很棒的配置增强功能：覆盖实体属性。

这些新的配置设置允许你覆盖实体的状态属性。其主要用途是能够覆盖那些影响实体在界面中显示方式的属性。

```yaml
# Example configuration.yaml entry
homeassistant:
  customize:
    light.bowl:
      # hides this entity from the interface
      hidden: true
    light.ceiling:
      # Replaces the state badge with given picture
      entity_picture: http://graph.facebook.com/schoutsen/picture
```

__MySensors__
<img src='https://brands.home-assistant.io/mysensors/logo.png' style='border:none; box-shadow: none; float: right;' height='50' /> [Andythigpen](https://github.com/andythigpen) 和 [Theolind](https://github.com/theolind) 为 Home Assistant 添加了对 [MySensors 平台](http://www.mysensors.org)的支持。

```yaml
# Example configuration.yaml entry
sensor:
  platform: mysensors
  port: /dev/ttyACM0
```

__OpenWeatherMap__
<img src='/home-assistant/images/supported_brands/openweathermap.png' style='border:none; box-shadow: none; float: right;' height='50' /> [Fabaff](https://github.com/fabaff) 贡献了对 [OpenWeatherMap](http://openweathermap.org) 的支持。这将使你能够将本地气象数据集成到 Home Assistant 中。

```yaml
# Example configuration.yaml entry
sensor:
  platform: openweathermap
  api_key: YOUR_API_KEY
  monitored_variables:
    - type: 'weather'
    - type: 'temperature'
    - type: 'wind_speed'
    - type: 'humidity'
    - type: 'pressure'
    - type: 'clouds'
    - type: 'rain'
    - type: 'snow'
```

__InstaPush__
[Fabaff](https://github.com/fabaff) 贡献了对 InstaPush 的支持。这将使你能够从 Home Assistant 向你的 iOS 和 Android 设备发送消息。

```yaml
# Example configuration.yaml entry
notify:
    platform: instapush
    # Get those by creating a new application, event and tracker
    api_key: ABCDEFGHJKLMNOPQRSTUVXYZ
    app_secret: ABCDEFGHJKLMNOPQRSTUVXYZ
    event: ABCDEFGHJKLMNOPQRSTUVXYZ
    tracker: ABCDEFGHJKLMNOPQRSTUVXYZ
```

__XMPP__
<img src='/home-assistant/images/supported_brands/xmpp.png' style='border:none; box-shadow: none; float: right;' height='50' /> [Fabaff](https://github.com/fabaff) 贡献了对 Jabber/XMPP 的支持。这将使你能够从 Home Assistant 向 Jabber/XMPP 上的任何人发送消息。

```yaml
# Example configuration.yaml entry
notify:
    platform: xmpp
    sender: YOUR_JID
    password: YOUR_JABBER_ACCOUNT_PASSWORD
    recipient: YOUR_RECIPIENT
```

__Notify My Android__
<img src='/home-assistant/images/supported_brands/nma.png' style='border:none; box-shadow: none; float: right;' height='50' /> [Fabaff](https://github.com/fabaff) 贡献了对 [Notify My Android](http://www.notifymyandroid.com/) 的支持。这将使你能够从 Home Assistant 向你的 Android 设备发送消息。

```yaml
# Example configuration.yaml entry
notify:
    platform: nma
    # Get this by registering a new application on http://www.notifymyandroid.com/
    api_key: ABCDEFGHJKLMNOPQRSTUVXYZ
```

__时间与日期传感器__
[Fabaff](https://github.com/fabaff) 贡献了一个时间与日期传感器。这将使你能够在仪表盘上显示当前时间/日期。

```yaml
# Example configuration.yaml entry
sensor:
  platform: time_date
  monitored_variables:
    - type: 'time'
    - type: 'date'
    - type: 'date_time'
    - type: 'time_date'
```
