---
description: 有关如何将 HERE travel time 添加到 Home Assistant 的说明。
ha_release: '0.100'
ha_domain: here_travel_time
---

**HERE Travel Time** {% term integration %}（集成）通过 [HERE Routing API](https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/README.html) 提供行程时间。

## 设置

您需要按照 [API Developer Guide](https://www.here.com/docs/bundle/routing-api-developer-guide-v8/page/topics/send-request.html) 中的说明注册 API 密钥。

HERE 提供的 Base Plan 每月包含 5000 次免费交易。如果您不[按需更新传感器](#updating-sensors-on-demand-using-automation)，则可以跟踪 1 条路线而不会超出限制。

更多信息请参阅[定价页面](https://www.here.com/get-started/pricing)

{% include integrations/config_flow.md %}

注意事项：

- 起点和目的地可以是地址，也可以是该位置的 GPS 坐标。对于[动态配置](#dynamic-configuration)，您还可以输入一个实体 ID（其状态中提供此信息）、一个带有纬度和经度属性的实体 ID，或者地理区域的友好名称（区分大小写）。

{% include integrations/option_flow.md %}

## 动态配置

跟踪功能可以设置为跟踪 `device_tracker`、`zone`、`sensor`、`input_select`、`input_text` 和 `person` 类型的实体。如果将实体放在起点或目的地，那么每次平台更新时，都会使用该实体的最新位置。这意味着它会尽可能直接使用该实体的位置，或者尝试解析实体值，直到找到有效的坐标集。您可以将多个目的地作为 `input_select` 的选项，并将其定义为目的地。

```yaml
# Example entry for configuration.yaml
input_select:
  here_destination_preset:
    options:
      - zone.home
      - zone.office
      - zone.somewheredefault
```

- **device_tracker**
  - 如果状态是一个地理区域（zone），则使用该地理区域的位置
  - 如果状态不是地理区域，则会查找经度和纬度属性
- **person**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态不是地理区域，则会查找经度和纬度属性
- **zone**
  - 使用经度和纬度属性
- **sensor**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态是另一个实体的名称，则会递归解析实体状态，直到找到有效的坐标集
- **input_select**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态是另一个实体的名称，则会递归解析实体状态，直到找到有效的坐标集
- **input_text**
  - 如果状态是一个地理区域，则使用该地理区域的位置
  - 如果状态是另一个实体的名称，则会递归解析实体状态，直到找到有效的坐标集

## 使用自动化按需更新传感器

您还可以使用 `homeassistant.update_entity` 动作按需更新传感器。例如，如果您想在工作日早晨每 2 分钟更新一次 `sensor.morning_commute`，可以使用以下自动化：

```yaml
automation:
- alias: "Commute - Update morning commute sensor"
  initial_state: "on"
  triggers:
    - trigger: time_pattern
      minutes: "/2"
  conditions:
    - condition: time
      after: "08:00:00"
      before: "11:00:00"
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.morning_commute
```

有关如何定义自定义轮询间隔的更详细步骤，请按照以下流程操作。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}
