---
description: 在 Prometheus 中记录事件。
ha_release: 0.49
ha_domain: prometheus
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Prometheus** {% term integration %} 以 [Prometheus](https://prometheus.io/) 可以读取的格式公开指标。

## 配置

要在您的安装中使用 `prometheus` {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
prometheus:
```

{% configuration %}
namespace:
  description: 将分配给所有 Prometheus 指标的“命名空间”。这是指标名称的前缀。例如，将 `myhass` 作为命名空间会使设备追踪器指标变为 `myhass_device_tracker_state`，开关指标变为 `myhass_switch_state`，依此类推。默认情况下不为指标名称添加任何前缀。（在 0.73.0 及更高版本中可用）
  required: false
  type: string
filter:
  description: 用于筛选应包含在记录中或从记录中排除的集成的过滤指令。（[配置过滤器](#configure-filter)）
  required: false
  type: list
  keys:
    exclude_entities:
      description: 要从记录中排除的实体 ID 列表。
      required: false
      type: list
    exclude_entity_globs:
      description: 排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。
      required: false
      type: list
    exclude_domains:
      description: 要从记录中排除的域列表。
      required: false
      type: list
    include_entities:
      description: 要包含在记录中的实体 ID 列表。如果设置，所有其他实体将不会被记录。由 **exclude_*** 选项设置的值将优先。
      required: false
      type: list
    include_entity_globs:
      description: 包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。如果设置，所有其他实体将不会被记录。由 **exclude_*** 选项设置的值将优先。
      required: false
      type: list
    include_domains:
      description: 要包含在记录中的域列表。如果设置，所有其他实体将不会被记录。由 **exclude_*** 选项设置的值将优先。
      required: false
      type: list
default_metric:
  type: string
  description: 当实体没有单位时使用的指标名称。
  required: false
  default: 使用实体的实体 ID
override_metric:
  type: string
  description: 代替单位或默认指标使用的指标名称。这会将所有数据点存储在单个指标中。
  required: false
component_config:
  type: string
  required: false
  description: 此属性包含特定于集成的覆盖值。格式请参见[在 YAML 中编辑实体设置](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml)。
  keys:
    override_metric:
      type: string
      description: 代替单位或默认指标使用的指标名称。这会将所有数据点存储在单个指标中。
      required: false
component_config_domain:
  type: string
  required: false
  description: 此属性包含特定于域的集成覆盖值。格式请参见[在 YAML 中编辑实体设置](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml)。
  keys:
    override_metric:
      type: string
      description: 代替单位或默认指标使用的指标名称。这会将所有数据点存储在单个指标中。
      required: false
component_config_glob:
  type: string
  required: false
  description: 此属性包含特定于集成的覆盖值。格式请参见[在 YAML 中编辑实体设置](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml)。
  keys:
    override_metric:
      type: string
      description: 代替单位或默认指标使用的指标名称。这会将所有数据点存储在单个指标中。
      required: false
requires_auth:
  type: boolean
  description: "这使得 `/api/prometheus` 端点的身份验证变为可选。"
  required: false
  default: true
{% endconfiguration %}

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体被公开给 `Prometheus`，您可以使用 `filter` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
prometheus:
  filter:
    include_domains:
      - alarm_control_panel
      - light
    include_entity_globs:
      - binary_sensor.*_occupancy
    exclude_entities:
      - light.kitchen_light
```

{% include common-tasks/filters.md %}

## 完整示例

高级配置示例：

```yaml
# Advanced configuration.yaml entry
prometheus:
  namespace: hass
  component_config_glob:
    sensor.*_hum:
      override_metric: humidity_percent
    sensor.*_temp:
      override_metric: temperature_c
    sensor.temperature*:
      override_metric: temperature_c
    sensor.*_bat:
      override_metric: battery_percent
  filter:
    include_domains:
      - sensor
    exclude_entity_globs:
      - sensor.weather_*
```

然后，您可以通过在其 `scrape_configs` 配置中添加内容，来配置 Prometheus 从 Home Assistant 获取指标。

```yaml
# Example Prometheus scrape_configs entry
  - job_name: "hass"
    scrape_interval: 60s
    metrics_path: /api/prometheus

    # Legacy api password
    params:
      api_password: ['PASSWORD']

    # Long-Lived Access Token
    bearer_token: "your.longlived.token"

    scheme: https
    static_configs:
      - targets: ['HOSTNAME:8123']
```

将 `your.longlived.token` 替换为 Home Assistant [生成的令牌](https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens)。

在 Prometheus 2.26 中，配置 bearer 令牌的格式发生了变化，因此如果您使用的是更新的版本，可以使用以下配置示例：

```yaml
# Example Prometheus scrape_configs entry (For version 2.26+)
  - job_name: "hass"
    scrape_interval: 60s
    metrics_path: /api/prometheus

    # Long-Lived Access Token
    authorization:
      credentials: "your.longlived.token"

    scheme: https
    static_configs:
      - targets: ['HOSTNAME:8123']
```

在 Prometheus 端查看指标时，将会看到：

- 所有 Home Assistant 域，如果定义了公共 **namespace** 前缀，可以通过该前缀轻松找到。
- [客户端库](https://github.com/prometheus/client_python)提供的指标，即一堆 **process_\*** 指标，以及一个包含（不是作为值而是作为标签）客户端 Python 版本信息（即 Home Assistant Python 解释器）的伪指标 **python_info**。

通常，您只会对第一组指标感兴趣。

## 不可用或未知状态下的指标

当 Prometheus 导出器启动时（通常是在 Home Assistant 启动时），所有处于不可用或未知状态且未被排除的实体在变为可用且已知之前不会被导出。

如果一个可用的实体进入不可用或未知状态，它将自动被取消导出，并在变为可用且已知时自动重新导出。

{% note %}

要过滤掉这些过时的值，可以在查询或记录规则中使用 `entity_available`。例如：

```yaml
- record: "known_temperature_c"
  expr: "temperature_c unless entity_available == 0"
```

这种 `unless` 的用法（计算可能较慢）已不再必要，但仍将继续有效。
{% endnote %}

## 支持的指标

仅针对以下域导出指标：

`alarm_control_panel`, `automation`, `binary_sensor`, `climate`, `cover`, `counter`, `device_tracker`, `fan`, `geo_location`, `humidifier`, `input_boolean`, `input_number`, `light`, `lock`, `number`, `person`, `sensor`, `switch`, `update`, `water_heater`

## Metric labels

The metrics of an entity include these labels:

- `entity`: The entity ID, such as `sensor.outdoor_temperature`.
- `domain`: The domain of the entity, such as `sensor`.
- `friendly_name`: The `friendly_name` attribute of the entity.

The `friendly_name` label changes when you rename the entity or its device, and Prometheus then stores the data as a new series.
To identify an entity in queries and in tools like Grafana, use the `entity` label instead.
Renaming the entity or its device doesn't change the entity ID.

## Info metrics

Prometheus 导出器还会为系统中配置的每个区域、实体和楼层导出几个信息指标：`area_info`、`entity_info` 和 `floor_info`（如果配置了命名空间，则带有命名空间前缀）。如果您想在查询中使用该层级的指标，可以跨指标进行连接（join），从而将这些标签获取到各个传感器上。例如，要显示每个区域平均的温度传感器，您可以这样做：

```promql
avg by (area) (
  sensor_temperature_celsius
    * on(entity) group_left(area)
  entity_info
)
```
