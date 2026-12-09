---
description: 将莱茵-美因地区公共交通的发车时间集成到 Home Assistant 的说明。
ha_release: 0.76
ha_domain: rmvtransport
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**RMV** {% term integration %} 集成将为您提供莱茵-美因地区公共交通网络中，最近车站或站点下一班公交、有轨电车、地铁或火车的发车时间。线路号和目的地等更多详细信息会显示在属性中。

## 设置

访问 [RMV OpenData 网站](https://opendata.rmv.de)以查找有效的车站 ID 列表。您需要使用 "HAFAS_ID"。

## 配置

要启用此 {% term integration %} 集成，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rmvtransport
    next_departure:
     - station: STATION_OR_STOP_ID
```

{% configuration %}
timeout:
  description: 指定 API 调用的超时时间。
  required: false
  default: 10
  type: integer
next_departure:
  description: 一个或多个发车传感器。
  required: true
  type: list
  keys:
    name:
      description: 在前端使用的名称。
      required: false
      default: 默认为车站名称。
      type: string
    station:
      description: "站点或车站的 ID，例如 `3000010`。"
      required: true
      type: string
    destinations:
      description: "一个或多个终点站名称，例如 'Frankfurt (Main) Hauptbahnhof' 或 ['Frankfurt (Main) Hauptbahnhof','Frankfurt (Main) Stadion']。这可用于仅考虑特定的行驶方向。"
      required: false
      type: [string]
    direction:
      description: "站点或车站的 ID，例如 `3000912`。这可用于仅考虑特定的行驶方向。"
      required: false
      type: [string]
    lines:
      description: "一个或多个线路号，例如 `'S8'` 或 `['S8', 'RB33', '41']`"
      required: false
      type: [string, integer]
    products:
      description: "一种或多种交通方式 `['U-Bahn', 'Tram', 'Bus', 'S', 'RB', 'RE', 'EC', 'IC', 'ICE']`。"
      required: false
      default: ['U-Bahn', 'Tram', 'Bus', 'S', 'RB', 'RE', 'EC', 'IC', 'ICE']
      type: [string]
    time_offset:
      description: 不显示在此分钟数内即将发车的班次。如果您距离站点有几分钟的路程，这会很有用。
      required: false
      default: 0
      type: integer
    max_journeys:
      description: 指定行程的最大数量。
      required: false
      default: 5
      type: integer
{% endconfiguration %}

## 示例

### 完整配置

下面的示例展示了包含三个传感器的完整配置，演示了各种配置选项。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: rmvtransport
    scan_interval: 120
    timeout: 10
    next_departure:
      - station: 3000010
        time_offset: 5
        destinations:
          - 'Frankfurt (Main) Flughafen Regionalbahnhof'
          - 'Frankfurt (Main) Stadion'
        products:
          - 'RB'
          - 'RE'
          - 'Bus'
          - 'S'
      - station: 3006907
        products: "Bus"
        destinations: ['Wiesbaden Dernsches Gelände', 'Mainz Hauptbahnhof']
        name: Destination
      - station: 3006904
        lines: "S8"
        max_journeys: 5
        products: "S"
      - station: 3001830
        time_offset: 15
        direction: 3000010
```

第一个传感器将返回从法兰克福火车总站（Frankfurt Hauptbahnhof）到法兰克福机场或体育场、且至少 5 分钟后发车的 S-Bahn、公交、RB 和 RE 列车班次。

第二个传感器返回从威斯巴登火车总站（Wiesbaden Hauptbahnhof）开往 Dernsches Gelände 和美因茨火车总站（Mainz Hauptbahnhof）的公交班次。要获取第二班车的发车时间，您可以使用 [`state_attr`](/home-assistant/template-functions/state_attr/) 函数：`state_attr('sensor.ENTITY_NAME', 'departures')[1].time`。

第三个传感器返回美因茨火车总站所有 S8 线的 S-Bahn 列车。

第四个传感器返回从 Niederrad Bahnhof 开往或途经法兰克福火车总站的所有班次。
