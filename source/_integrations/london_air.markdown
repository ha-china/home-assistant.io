---
description: 按区域和污染物类型显示伦敦空气质量的当前状态。
ha_release: 0.52
ha_domain: london_air
---

**London Air** {% term integration %} 集成会查询由帝国理工学院提供的[伦敦空气质量数据源](https://api.erg.ic.ac.uk/AirQuality/Hourly/MonitoringIndex/GroupName=London/Json)。系统会为您选择的每个伦敦行政区添加一个传感器。每个传感器的状态即为该行政区的整体空气质量。可以选择所有伦敦行政区，但并非所有行政区都有可用数据，而且哪些行政区有数据也可能随时间变化。

一个行政区可以在其境内不同地理位置拥有多个监测站点，每个站点最多可监测六种不同的污染物。这些污染物包括一氧化碳（CO）、二氧化氮（NO2）、臭氧（O3）、二氧化硫（SO2）以及 PM2.5 和 PM10 颗粒物，具体描述见 [API 文档](https://api.erg.ic.ac.uk/AirQuality/Information/Species/Json)。每个站点的 `latitude` 和 `longitude` 可以通过传感器的 `data` 属性访问，该站点监测的污染物详情也是如此。传感器的 `sites` 属性显示该传感器覆盖了多少个监测站点。传感器的 `updated` 属性标明数据最后一次发布的时间。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Locations:
  description: "要追踪的伦敦行政区。默认选择所有行政区。"
{% endconfiguration_basic %}

## 数据更新

**London Air** 集成每 30 分钟轮询一次数据源。该数据源每小时更新一次，但更新时间可能会有所变化。

## 传感器属性

要查看传感器 `data` 属性中的可用数据，请使用 {% my tools_template title="**Settings** > **Tools** > **Template**" %}。`data` 包含一个受监测站点的列表，监测站点的数量由 `sites` 属性给出。如果某个传感器有四个站点，可以使用 `data[3]` 通过索引站点列表来访问第四个站点。每个站点是一个包含多个字段的字典，其中包括该站点的 `latitude` 和 `longitude`、`pollutants_status`、`site_code`、`site_name` 和 `site_type`。字段 `number_of_pollutants` 标明监测了多少种污染物（最多六种），字段 `pollutants` 返回一个包含每种污染物数据的列表。要访问站点零的列表中的第一种污染物，请使用 `attributes.data[0].pollutants[0]`。`pollutants` 中的每个条目都是一个字典，包含污染物的 `code`、`description`、`index`、`quality` 以及 `summary` 字段。然后可以添加[模板传感器](/home-assistant/integrations/template)来显示这些属性，例如：

```yaml
# Example template sensors
template:
  - sensor:
    - name: "Updated"
      state: "{{ state_attr('sensor.merton', 'updated') }}"
    - name: "Merton PM10"
      state: >
        {{ state_attr('sensor.merton', 'data')[0].pollutants
           | selectattr('code', 'eq', 'PM10')
           | map(attribute='summary')
           | first }}
    - name: "Westminster NO2"
      state: >
        {{ state_attr('sensor.westminster', 'data')[0].pollutants
           | selectattr('code', 'eq', 'NO2')
           | map(attribute='summary')
           | first }}
```
