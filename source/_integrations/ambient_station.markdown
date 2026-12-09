---
description: 如何在 Home Assistant 中集成 Ambient Weather 气象站。
ha_release: 0.85
ha_domain: ambient_station
---

**Ambient Weather Station** {% term integration %} 通过 [Ambient Weather](https://ambientweather.net) 的个人气象站获取本地天气信息。

## 前提条件

使用此 {% term integration %} 需要 Application Key 和 API Key。要生成这两者，只需使用 [你的 Ambient Weather 仪表板](https://dashboard.ambientweather.net) 的个人资料部分。

{% include integrations/config_flow.md %}

## 本地 API 选项

此集成通过 Ambient Weather Cloud 与 Ambient Weather PWS 设备通信。希望使用本地选项的用户可以在 `ambient_weather` 模式下使用 [`ecowitt2mqtt`](https://github.com/bachya/ecowitt2mqtt#input-data-formats)（它支持 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery)）。

另一种选择是探索 [Ecowitt](https://www.ecowitt.com) 系列设备，它们支持内置的 [Ecowitt](/home-assistant/integrations/ecowitt/) 集成。
