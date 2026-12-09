---
title: "0.7：更好的 UI 与改进的分发"
description: "Home Assistant 获得了版本号并焕然一新。"
date: 2015-08-31 14:12 -0700
date_formatted: "August 31, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/screenshots/ui2015.png
---

随着 Home Assistant 获得越来越多的用户，我们开始感受到没有合适发布机制带来的痛苦。我们当时没有版本编号，并且要求用户使用 Git 检出源代码才能开始使用。除此之外，随着我们支持的设备数量不断增加，所使用的依赖项数量也在增加。这就是为什么我们决定改变运作方式。从现在开始：

- 每个版本都将有一个版本号，从 0.7 版开始。之所以选择这个版本号，是因为它表明我们已经存在了一段时间，但还不认为自己完全稳定。
- 每个版本都会推送到 PyPi。这将是唯一受支持的分发方式。
- 安装后，Home Assistant 可作为命令行工具 `hass` 使用。
- 默认配置位置已从当前工作目录中的 `config` 移至 `~/.homeassistant`（Windows 上为 `%APPDATA%/.homeassistant`）。
- 组件和平台的依赖项不再安装到当前 Python 环境中（无论是否为虚拟环境），而是安装到 `<config-dir>/lib`。

特别感谢 [Ryan Kraus](https://github.com/rmkraus) 让这一切成为可能。请务必阅读[完整博客文章][self]，了解如何迁移现有设置的详细信息。

[self]: /blog/2015/08/31/version-7-revamped-ui-and-improved-distribution/#read-more

而在 Ryan 修复分发问题的同时，我一直努力为 Home Assistant 进行改头换面。我们看起来已经相当不错，但对于拥有许多设备的用户来说，缺少合适的组织方式。新 UI 不再为每个实体提供一张卡片，而是按组和域（domain）提供卡片。[演示](/home-assistant/demo/) 已更新，所以去试用一下吧。

<p class='img'>
  <a href='/home-assistant/demo/'>
    <img src='/home-assistant/images/screenshots/ui2015.png' />
  </a>
  新 UI 的截图
</p>

<!--more-->

## 迁移到 0.7 版本

在本示例中，假设我们在 `/home/paulus/home-assistant` 中有一个旧的 Home Assistant 安装。

如果你希望将现有配置迁移为默认配置：

```bash
cp -r /home/paulus/home-assistant ~/.homeassistant
```

如果你想将配置放在其他位置，例如 `/home/paulus/home-assistant-config`，则需要在启动时让 Home Assistant 指向这个配置文件夹：

```bash
hass --config /home/paulus/home-assistant-config
```

## 新平台

最后但同样重要的是：新平台！

__MQTT 传感器和开关__
<img src='/home-assistant/images/supported_brands/mqtt.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@sfam](https://github.com/sfam) 为我们带来了另外两个 MQTT 平台，以扩展我们与 MQTTT 的集成：[sensor][mqtt-sensor] 和 [switch][mqtt-switch]。两个平台都要求 MQTT 组件连接到代理（broker）。

[mqtt-sensor]: /integrations/sensor.mqtt/
[mqtt-switch]: /integrations/switch.mqtt/

```yaml
# Example configuration.yaml entry
sensor:
  platform: mqtt
  name: "MQTT Sensor"
  state_topic: "home/bedroom/temperature"
  unit_of_measurement: "°C"

switch:
  platform: mqtt
  name: "Bedroom Switch"
  state_topic: "home/bedroom/switch1"
  command_topic: "home/bedroom/switch1/set"
  payload_on: "ON"
  payload_off: "OFF"
  optimistic: false
```

__Actiontec MI424WR Verizon FIOS 无线路由器__
<img src='/home-assistant/images/supported_brands/actiontec.png' style='border:none; box-shadow: none; float: right;' height='50' /> [Nolan](https://github.com/nkgilley) 贡献了对 Actiontec 无线路由器的支持。

```yaml
# Example configuration.yaml entry
device_tracker:
  platform: actiontec
  host: YOUR_ROUTER_IP
  username: YOUR_ADMIN_USERNAME
  password: YOUR_ADMIN_PASSWORD
```

__DHT 温度和湿度传感器__
@MakeMeASandwich 贡献了对 DHT 温度和湿度传感器的支持。它允许你从 DHT11、DHT22 或 AM2302 设备获取当前温度和湿度。

```yaml
# Example configuration.yaml entry
sensor:
  platform: dht
  sensor: DHT22
  pin: 23
  monitored_conditions:
    - temperature
    - humidity
```

__Aruba 设备追踪器__
[Michael Arnauts](https://github.com/michaelarnauts) 贡献了对 Aruba 无线路由器的支持，用于存在检测。

```yaml
# Example configuration.yaml entry
device_tracker:
  platform: aruba
  host: YOUR_ACCESS_POINT_IP
  username: YOUR_ADMIN_USERNAME
  password: YOUR_ADMIN_PASSWORD
```
