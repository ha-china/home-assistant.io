---
description: 在 Home Assistant 中集成 Transport NSW（澳大利亚）时刻表数据的说明。
ha_release: 0.81
ha_domain: transport_nsw
---

**Transport NSW** {% term integration %} 集成可以显示从 Transport NSW 车站出发的下一班公交、火车、轻轨或渡轮的等待时间。

## Setup

前提条件是需要一个来自 [Transport NSW](https://opendata.transport.nsw.gov.au/) 的免费 API 密钥。您需要注册一个账户，然后创建一个新的应用程序。您需要将“Trip Planner APIs”添加到您的应用程序中。Transport NSW 提供了[相关操作说明](https://opendata.transport.nsw.gov.au/developers/userguide)。

要查找您的车站 ID，请使用 [Transport NSW 车站查找器](https://transportnsw.info/stop#/)搜索您的车站。URL 中将包含以数字表示的车站 ID。

您也可以尝试打开 Google 地图并点击任意公交/火车/渡轮站点。弹出的窗口会在车站名称下方显示车站 ID。对于火车站，获取某个站台车站 ID 的最简单方法是通过 [Transport NSW Info](https://transportnsw.info/)。

默认情况下，传感器会获取从某个车站 ID 出发的下一种交通方式。

## Configuration

要启用该传感器，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: transport_nsw
    stop_id: "200024"
    api_key: "YOUR API KEY"
```

{% configuration %}
api_key:
  description: 您的 Open Data Transport NSW API 密钥。
  required: true
  type: string
stop_id:
  description: 要获取信息的车站 ID。
  required: true
  type: string
route:
  description: 按车站的公交线路过滤。这与公交路线编号相同，例如 `83`。
  required: false
  type: string
destination:
  description: 对于渡轮或火车站，可用于过滤传感器的目的地，例如 `Circular Quay`。
  required: false
  type: string
name:
  description: 此传感器的友好名称。
  required: false
  type: string
{% endconfiguration %}

公开信息由 [Transport NSW](https://opendata.transport.nsw.gov.au/) 提供。

## Examples

更多公交或渡轮的配置示例。

```yaml
# Example bus route configuration.yaml entry
sensor:
  - platform: transport_nsw
    name: "Bus"
    stop_id: "209516"
    route:  '199'
    api_key: "YOUR API KEY"
```

```yaml
# Example ferry configuration.yaml entry
sensor:
  - platform: transport_nsw
    name: "Ferry"
    stop_id: "10102008"
    destination: "Circular Quay"
    api_key: "YOUR API KEY"
```

如果在未来 24 小时内未找到任何车站事件，传感器将返回 n/a。使用 `template` 传感器可以帮助构建更有意义的字符串。

```yaml
# Sample template sensor
template:
  - sensor:
    - name: "Bus monitor 199"
      state: >-
        {% if is_state_attr('sensor.bus', 'due', 'n/a') %}
          No schedule found
        {% else %}
          {{ state_attr('sensor.bus', 'route') }} in {{ state_attr('sensor.bus', 'due') }}m ({{ state_attr('sensor.bus', 'delay') }})
        {% endif %}
```
