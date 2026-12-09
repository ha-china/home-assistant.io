---
description: 显示英国火车和公交出发信息的当前状态。
ha_release: '0.50'
ha_domain: uk_transport
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**UK Transport** {% term integration %} 集成将显示从配置的火车站或公交站到指定方向的下一班车出发前的剩余时间（以分钟为单位）。该传感器使用 [transportAPI](https://www.transportapi.com/) 查询实时出发数据，并需要开发者应用 ID 和密钥，可在[此处](https://developer.transportapi.com/)获取。[免费套餐](https://www.transportapi.com/blog/2022/08/introducing-the-home-use-plan-for-transportapi/)每天允许 30 次请求，对于每 48 分钟刷新一次的单个传感器来说已经足够。

{% note %}
可以添加更多传感器，但代价是降低刷新频率。2 个传感器可以每 2*48 = 96 分钟更新一次，依此类推。该集成会自动计算并设置此刷新率。
{% endnote %}

查询以列表形式输入，可用的两种交通模式为 `bus` 和 `train`。

火车出发传感器需要三个字符长的 `origin` 和 `destination` 车站代码，可在 [National Rail enquiries](https://www.nationalrail.co.uk/times_fares/ldb.aspx) 网站上查询（例如，`WAT` 是伦敦滑铁卢站）。可以通过在 [API 参考网页](https://developer.transportapi.com/docs?raml=https://transportapi.com/v3/raml/transportapi.raml#request_uk_train_station_station_code_live_json)中对 `/uk/train/station/{station_code}/live.json` 执行 GET 请求来检查路线的有效性。

要添加单个火车出发 {% term integration %} 集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry for a single sensor
sensor:
  - platform: uk_transport
    app_id: YOUR_APP_ID
    app_key: YOUR_APP_KEY
    queries:
      - mode: train
        origin: MAL
        destination: WAT
```

{% configuration %}
app_id:
  description: 您的应用 ID。
  required: true
  type: string
app_key:
  description: 您的应用密钥。
  required: true
  type: string
queries:
  description: 至少需要一个条目。
  required: true
  type: list
  keys:
    mode:
      description: "`bus` 或 `train` 之一。"
      required: true
      type: list
    origin:
      description: 指定三个字符长的出发站代码。
      required: true
      type: string
    destination:
      description: 指定三个字符长的到达站代码。
      required: true
      type: string
{% endconfiguration %}

传感器的属性中包含大量关于即将出发班次的信息。上面的示例创建了一个 ID 为 `sensor.next_train_to_wat` 的传感器，其属性 `next_trains` 是接下来 25 班出发列车的列表。

每班出发列车都有以下可用属性：

- `origin_name`
- `destination_name`
- `status`
- `scheduled`：（API 属性为 `aimed_departure_time`）
- `estimated`：（API 属性为 `expected_departure_time`）
- `platform`
- `operator_name`

定义请参考 [API 参考网页](https://developer.transportapi.com/docs?raml=https://transportapi.com/v3/raml/transportapi.raml##request_uk_train_station_station_code_live_json)。

可以按照此示例使用[模板传感器](/home-assistant/integrations/template)访问这些属性：

```yaml
# Example configuration.yaml entry for a template sensor to access the attributes of the next departing train.
template:
  - sensor:
    - name: Next train status
      state: >- 
        {{state_attr('sensor.next_train_to_wat', 'next_trains')[0].status}}
    - name: Next train origin
      state: >-
        {{state_attr('sensor.next_train_to_wat', 'next_trains')[0].origin_name}}
    - name: Next train estimated
      state: >- 
        {{state_attr('sensor.next_train_to_wat', 'next_trains')[0].estimated}}
    - name: Next train scheduled
      state: >-
        {{state_attr('sensor.next_train_to_wat', 'next_trains')[0].scheduled}}
    - name: Next train platform
      state: >-
        {{state_attr('sensor.next_train_to_wat', 'next_trains')[0].platform}}
```

公交传感器需要将公交站 ATCO 代码作为其 `origin`，可通过如下方式浏览 OpenStreetMap 数据找到：

1. 在 [OpenStreetMap.org](https://www.openstreetmap.org/) 上放大到您感兴趣的公交站。
2. 点击右侧的图层选择按钮。
3. 勾选“map data”图层，并等待可点击的对象加载。
4. 点击公交站节点，在左侧查看其标签。

`destination` 必须是对 `/uk/bus/stop/{atcocode}/live.json` 执行 GET 查询所返回的“direction”字段中的有效位置，如 [API 参考网页](https://developer.transportapi.com/docs?raml=https://transportapi.com/v3/raml/transportapi.raml##bus_information)所述。在 {% term "`configuration.yaml`" %} 文件中按以下条目添加公交传感器：

```yaml
# Example configuration.yaml entry for multiple sensors
sensor:
  - platform: uk_transport
    app_id: YOUR_APP_ID
    app_key: YOUR_APP_KEY
    queries:
      - mode: bus
        origin: 340000368SHE
        destination: Wantage
      - mode: train
        origin: MAL
        destination: WAT
```

以及用于查看下一班公交属性的模板传感器。

```yaml
# Example configuration.yaml entry for a template sensor to access the attributes of the next departing bus.
template:
  - sensor:
    - name: Next bus route
      state: "{{state_attr('sensor.next_bus_to_wantage', 'next_buses')[0].route}}"
    - name: Next bus direction
      state: "{{state_attr('sensor.next_bus_to_wantage', 'next_buses')[0].direction}}"
    - name: Next bus scheduled
      state: "{{state_attr('sensor.next_bus_to_wantage', 'next_buses')[0].scheduled}}"
    - name: Next bus estimated
      state: "{{state_attr('sensor.next_bus_to_wantage', 'next_buses')[0].estimated}}"
```

## 管理 API 请求

如果您希望管理 API 请求的频率（例如，在您不关心出行时禁用请求，以便在您出行时更频繁地请求更新），请在配置选项中设置一个非常长的 `scan_interval`，并使用 `homeassistant.update_entity` 动作来请求更新某个 {% term entity %} 实体，而不是等待下一次计划更新。

由 [transportAPI](https://www.transportapi.com/) 提供支持
