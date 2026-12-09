---
title: "2015年4月25日发布说明"
description: "引入对折线图、日志簿、ISY994 集线器、Transmission 和 modbus 的支持。"
date: 2015-04-25 6:57 -0700
date_formatted: "April 25, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

距离上次更新已经过去一个月，期间又发生了许多变化。以下是新增内容的简要概览。

__折线图__
[James](https://github.com/jamespcole) 升级了前端的 history，使其支持折线图。任何带有计量单位的实体都会显示折线图。折线图也会显示在实体的更多信息卡片中。[查看演示以了解实时示例。](/home-assistant/demo/)

<p class='img'>
<img src='/home-assistant/images/screenshots/history-line-graphs.png'>
</p>

__ISY994 集线器支持__
<img src='/home-assistant/images/supported_brands/universal_devices.png' style='border:none; box-shadow: none; float: right;' height='50' /> [Ryan](https://github.com/rmkraus) 贡献了对 Universal Devices 的 ISY994 集线器的集成支持。这使你可以集成你的 X10/Insteon 传感器、开关和灯光。

他编写了一份详尽的上手指南，可在 [ISY994 组件页面](/home-assistant/integrations/isy994/) 找到。

```yaml
# Example configuration.yaml entry
isy994:
```

__日志簿__
我（Paulus）添加了一个日志簿组件。日志簿组件通过按时间顺序显示你家发生的所有变化，为你家的历史提供了另一种视角。[查看演示以了解实时示例。](/home-assistant/demo/)
<span class='clearfix'></span>

```yaml
# Example configuration.yaml entry
logbook:
```

<!--more-->

__Transmission 支持__
<img src='/home-assistant/images/supported_brands/transmission.png' style='border:none; box-shadow: none; float: right;' height='50' /> James 还贡献了将 Transmission 集成到 Home Assistant 的支持。

```yaml
# Example configuration.yaml entry
sensor:
  platform: transmission
  name: Transmission
  host: 192.168.1.26
  port: 9091
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
  monitored_variables:
    - type: 'current_status'
    - type: 'download_speed'
    - type: 'upload_speed'
```

__Modbus 支持__
[Kixam](https://github.com/kixam) 贡献了对 modbus 的支持，这是一种用于控制 PLC 的串行通信协议。它目前支持可通过串行、TCP 和 UDP 连接控制的传感器和开关。

```yaml
# Example configuration.yaml entry
modbus:
  type: serial
  method: rtu
  port: /dev/ttyUSB0
  baudrate: 9600
  stopbits: 1
  bytesize: 8
  parity: N

sensor:
  platform: modbus
  slave: 1
  registers:
    16:
      name: My integer sensor
        unit: C
    24:
      bits:
        0:
          name: My boolean sensor
        2:
          name: My other boolean sensor

switch:
  platform: modbus
  slave: 1
  registers:
    24:
      bits:
        0:
          name: My switch
        2:
          name: My other switch
```
