---
description: 关于如何在 Home Assistant 中集成希腊 OASA Telematics 的公交和无轨电车到站数据的说明。
ha_release: 0.92
ha_domain: oasa_telematics
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**OASA Telematics** {% term integration %} 集成将使用来自 [OASA Telematics](https://telematics.oasa.gr/en/) 的实时数据，为您提供雅典希腊公共交通的公交和无轨电车到站时间。

## 配置

将该 {% term integration %} 集成添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: oasa_telematics
    route_id: YOUR_ROUTE_ID
    stop_id: "YOUR_STOP_ID"
```

`route_id` 可以通过在此链接中查找您想要的线路的"LineCode"来获取：

<https://telematics.oasa.gr/api/?act=webGetLines>

然后从此链接获取"RouteCode"：

`https://telematics.oasa.gr/api/?act=webGetRoutes&p1=LINE_CODE`（将"LINE_CODE"替换为您从第一个链接复制的"LineCode"）找到您需要的线路并复制 `RouteCode` 字段。

接下来，从此链接获取 `stop_id`：

`https://telematics.oasa.gr/api/?act=webGetStops&p1=ROUTE_CODE`（将"ROUTE_CODE"替换为您从上一个链接获取的"RouteCode"）找到您需要的站点并复制 `StopID` 字段。线路必须经过该站点，传感器才能正常工作。

{% configuration %}
route_id:
  description: 公共交通线路的 id。
  required: true
  type: integer
stop_id:
  description: 公共交通站点的 id。
  required: true
  type: string
name:
  description: 此传感器的友好名称。
  required: false
  default: OASA Telematics
  type: string
{% endconfiguration %}

## 示例

关于如何使用此传感器的更详细的示例：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: oasa_telematics
    route_id: 1965
    stop_id: "090006"
```
