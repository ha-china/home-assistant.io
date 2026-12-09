---
title: "现在支持 MQTT、树莓派、Logitech Squeezebox 和 ASUSWRT 路由器"
description: "新增对 MQTT、树莓派 GPIO、Logitech Squeezebox 和 ASUSWRT 路由器的支持"
date: 2015-08-09 18:01 0000
date_formatted: "August 9, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

又到了八月发布的时间，这一次有一些非常棒的内容。得益于 [@balloob](https://github.com/balloob)，Home Assistant 的核心经过了大量清理，测试覆盖率也有所提升。如果你是开发者，请务必阅读[弃用通知](https://github.com/home-assistant/home-assistant/pull/251)。[@fabaff](https://github.com/fabaff) 又完成了一轮出色的工作，为各种组件编写了文档。

__MQTT 支持__
<img src='/home-assistant/images/supported_brands/mqtt.png' style='border:none; box-shadow: none; float: right;' height='50' /> 本次发布最大的新增功能是由 [@fabaff](https://github.com/fabaff) 在 [@balloob](https://github.com/balloob) 的协助下实现的 MQTT 协议支持。现在可以将任何通过 MQTT 通信的 IoT 设备集成进来。在初始版本中，我们支持将 Home Assistant 连接到 broker（尚不支持 TLS）。组件现在可以订阅和发布 MQTT 主题，并且自动化组件也[已添加支持][mqtt-automation]。更多信息请参阅 [MQTT 组件页面][mqtt-component]。


[mqtt-automation]: /getting-started/automation-trigger/#mqtt-trigger
[mqtt-component]: /integrations/mqtt/

```yaml
# Example configuration.yaml entry
mqtt:
  broker: IP_ADDRESS_BROKER
  # All the other options are optional:
  port: 1883
  keepalive: 60
  qos: 0
  username: your_username
  password: your_secret_password
```

<!--more-->

__树莓派 GPIO 支持__
<img src='/home-assistant/images/supported_brands/raspberry-pi.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@gbarba](https://github.com/gbarba) 贡献了对树莓派通用输入输出引脚的支持，可将其作为 Home Assistant 中的开关使用。

```yaml
# Example configuration.yaml entry
switch:
  platform: rpi_gpio
  ports:
    11: Fan Office
    12: Light Desk
```

__基于 ASUSWRT 的路由器__
<img src='/home-assistant/images/supported_brands/asus.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@persandstrom](https://github.com/persandstrom) 贡献了使用基于 ASUSWRT 的路由器进行存在检测的支持。

```yaml
# Example configuration.yaml entry
device_tracker:
  platform: asuswrt
  host: YOUR_ROUTER_IP
  username: YOUR_ADMIN_USERNAME
  password: YOUR_ADMIN_PASSWORD
```

__Logitech Squeezebox 媒体播放器支持__
<img src='/home-assistant/images/supported_brands/logitech.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@persandstrom](https://github.com/persandstrom) 还贡献了对 Logitech Squeezebox 媒体播放器的支持。这让你可以从 Home Assistant 控制你的 Logitech Squeezebox。

```yaml
# Example configuration.yaml entry
media_player:
  platform: squeezebox
  host: 192.168.1.21
  port: 9090
  username: user
  password: password
```

__Slack 通知支持__
<img src='/home-assistant/images/supported_brands/slack.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@jamespcole](https://github.com/jamespcole) 为通知平台贡献了一个 Slack 平台。这让你可以向任意频道发送消息。

```yaml
# Example configuration.yaml entry
notify:
  platform: slack
  api_key: ABCDEFGHJKLMNOPQRSTUVXYZ
  default_channel: "#general"
```

__Edimax 智能开关支持__
<img src='/home-assistant/images/supported_brands/edimax.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@rkabadi](https://github.com/rkabadi) 贡献了将 Edimax 智能开关集成到 Home Assistant 的支持。

```yaml
# Example configuration.yaml entry
switch:
  platform: edimax
  host: 192.168.1.32
  username: YOUR_USERNAME
  password: YOUR_PASSWORD
  name: Edimax Smart Plug
```

__RFXtrx 传感器支持__
[@danielhiversen](https://github.com/danielhiversen) 贡献了对 RFXtrx 传感器的支持。它支持在 433.92 MHz 频率范围内通信的传感器。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rfxtrx
    device: PATH_TO_DEVICE
```

你的设备的路径，例如 `/dev/serial/by-id/usb-RFXCOM_RFXtrx433_A1Y0NJGR-if00-port0`

__TEMPer 温度传感器支持__
对 Temper 温度传感器的支持由 [@rkabadi](https://github.com/rkabadi) 贡献。

```yaml
# Example configuration.yaml entry
sensor:
  platform: temper
```
