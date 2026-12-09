---
title: "警报、Sonos 和 iTunes 现已支持"
description: "Home Assistant 0.7.3 已发布，新增对 Sonos、iTunes 的支持以及改进的 。"
date: 2015-09-19 21:47:00 0000
date_formatted: "September 19, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

就好像有人打开了一罐全是靠谱开发者的罐头，然后倒在了我们的[聊天频道](https://discord.gg/home-assistant)上，因为那里爆发了精彩的对话和扎实的贡献。0.7.3 版本的重点包括：Sonos、iTunes、警报（Alarm）组件以及自动化升级。

更详细的发布说明请见 [GitHub](https://github.com/home-assistant/home-assistant/releases/tag/0.7.3)。

_迁移说明：`scheduler` 组件已被移除，由 `automation` 组件取代。_

__Sonos__
<img src='/home-assistant/images/supported_brands/sonos.png' style='border:none; box-shadow: none; float: right;' height='50' /> Sonos 支持由 [@rhooper](https://github.com/rhooper) 和 [@SEJeff](https://github.com/SEJeff) 添加。Home Assistant 现在能够自动检测你网络中的 Sonos 设备并为你完成设置。它允许你控制 Sonos 上正在播放的音乐并调节音量。

__iTunes 和 AirPlay 扬声器__
<img src='/home-assistant/images/supported_brands/itunes.png' style='border:none; box-shadow: none; float: right;' height='50' /> [@maddox](https://github.com/maddox) 贡献了对控制 iTunes 和 AirPlay 扬声器的支持。要使其正常工作，你需要在你的 Mac 上运行 [itunes-api](https://github.com/maddox/itunes-api) 作为中间件。

```yaml
# Example configuration.yaml entry
media_player:
  platform: itunes
  name: iTunes
  host: http://192.168.1.50
  port: 8181
```

<!--more-->

__自动化__
自动化功能得到了大量改进。它现在支持条件、多个触发器以及新类型的触发器。上手使用的最佳方式是前往新的[自动化入门](/home-assistant/getting-started/automation/)页面。

```yaml
# Example of entry in configuration.yaml
automation:
  alias: "Light on in the evening"
  trigger:
    - platform: sun
      event: sunset
      offset: "-01:00:00"
    - platform: state
      entity_id: all
      state: home
  condition:
    - platform: state
      entity_id: all
      state: home
    - platform: time
      after: "16:00:00"
      before: "23:00:00"
  action:
    service: homeassistant.turn_on
    target:
      entity_id: group.living_room
```

__Verisure 警报__
<img src='/home-assistant/images/supported_brands/verisure.png' style='border:none; box-shadow: none; float: right;' height='50' /> 得益于 [@persandstrom](https://github.com/persandstrom) 添加的支持，我们现在支持在 Home Assistant 中布防和撤防你的 Verisure 警报。
