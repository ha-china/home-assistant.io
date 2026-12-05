---
description: 将慕尼黑公共交通的发车时间集成到 Home Assistant 的说明。
ha_release: 0.42
ha_domain: mvglive
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MVG** {% term integration %} 集成可以为您提供慕尼黑公共交通网络中下一班公交、有轨电车、地铁或火车在最近车站或站点的发车时间。线路号和目的地等更多详细信息会显示在属性中。

## 配置

要启用此 {% term integration %} 集成，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: mvglive
    nextdeparture:
     - station: STATION_OR_STOP_NAME
```

{% configuration %}
station:
  description: 站点或车站的名称。请访问 [MVG live 网站](https://www.mvg.de/meinhalt.html) 查找有效名称。请注意，并非所有感兴趣的数据都可用（例如 Haar 的公交发车时间）。
  required: true
  type: string
destinations:
  description: 一个或多个终点站名称，例如 'Feldmoching' 或 ['Feldmoching','Harthof']。可用于仅考虑特定的行驶方向。
  required: false
  type: list
directions:
  description: "按发车方向过滤。对于有轨电车（Tram）、公交（Bus）、SEV 和城铁（S-Bahn），方向 = 目的地。对于地铁（U-Bahn）列车，方向更为笼统。对于 U1、U2、U3 和 U6，direction='1' 表示南行列车，direction='2' 表示北行列车。对于 U4 和 U5，direction='1' 表示东行列车，direction='2' 表示西行列车。例如，设置 directions: '1' 可用于获取 Scheidplatz 所有南行的列车。"
  required: false
  type: list
lines:
  description: 一个或多个线路号，例如 'U2' 或 ['U2','U8','N41']。
  required: false
  type: list
products:
  description: 一种或多种交通方式。
  required: false
  default: 全部 5 种模式 ['U-Bahn', 'Tram', 'Bus', 'S-Bahn', 'Nachteule']
  type: list
timeoffset:
  description: 不显示在此分钟数内即将发车的班次。如果您距离站点有几分钟的路程，此选项会很有用。
  required: false
  default: 0
  type: integer
number:
  description: 将发车列表存储在 "departures" 属性中。如果将此参数设置为 3，则会存储接下来的三班发车信息。
  required: false
  default: 1
  type: integer
name:
  description: 您可以自定义传感器的名称，默认为站点名称。
  required: false
  type: string
{% endconfiguration %}

## 示例

### 完整配置

下面的示例展示了一个包含三个传感器的完整配置，展示了各种配置选项。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: mvglive
    nextdeparture:
     - station: Hauptbahnhof
       name: Hbf
       destinations: ['München Flughafen Terminal','Markt Schwaben']
       products: "S-Bahn"
       timeoffset: 2
     - station: Sendlinger Tor
       lines: ['U2','U8']
       number: 5
     - station: Scheidplatz
       products: ['U-Bahn']
       directions: "1"
```

第一个传感器将返回至少 2 分钟后发车、前往慕尼黑机场（Munich Airport）或 Markt Schwaben 的城铁（S-Bahn）班次。
第二个传感器返回从 Sendlinger Tor 发出的 U2 和 U8 班次，并在属性中总共存储 5 条发车信息。要获取第二班车的发车时间，可以使用 state_attr('sensor.ENTITY_NAME', 'departures')[1].time。
第三个传感器返回从 Scheidplatz 发出的所有南行地铁（U-Bahn）列车。
