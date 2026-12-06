---
description: 关于如何在 Home Assistant 中配置 Zeversolar 集成的说明
ha_release: 2023.2
ha_domain: zeversolar
---

**Zeversolar** {% term integration %} 使用设备的本地 IP 来获取信息，例如当前功率和今日总发电量。
此 {% term integration %} 允许您收集并保存数据，为您的 Zeversolar 发电情况提供历史概览。

## 前提条件

您需要一台已连接到太阳能电池板和 Wi-Fi 的 Zeversolar 逆变器。此外，您还需要获取 Zeversolar 的 IP 地址。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "Zeversolar 逆变器的主机名或 IP 地址。"
{% endconfiguration_basic %}

## 传感器类型

配置完成后，该 {% term integration %} 将为每台已配置的逆变器创建两个传感器：

- 今日发电量，单位为 `kWh`（千瓦时）
- 当前功率，单位为 `W`（瓦特）

## 数据更新

该集成 {% term polling polls %} 每分钟轮询一次逆变器。
