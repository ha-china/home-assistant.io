---
description: 将新南威尔士州（NSW）加油站油价集成到 Home Assistant 的说明。
ha_release: 0.72
ha_domain: nsw_fuel_station
---

**NSW Fuel Station Price** {% term integration %} 集成使用 [NSW Fuel Check App](https://www.fuelcheck.nsw.gov.au/app) 的数据作为当前燃油价格数据的来源。

## 设置

要获取新南威尔士州任意加油站的站点 ID，你需要：

- 访问 [Fuel Check App](https://www.fuelcheck.nsw.gov.au/app)。
- 打开浏览器的开发者控制台（对于 Chrome，点击 View -> Developer -> Developer Tools）。在开发者控制台中点击 "Network" 标签页。
- 在 Fuel Check App 中，搜索你的邮编或点击 "Fuel Near Me"。
- 在开发者控制台中，你应该能看到一个对 `/FuelCheckApp/v1/fuel/prices/bylocation` 的请求。打开该请求并预览响应。找到你想要添加的加油站，记下 `ServiceStationID` 字段。

或者：

- 选择你想要查找 ID 的加油站。
- 选择 "Report this Station"。
- 在新打开页面的 URL 中，找到 `serviceStationId`。

## 配置

要将新南威尔士州加油站油价传感器添加到你的安装中，请在你的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
sensor:
  - platform: nsw_fuel_station
    station_id: 291
```

要跟踪多个加油站，请为每个加油站添加一个单独的 `nsw_fuel_station` 条目。你还可以为每个加油站指定多种燃油类型。以下示例为四个加油站分别请求六种燃油类型。只有当某个加油站和燃油类型的价格数据可用时，才会创建传感器。

此示例中的加油站 ID 仅供参考。请按照上述步骤，将其替换为你想要监控的加油站的 ID。

```yaml
sensor:
  - platform: nsw_fuel_station
    station_id: 2069
    fuel_types:
      - "E10"
      - "U91"
      - "P95"
      - "P98"
      - "DL"
      - "PDL"
  - platform: nsw_fuel_station
    station_id: 101
    fuel_types:
      - "E10"
      - "U91"
      - "P95"
      - "P98"
      - "DL"
      - "PDL"
  - platform: nsw_fuel_station
    station_id: 1539
    fuel_types:
      - "E10"
      - "U91"
      - "P95"
      - "P98"
      - "DL"
      - "PDL"
  - platform: nsw_fuel_station
    station_id: 20246
    fuel_types:
      - "E10"
      - "U91"
      - "P95"
      - "P98"
      - "DL"
      - "PDL"
```

{% configuration %}
station_id:
  description: 要跟踪的加油站 ID
  required: true
  type: string
fuel_types:
  description: 要为该加油站跟踪的燃油类型列表。必须是 `["E10", "U91", "E85", "P95", "P98", "DL", "PDL", "B20", "LPG", "CNG", "EV"]` 之一。燃油类型的说明可在[这里](https://www.fuelcheck.nsw.gov.au/App/Home/FuelTypes)找到。
  required: false
  default: "`['E10', 'U91']`"
  type: list
{% endconfiguration %}
