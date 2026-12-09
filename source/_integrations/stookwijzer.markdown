---
description: 在 Home Assistant 中使用 Stookwijzer 数据的说明
ha_release: 2023.2
ha_domain: stookwijzer
---

**Stookwijzer** {% term integration %} 集成会查询 [Atlas Leefomgeving Stookwijzer](https://www.atlasleefomgeving.nl/stookwijzer) API 以获取风速和空气质量指数。基于这些数值，Stookwijzer 会建议人们不要燃烧托盘或木柴，或使用烧烤架。这有助于防止该地区的人们出现健康问题。

状态可以提供三种不同级别的建议：

- **黄色预警（Code Yellow）**：请注意：燃烧木柴会造成不适和空气污染。
- **橙色预警（Code Orange）**：建议现在不要燃烧木柴。
- **红色预警（Code Red）**：现在不要燃烧木柴。

此外，还提供多种传感器实体：

- **风速（Windspeed）**：包含所选位置当前风速的传感器。
- **空气质量指数（Air Quality Index）**：包含所选位置空气质量指数的传感器。

该集成还提供一个图像实体：

- **地图（Map）**：显示所选位置周围当前 Stookwijzer 建议区域的地图，并带有建议代码图例。此实体默认处于禁用状态。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Location:
  description: "您想要获取 Stookwijzer 信息的位置。在地图上选择它。默认为您 Home Assistant 的家庭位置。"
{% endconfiguration_basic %}

{% include integrations/actions.md %}

## 示例

{% details "使用 get_forecast 的模板传感器示例" %}

包含从现在起 6 小时和 12 小时 Stookwijzer 预报的模板传感器示例。

```yaml
template:
  - trigger:
      - trigger: time_pattern
        hours: /1
    action:
      - action: stookwijzer.get_forecast
        data:
          config_entry_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        response_variable: advice_forecast
    sensor:
      - name: Stookwijzer forecast 6 hours
        unique_id: stookwijzer_forecast_6_hours
        state: "{{ advice_forecast['forecast'][0]['advice'] }}"
        attributes:
          final: "{{ advice_forecast['forecast'][0]['final'] }}"
          timestamp: "{{ advice_forecast['forecast'][0]['datetime'] }}"
      - name: Stookwijzer forecast 12 hours
        unique_id: stookwijzer_forecast_12_hours
        state: "{{ advice_forecast['forecast'][1]['advice'] }}"
        attributes:
          final: "{{ advice_forecast['forecast'][1]['final'] }}"
          timestamp: "{{ advice_forecast['forecast'][1]['datetime'] }}"
```

{% enddetails %}

## 数据更新

该集成每小时{% term polling "polling 轮询" %}一次 Stookwijzer API。**获取预报（Get forecast）**动作在每次运行时都会从 API 获取预报。

## 移除集成

此集成遵循标准的集成移除流程。无需执行额外步骤。

{% include integrations/remove_device_service.md %}
