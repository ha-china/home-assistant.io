---
title: "2015 年 3 月 22 日发布说明"
description: "新增对 SabNZBD、Pushover、场景和脚本的支持。"
date: 2015-03-22 0:21 -0800
date_formatted: "March 22, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---
Home Assistant 的新版本刚刚发布。它包含了由 [jamespcole](https://github.com/jamespcole)、[andythigpen](https://github.com/andythigpen)、[trainman419](https://github.com/trainman419) 和 [我](https://github.com/balloob) 贡献的错误修复。它还添加了一系列出色的新功能：

__脚本（Script）__
Andythigpen 贡献了一个脚本组件。这允许用户创建一系列服务调用和延迟。脚本可以使用服务 `script/turn_on` 启动，并使用服务 `script/turn_off` 中断。前端新增了一个单独的页面，用于查看脚本的状态。

```yaml
# Example configuration.yaml entry
script:
  # Turns on the bedroom lights and then the living room lights 1 minute later
  wakeup:
    alias: "Wake Up"
    sequence:
      - alias: "Bedroom lights on"
        execute_service: light.turn_on
        service_data:
          entity_id: group.bedroom
      - delay:
          # supports seconds, milliseconds, minutes, hours, etc.
          minutes: 1
      - alias: "Living room lights on"
        execute_service: light.turn_on
        service_data:
          entity_id: group.living_room
```

<!--more-->

__场景（Scene）__
我（Paulus）贡献了一个场景组件。用户可以创建场景，捕获你希望某些实体处于的状态。例如，一个场景可以包含灯 A 应被打开，灯 B 应为亮红色。停用场景将恢复场景激活之前的先前状态。与脚本一样，场景有自己单独的页面，用于查看哪些场景处于开启状态。

```yaml
# Example configuration.yaml entry
scene:
  - name: Romantic
    entities:
      light.tv_back_light: on
      light.ceiling:
        state: on
        color: [0.33, 0.66]
        brightness: 200
```

<a name='sabnzbd'></a>
__SABnzbd__
<img src='/home-assistant/images/supported_brands/sabnzbd.png' style='border:none; box-shadow: none; float: right;' height='50' /> James Cole 贡献了对集成 SABnzbd 的支持。这将允许你在 Home Assistant 中监控下载，并基于这些信息设置自动化。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: sabnzbd
    name: SAB
    api_key: YOUR_API_KEY
    # Example: http://192.168.1.32:8124/
    base_url: YOUR_SABNZBD_BASE_URL
    monitored_variables:
        - type: 'current_status'
        - type: 'speed'
        - type: 'queue_size'
        - type: 'queue_remaining'
        - type: 'disk_size'
        - type: 'disk_free'
```

<a name='pushover'></a>
__PushOver__
<img src='/home-assistant/images/supported_brands/pushover.png' style='border:none; box-shadow: none; float: right;' height='50' /> James Cole 还贡献了对 <a href='https://pushover.net/'>PushOver 服务</a> 的支持，作为通知组件的平台。这允许组件使用 PushOver 向用户发送消息。

```yaml
# Example configuration.yaml entry
notify:
    platform: pushover
    # Get this by registering a new application on https://pushover.net
    api_key: ABCDEFGHJKLMNOPQRSTUVXYZ
    # Get this by logging into your account on https://pushover.net
    user_key: ABCDEFGHJKLMNOPQRSTUVXYZ
```
