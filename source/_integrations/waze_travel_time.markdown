---
description: 关于如何将 Waze Travel Time 添加到 Home Assistant 的说明。
ha_release: 0.67
ha_domain: waze_travel_time
---

**Waze Travel Time** {% term integration %} 提供 [Waze](https://www.waze.com/) 的行程时间。

{% include integrations/config_flow.md %}

注意事项：

- 如果未指定单位系统，该 {% term integration %} 将使用您的 Home Assistant 实例中配置的单位系统。
- **起点**和**目的地**可以是地址，也可以是位置的 GPS 坐标。对于坐标，请使用以下格式：`52.5200, 13.4050`。请确保坐标之间用逗号分隔，且不得包含字母。您也可以输入一个实体 ID，其状态中包含此信息；或者输入一个带有纬度和经度属性的实体 ID（例如 `device_tracker`、`person` 或 `zone` 实体，如 `zone.home`）；还可以输入地理区域的友好名称（区分大小写，例如 `Home`）。
- `incl_filter`/`excl_filter` 允许您强制该 {% term integration %} 在计算行程时间时使用某条特定路线或避开某条特定路线。这些输入必须与街道名称完全匹配，包括大小写、空格和特殊字符。请使用 [`waze_travel_time.get_travel_times`](/home-assistant/actions/waze_travel_time.get_travel_times/) 动作来获取每条路线的准确街道名称。
- 使用 `Avoid Toll Roads?`、`Avoid Subscription Roads?` 和 `Avoid Ferries?` 选项时，请注意，如果 Waze 假定您持有有效的通行券/订阅，它有时仍会将您引导至收费公路或渡轮。默认情况下，Waze 会将您引导至需要订阅的道路。因此，最好同时设置 `Avoid Toll Roads?` 和 `Avoid Subscription Roads?`，或在需要时设置 `Avoid Ferries?`，并进行试验以确保达到预期效果。
- 当**起点**或**目的地**是地址时，Waze 会将其解析为坐标。如果该地址匹配多个位置，Waze 会选择距离 `base_coordinates` 最近的结果。默认情况下，这是您的家庭位置。
- 默认情况下，Waze 每五分钟轮询一次行程时间。有关如何使用自定义间隔进行轮询，请参见下文。

{% include integrations/actions.md %}

## 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

## 使用动态目的地的示例

通过使用灵活的选项将传感器值设置为 `Destination`，您可以设置一个 Waze {% term integration %}，按需计算到多个可选位置的行程时间。

在以下示例中，`Input Select` 被转换为一个地址，用于修改从 `device_tracker.myphone` 位置出发的 Waze 路线计算的目的地。由于 Waze 数据获取存在间隔，该值需要几分钟才能更新。

```yaml
input_select:
  destination:
    name: destination
    options:
      - Home
      - Work
      - Parents

template:
  - sensor:
     - name: "Destination address"
       state: >-
          {%- if is_state("input_select.destination", "Home")  -%}
            725 5th Ave, New York, NY 10022, USA
          {%- elif is_state("input_select.destination", "Work")  -%}
            767 5th Ave, New York, NY 10153, USA
          {%- elif is_state("input_select.destination", "Parents")  -%}
            178 Broadway, Brooklyn, NY 11211, USA
          {%- else -%}
            Unknown
          {%- endif %}

```

### 支持的各种配置

#### 从实体到实体的追踪

在此示例中，我们使用一个 device_tracker 实体 ID 作为起点，并使用上面创建的传感器作为目的地。

  - Name: "Me to some destination"
  - Origin: `device_tracker.myphone`
  - Destination: `sensor.dest_address`
  - Region: "US"

#### 从实体到地理区域友好名称的追踪

在此示例中，我们使用一个地理区域的实体 ID 作为起点，并使用一个地理区域的友好名称作为目的地。

  - Name: "Home to Eddie's house"
  - Origin: `zone.home`
  - Destination: "Eddies House"
  - Region: "US"

#### 使用英制单位的实体追踪

  - Name: "Somewhere in New York"
  - Origin: `person.paulus`
  - Destination: "725 5th Ave, New York, NY 10022, USA"
  - Region: "US"
  - Units: "imperial"
  - Vehicle Type: "motorcycle"

#### 避开收费公路和订阅道路

  - Name: "Westerscheldetunnel"
  - Origin: "51.330436, 3.802043"
  - Destination: "51.445677, 3.749929"
  - Region: "EU"
  - Avoid Toll Roads: `True`
  - Avoid Subscription Roads: `True`

## 在 iFrame 中使用实时地图

如果您计划在仪表盘中使用 [Waze 实时地图](https://developers.google.com/waze/iframe/)（[iframe](/home-assistant/dashboards/iframe/)），请使用
[https://embed.waze.com/iframe](https://embed.waze.com/iframe)，而不要使用实时地图的 URL 本身。
