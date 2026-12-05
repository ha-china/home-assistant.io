---
description: 如何在 Home Assistant 中集成 Pure Energie 的说明。
ha_release: 2022.3
ha_domain: pure_energie
---

**Pure Energie** {% term integration %} 集成将 [Pure Energie Monitor](https://pure-energie.nl/kennisbank/pure-energie-meter/)
设备与 Home Assistant 集成。

Pure Energie 电表是一款产品，可让您通过串口（P1）读取智能电表的数据，例如您的能耗和电力流向。

{% note %}
Pure Energie 的产品是 Net2Grid 的白标产品，其他白标产品也可能通过 zeroconf 发现并与此集成配合使用。
{% endnote %}

{% include integrations/config_flow.md %}

### SmartBridge

读取您的能耗/发电量读数，并查看当前的电力流向。

- 电力流向（W）
- 能耗（kWh）
- 发电量（kWh）
