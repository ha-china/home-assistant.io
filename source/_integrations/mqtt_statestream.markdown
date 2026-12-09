---
description: 在 Home Assistant 中设置 MQTT Statestream 的说明。
ha_release: 0.54
ha_domain: mqtt_statestream
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MQTT Statestream** {% term integration %} 集成将 Home Assistant 中的状态变化发布到单独的 MQTT 主题。[MQTT 集成](/home-assistant/integrations/mqtt/) 是 MQTT Statestream 正常工作的前提条件。

## 配置

要在 Home Assistant 中启用 MQTT Statestream，请将以下部分添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
mqtt_statestream:
  base_topic: homeassistant
  publish_attributes: true
  publish_timestamps: true
```

{% configuration %}
base_topic:
  description: 用于生成实际发布主题的基础主题。
  required: true
  type: string
publish_attributes:
  description: 发布实体的属性以及状态。
  required: false
  default: false
  type: boolean
publish_timestamps:
  description: 发布实体的 last_changed 和 last_updated 时间戳。
  required: false
  default: false
  type: boolean
exclude:
  description: 配置哪些集成应从记录中排除。([配置过滤器](#configure-filter))
  required: false
  type: list
  keys:
    entities:
      description: 要从记录中排除的实体 ID 列表。
      required: false
      type: list
    entity_globs:
      description: 从记录中排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    domains:
      description: 要从记录中排除的域列表。
      required: false
      type: list
include:
  description: 配置哪些集成应包含在记录中。如果设置了此项，则所有其他实体都不会被记录。([配置过滤器](#configure-filter))
  required: false
  type: list
  keys:
    entities:
      description: 要包含在记录中的实体 ID 列表。
      required: false
      type: list
    entity_globs:
      description: 在记录中包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    domains:
      description: 要包含在记录中的域列表。
      required: false
      type: list
{% endconfiguration %}

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 `MQTT Statestream`，您可以使用 `include` 和 `exclude` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
mqtt_statestream:
  base_topic: homeassistant
  include:
    domains:
      - alarm_control_panel
      - light
    entity_globs:
      - binary_sensor.*_occupancy
  exclude:
    entities:
      - light.kitchen_light
```

{% include common-tasks/filters.md %}

### 常见过滤示例

```yaml
# Example of excluding entities
mqtt_statestream:
  base_topic: homeassistant
  exclude:
    domains:
      - switch
    entities:
      - sensor.nopublish
```

在上面的示例中，除 *switch.x* 和 *sensor.nopublish* 之外的所有实体都将发布到 MQTT。

```yaml
# Example of excluding entities
mqtt_statestream:
  base_topic: homeassistant
  include:
    domains:
      - sensor
    entities:
      - lock.important
```

在此示例中，只有 *sensor.x* 和 *lock.important* 会被发布。

```yaml
# Example of excluding entities
mqtt_statestream:
  base_topic: homeassistant
  include:
    domains:
      - sensor
  exclude:
    entities:
      - sensor.noshow
```

在此示例中，除 *sensor.noshow* 之外的所有传感器都会被发布。

## 运行方式

当任何 Home Assistant 实体发生变化时，此集成会将该变化发布到 MQTT。

每个实体的主题都不同，因此您可以轻松地让其他系统只订阅您感兴趣的实体。
主题的格式为 `base_topic/domain/entity/state`。

例如，使用上面的示例配置，如果名为 'light.master_bedroom_dimmer' 的实体被打开，此集成将把 `on` 发布到 `homeassistant/light/master_bedroom_dimmer/state`。

如果该实体还有一个名为 `brightness` 的属性，集成还会将该属性的值发布到 `homeassistant/light/master_bedroom_dimmer/brightness`。

所有状态和属性在发布前都会经过 JSON 序列化。**请注意**，这会导致字符串被加上引号（例如，字符串 'on' 将被发布为 '"on"'）。您可以在许多地方使用 `value_json` 代替 `value` 来访问 JSON 反序列化后的值（以及未加引号的字符串）。

实体的 last_updated 和 last_changed 值将分别发布到 `homeassistant/light/master_bedroom_dimmer/last_updated` 和 `homeassistant/light/master_bedroom_dimmer/last_changed`。时间戳采用 ISO 8601 格式——例如，`2017-10-01T23:20:30.920969+00:00`。
