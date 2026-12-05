---
description: 在 Home Assistant 中集成瑞士水域水文数据的说明。
ha_release: 0.22
ha_domain: swiss_hydrological_data
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Swiss Hydrological Data** {% term integration %} 集成将向您显示瑞士河流和湖泊的详细信息（温度、水位和流量）。

## 设置

[站点概览](https://www.hydrodaten.admin.ch/en/stations-and-data.html) 包含所有可用测量点的列表，可帮助您确定配置所需的站点 ID。

## 配置

要启用此 {% term integration %} 集成，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: swiss_hydrological_data
    station: STATION_ID
    monitored_conditions:
      - temperature
      - level
      - discharge
```

{% configuration %}
station:
  description: 测量点的 ID。
  required: true
  type: string
monitored_conditions:
  description: 您要使用的测量列表。可用值为 `temperature`、`level` 或 `discharge`。
  required: false
  type: list
  default: temperature
{% endconfiguration %}

传感器会通过其属性为所有可用条件公开额外的值：

- `max-24h`：过去 24 小时内的最大测量值。
- `mean-24h`：过去 24 小时内的平均测量值。
- `min-24h`：过去 24 小时内的最小测量值。
- `station_update`：Home Assistant 中的传感器更新与来自站点的更新之间存在时间间隔。如果您要基于水体的流量构建自动化，请包含这些信息。

{% note %}
由于数据来源的原因，传感器显示的不是最新测量值，而是上一小时的测量值。某些站点也不提供某些测量的数据。
{% endnote %}

水文测量数据来自[瑞士联邦环境办公室（Bundesamt für Umwelt - Abt. Hydrologie）](https://www.hydrodaten.admin.ch/)，每 10 分钟更新一次。
