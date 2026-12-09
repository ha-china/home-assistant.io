---
description: 将 Sense 集成到 Home Assistant 中的说明。
ha_release: 0.82
ha_domain: sense
---

将您的 [Sense](https://sense.com) 电表信息集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器
- 传感器

{% include integrations/config_flow.md %}

## 传感器

系统会为用电量和发电量添加传感器：

- 实时传感器：每 60 秒更新一次。
  - 用电量：当前实际用电功率（瓦特）。
  - 发电量：当前实际发电功率（瓦特）。
- 趋势传感器：提供每日、每周、每月和每年尺度的数据。每 5 分钟更新一次。
  - 用电量：用电量（kWh）。
  - 发电量：发电量（kWh）。
  - 输出电网：输出到电网的电量（kWh）。
  - 输入电网：从电网输入的电量（kWh）。
  - 净发电量：衡量太阳能总发电量与用电量的对比。
  - 净发电量百分比：以百分比表示的净发电量。
  - 太阳能供电百分比：直接由太阳能供电的用电量百分比。

系统会为您的 Sense 监视器检测到的每个设备创建二进制传感器，以显示其电源状态。

系统会为您的 Sense 监视器检测到的每个设备创建传感器，以显示其用电功率（瓦特）。

{% note %}
[Emulated Kasa](/home-assistant/integrations/emulated_kasa) 集成可通过模拟 TP-Link Kasa 智能插座，将 Home Assistant 中的设备暴露给 Sense Monitor。
{% endnote %}
