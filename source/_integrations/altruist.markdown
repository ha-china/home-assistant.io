---
description: 如何在 Home Assistant 中设置 Altruist 传感器的说明。
ha_release: 2025.7
ha_domain: altruist
---

**Altruist** {% term integration %} 将 Home Assistant 连接到[空气质量传感器“Altruist”](https://robonomics.network/devices/altruist/)——一款专为去中心化环境监测设计的设备。它通过 HTTP 从传感器采集噪声、粉尘和温度数据，并使其在 Home Assistant 中作为本地可用的实体提供。

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP 地址:
  description: "你的 Altruist 设备的本地 IP 地址。"
{% endconfiguration_basic %}

## 可用传感器

该集成将从每个设备获取数据。支持以下传感器：

- 湿度
- 温度
- 大气压力
- PM2.5 密度
- PM10 密度
- 环境噪声水平
- 二氧化碳（CO2）水平
- 总挥发性有机化合物（TVOC）
- 环境辐射水平
- Wi-Fi 信号强度

## 数据更新

该集成每 15 秒对 Altruist 传感器进行一次 {% term polling polls %}。

## 移除集成

该集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
