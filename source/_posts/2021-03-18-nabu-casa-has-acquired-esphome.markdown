---
layout: post
title: "Nabu Casa has acquired ESPHome"
description: "Nabu Casa has acquired ESPHome to ensure that the project can continue to flourish as a free and open source project."
date: 2021-03-18 00:00:00
date_formatted: "March 18, 2021"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Announcements
og_image: /images/blog/2021-03-18-nabu-casa-acquired-esphome/social.png
---
<img alt="Nabu Casa heart ESPHome" src="/images/blog/2021-03-18-nabu-casa-acquired-esphome/social.png" />


今天我很高兴地宣布，[ESPHome](https://esphome.io) 从现在起归入 [Nabu Casa](https://www.nabucasa.com) 旗下。ESPHome 是为 ESP8266 和 ESP32 设备编程并将其集成到 Home Assistant 中的最简单方式。它已成为 Home Assistant 生态系统中重要的一环，以至于我们希望确保该项目能够继续作为一个免费开源项目蓬勃发展。本周，Nabu Casa 达成协议，从 ESPHome 的创始人 [Otto Winter](https://github.com/ottowinter) 手中收购了 ESPHome 项目。

Otto 三年前启动了 ESPHome 项目，目的是让 ESP 设备的编程尽可能简单。使用 ESPHome，用户只需编写简单的 YAML 文件，描述哪些组件连接到 ESP 设备的哪些引脚。ESPHome 随后会将其在 Home Assistant 中呈现出来。无需额外操作，非常简单。

{% details "Example ESPHome configuration" %}

下面的 ESPHome YAML 示例将为您的 ESP 设备编程。当您将其插入后，它会把引脚 16 上的灯在 Home Assistant 中呈现出来。

```yaml
esphome:
  name: esp32_light
  platform: ESP32
  board: esp32dev

wifi:
  ssid: "MySSID"
  password: "supersecret"

api:

light:
  - platform: binary
    name: "Desk Lamp"
    output: light_output

output:
  - id: light_output
    platform: gpio
    pin: GPIO16
```

{% enddetails %}

<img alt="ESPHome logo" src="/images/sponsors/esphome.svg" class='no-shadow' />

Otto 的愿景是正确的，ESPHome 已成为人们将 ESP 设备集成到 Home Assistant 中的最简单方式。例如，[标签读取器](/blog/2020/09/15/home-assistant-tags/#standalone-tag-reader)就是基于 ESPHome 的，还有许多其他项目也是如此。

随着项目的成长，Otto 在个人生活中的责任也日益增加，直到两者无法兼顾。通过此次收购，Nabu Casa 现在拥有 Otto 代码的版权以及 GitHub、Docker 等平台上的 ESPHome 组织。Otto 已关闭他的 Patreon 账户。Otto 将退出项目管理工作。该项目将在现有 ESPHome 开发团队 [@jesserockz](https://github.com/jesserockz) 和 [@glmnet](https://github.com/glmnet) 的带领下继续作为开源项目发展。Otto 仍会留在社区中，并在时间允许的情况下协助开发工作。

我们将把从 Home Assistant 项目中获得的经验应用到 ESPHome 上，例如注重社区和易用性。如果您有任何想法，请务必在 [ESPHome discord](https://discord.gg/KhAMKrd) 中分享。

**更新**：我参加了 Home Assistant 播客，讨论了此次收购。[第 83 集值得一听。](https://hasspodcast.io/ha083/)

**关于 Nabu Casa**<br>
Nabu Casa 由 Home Assistant 的创始人创立，旨在让以隐私为中心的智能家居惠及每一个人。Nabu Casa 没有投资者，完全依靠用户通过 Home Assistant Link（前身为 Home Assistant Cloud）订阅来获得资金支持。通过 Home Assistant，Nabu Casa 已经在努力确保您家中的"大脑"达到最佳状态。而借助 ESPHome，他们将帮助您确保其他设备也同样出色。
