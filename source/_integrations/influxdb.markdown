---
description: 在 InfluxDB 中记录事件。
ha_release: 0.9
ha_domain: influxdb
related:
  - docs: /docs/configuration/
    title: Configuration file
---

**InfluxDB** {% term integration %} 允许你将所有状态变更传输到外部 [InfluxDB](https://influxdata.com/) 数据库。此集成支持：

- [InfluxDB 3 Core](https://docs.influxdata.com/influxdb3/core/) 和 [InfluxDB 3 Enterprise](https://docs.influxdata.com/influxdb3/enterprise/) – 最新的 InfluxDB，兼容 v1 和 v2 写入 API。传感器使用 InfluxQL 查询。使用外部工具进行 SQL 查询。
- [InfluxDB 2.x](https://docs.influxdata.com/influxdb/v2/) – 包括 [InfluxDB Cloud](https://cloud2.influxdata.com/signup)。传感器使用 Flux 查询。
- [InfluxDB 1.x](https://docs.influxdata.com/influxdb/v1/) – 传感器使用 InfluxQL 查询。

有关 InfluxDB 配置的更多信息，请参阅下方的 [InfluxDB 配置](#influxdb-configuration) 部分。

该集成可以将所有实体类型的状态变更导出到 InfluxDB，而不仅仅是传感器。此外，它还可以在 Home Assistant 中创建 [传感器](#sensor) 实体，从 InfluxDB 查询数据。

{% note %}
`influxdb` 集成与 Home Assistant 数据库并行运行。它不会取代 Home Assistant 数据库。
{% endnote %}

{% include integrations/config_flow.md %}

如果你已有 YAML 配置，它将被自动导入为配置条目。实体过滤器、标签和测量属性等其他选项通过 YAML 配置。有关详细信息，请参阅下方的 [选项](#additional-options) 部分。

### InfluxDB 1.x 配置选项

{% configuration_basic %}
URL:
    description: "你的 InfluxDB 主机的 URL。"
Username:
    description: "具有读写权限的数据库用户名。"
Password:
    description: "数据库用户的密码。"
Database:
    description: "数据库名称。在写入之前必须先创建数据库。"
Verify SSL:
    description: "验证 HTTPS 请求的 SSL 证书。"
SSL CA Certificate:
    description: "上传可选的 CA 证书用于 SSL 验证。接受的格式：`.pem`、`.crt`、`.cer`、`.der`。"
{% endconfiguration_basic %}

### InfluxDB 2.x 和 3.x 配置选项

{% configuration_basic %}
URL:
    description: "你的 InfluxDB 主机的 URL。"
Organization:
    description: "组织 ID。对于 InfluxDB 2.x，可在安装 URL 中 `/orgs` 之后找到。对于 InfluxDB 3，此值为必填但不会进行验证——可使用任意值。"
Bucket:
    description: "对于 InfluxDB 2.x，为 bucket 名称。对于 InfluxDB 3，此值对应数据库名称。"
Token:
    description: "具有写入权限的身份验证令牌。"
Verify SSL:
    description: "验证 HTTPS 请求的 SSL 证书。"
SSL CA Certificate:
    description: "上传可选的 CA 证书用于 SSL 验证。接受的格式：`.pem`、`.crt`、`.cer`、`.der`。"
{% endconfiguration_basic %}

### 其他选项

其他选项可通过 YAML 配置。

{% include integrations/restart_ha_after_config_inclusion.md %}

{% configuration %}
max_retries:
  type: integer
  description: 设置此项可在传输数据时发生网络错误的情况下，允许集成重试。
  required: false
  default: 0
precision:
  type: string
  description: 设置此项可指定发送到 InfluxDB 的时间精度。设置较粗的精度可让 InfluxDB 更好地压缩数据。如果未设置，默认为 ns。
  required: false
  default: ns
measurement_attr:
  type: string
  description: "用作测量名称的状态对象属性。可能的值：`unit_of_measurement`、`domain__device_class` 或 `entity_id`。"
  required: false
  default: unit_of_measurement
default_measurement:
  type: string
  description: 当 measurement_attr 状态属性不存在时（例如实体没有单位）使用的测量名称。
  required: false
  default: 使用实体的 entity id
override_measurement:
  type: string
  description: 代替 measurement_attr 或默认测量使用的测量名称。这会将所有数据点存储在单个测量中。
  required: false
exclude:
  type: list
  description: 配置哪些集成应被排除在记录到 InfluxDB 之外。（[配置过滤器](#configure-filter)）
  required: false
  keys:
    entities:
      type: [string, list]
      description: 要从记录到 InfluxDB 中排除的实体 ID 列表。
      required: false
    entity_globs:
      type: [string, list]
      description: 排除所有匹配所列模式的实体。
      required: false
    domains:
      type: [string, list]
      description: 要从记录到 InfluxDB 中排除的域列表。
      required: false
include:
  type: list
  description: 配置哪些集成应被包含在记录到 InfluxDB 中。如果设置，所有其他实体将不会被记录到 InfluxDB。（[配置过滤器](#configure-filter)）
  required: false
  keys:
    entities:
      type: [string, list]
      description: 要包含在记录到 InfluxDB 中的实体 ID 列表。
      required: false
    entity_globs:
      type: [string, list]
      description: 包含所有匹配所列模式的实体。
      required: false
    domains:
      type: [string, list]
      description: 要包含在记录到 InfluxDB 中的域列表。
      required: false
tags:
  type: map
  description: 用于标记数据的标签。
  required: false
tags_attributes:
  type: [string, list]
  description: 应作为标签而非字段报告到 InfluxDB 的属性名称列表。例如，如果设置为 `device_class`，你可以按设备类别（例如所有温度传感器）进行分组或筛选，此外还能按实体 ID 进行分组或筛选。
  required: false
ignore_attributes:
  type: [string, list]
  description: 报告到 InfluxDB 时要忽略的属性名称列表。这可用于过滤掉不会变化或对你无关紧要的属性，从而减少存储在 InfluxDB 中的数据量。请注意，InfluxDB 的底层机制会将非字符串属性转换为字符串，并在属性名后添加 `_str` 后缀。这意味着，如果你想忽略例如在 InfluxDB 实例中显示的 `icon_str` 属性，则需要向 `ignore_attributes` 提供 `icon`。
  required: false
component_config:
  type: string
  required: false
  description: 此属性包含集成特定的覆盖值。格式请参阅 [在 YAML 中编辑实体设置](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml)。
  keys:
    override_measurement:
      type: string
      description: 代替单位或默认测量使用的测量名称。这会将所有数据点存储在单个测量中。
      required: false
    ignore_attributes:
      type: [string, list]
      description: 报告到 InfluxDB 时要忽略的属性名称列表。在处理特定实体的状态变更事件时，将与默认的 `ignore_attributes` 列表合并。
      required: false
component_config_domain:
  type: string
  required: false
  description: 此属性包含域特定的集成覆盖值。格式请参阅 [在 YAML 中编辑实体设置](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml)。
  keys:
    override_measurement:
      type: string
      description: 代替单位或默认测量使用的测量名称。这会将所有数据点存储在单个测量中。
      required: false
    ignore_attributes:
      type: [string, list]
      description: 报告到 InfluxDB 时要忽略的属性名称列表。在处理特定实体的状态变更事件时，将与默认的 `ignore_attributes` 列表合并。
      required: false
component_config_glob: 
  type: string
  required: false
  description: 此属性包含集成特定的覆盖值。格式请参阅 [在 YAML 中编辑实体设置](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml)。
  keys:
    override_measurement:
      type: string
      description: 代替单位或默认测量使用的测量名称。这会将所有数据点存储在单个测量中。
      required: false
    ignore_attributes:
      type: [string, list]
      description: 报告到 InfluxDB 时要忽略的属性名称列表。在处理特定实体的状态变更事件时，将与默认的 `ignore_attributes` 列表合并。
      required: false
{% endconfiguration %}

### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 InfluxDB，你可以使用 `include` 和 `exclude` 参数。

```yaml
# Example filter to include specified domains and exclude specified entities
influxdb:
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

### 示例

#### 示例 1

```yaml
influxdb:
  max_retries: 3
  default_measurement: state
  exclude:
    entities:
      - entity.id1
      - entity.id2
    domains:
      - automation
  include:
    entities:
      - entity.id3
      - entity.id4
  tags:
    instance: prod
    source: hass
```

#### 示例 2

```yaml
influxdb:
  tags:
    source: HA
  tags_attributes:
    - device_class
  default_measurement: units
  exclude:
    entities:
      - zone.home
    domains:
      - persistent_notification
      - person
  include:
    domains:
      - sensor
      - binary_sensor
      - sun
    entities:
      - weather.home
```

### InfluxDB 配置

#### 身份验证

- **InfluxDB 3**：身份验证为可选（默认启用）。令牌可通过 InfluxDB 生成。
- **InfluxDB 2.x**：需要身份验证。令牌可通过 InfluxDB 生成。
- **InfluxDB 1.x**：身份验证为可选（默认禁用）。如果在同一主机上使用默认设置运行，请将用户名和密码留空。

对于 InfluxDB 1.x，你必须先[创建数据库](https://docs.influxdata.com/influxdb/v1/introduction/get-started/#creating-a-database)，名称为 `home_assistant`。InfluxDB 2.x 和 3.x 会自动创建 bucket/数据库。

#### InfluxDB 3 (Core and Enterprise)

了解如何使用 InfluxDB 3：

- **[InfluxDB 3 Core](https://docs.influxdata.com/influxdb3/core/get-started/)**：免费、开源，针对近期数据查询进行了优化。
- **[InfluxDB 3 Enterprise](https://docs.influxdata.com/influxdb3/enterprise/get-started/)**：增加了用于历史查询的压缩功能。包含用于非商业用途的免费 [At-Home 许可证](https://docs.influxdata.com/influxdb3/enterprise/admin/license/)。

##### 写入 API 兼容性

InfluxDB 3 Core 和 Enterprise 提供 [InfluxDB v1 和 v2 写入 API 兼容性](https://docs.influxdata.com/influxdb3/core/write-data/http-api/compatibility-apis/)，允许你使用 `api_version: 2` 写入数据。

##### 查询 API 兼容性

InfluxDB 3 支持 [v1 查询 API](https://docs.influxdata.com/influxdb3/core/query-data/execute-queries/influxdb-v1-api/)（InfluxQL）和 [v3 查询 API](https://docs.influxdata.com/influxdb3/core/query-data/execute-queries/influxdb-v3-api/)（SQL 和 InfluxQL）。不支持 v2 查询 API（Flux）。

{% note %}
**查询工具：** 使用外部工具（例如 [InfluxDB 3 Explorer](https://docs.influxdata.com/influxdb3/explorer/get-started/) 或 [Grafana](https://docs.influxdata.com/influxdb3/core/visualize-data/grafana/)）通过 SQL 或 InfluxQL 查询 InfluxDB 3。
{% endnote %}

使用 [`influxdb3` CLI](https://docs.influxdata.com/influxdb3/core/admin/tokens/create/) 或 [InfluxDB 3 Explorer](https://docs.influxdata.com/influxdb3/explorer/) 生成令牌。

## 传感器

`influxdb` 传感器允许你从 InfluxDB 数据库查询值来填充传感器状态。使用它可以将来自 `influxdb` 历史集成或外部数据源的统计数据呈现为 Home Assistant 传感器。

{% note %}
**InfluxDB 3 传感器支持：** InfluxDB 3 支持 [v1 查询 API](https://docs.influxdata.com/influxdb3/core/query-data/execute-queries/influxdb-v1-api/)（InfluxQL），因此使用 `queries:` 的 1.x 传感器可能可以工作。不支持 v2 查询 API（Flux）——`queries_flux:` 传感器无法与 InfluxDB 3 配合使用。

**查询工具：** 使用外部工具（例如 [InfluxDB 3 Explorer](https://docs.influxdata.com/influxdb3/explorer/get-started/) 或 [Grafana](https://docs.influxdata.com/influxdb3/core/visualize-data/grafana/)）通过 SQL 或 InfluxQL 查询 InfluxDB 3。
{% endnote %}

{% important %}
你必须配置 `influxdb` 历史集成才能创建 `influxdb` 传感器。要为外部 InfluxDB 数据库创建传感器而不向其写入数据，请排除所有实体：

```yaml
influxdb:
  exclude:
    entity_globs: "*"
```

{% endimportant %}

### 传感器配置

在 {% term "`configuration.yaml`" %} 文件中定义传感器连接变量和查询。每个查询都会创建一个传感器。

#### InfluxDB 1.x 传感器（InfluxQL）

```yaml
sensor:
  - platform: influxdb
    queries:
      - name: mean value of foo
        where: '"name" = ''foo'''
        measurement: '"°C"'
```

#### InfluxDB 2.x 传感器（Flux）

InfluxDB 2.x 需要以 [Flux](https://docs.influxdata.com/flux/v0/) 编写的查询。使用 InfluxDB UI 中的查询构建器来构建查询：

```yaml
sensor:
  - platform: influxdb
    api_version: 2
    organization: RANDOM_16_DIGIT_HEX_ID
    token: GENERATED_AUTH_TOKEN
    queries_flux:
      - group_function: mean
        imports:
          - strings
        name: "Mean humidity reported from past day"
        query: >
          filter(fn: (r) => r._field == "value" and r.domain == "sensor" and strings.containsStr(v: r.entity_id, substr: "humidity"))
          |> keep(columns: ["_value"])
        range_start: "-1d"
```

### 传感器配置变量

{% configuration %}
api_version:
  type: string
  description: 要使用的 API 版本。有效值为 `1` 或 `2`。
  default: "1"
ssl:
  type: boolean
  description: 使用 HTTPS 而不是 HTTP。对于 2.x 默认为 `true`，对于 1.x 默认为 `false`。
  required: false
  default: false
host:
  type: string
  description: 数据库主机的 IP 地址或域名。对于 InfluxDB Cloud，默认为 `us-west-2-1.aws.cloud2.influxdata.com`。
  required: false
  default: localhost
port:
  type: integer
  description: 要使用的端口。
  required: false
  default: 8086
path:
  type: string
  description: 如果 InfluxDB 位于反向代理之后，则使用此路径。
  required: false
username:
  type: string
  description: 仅 1.x - 具有读取权限的数据库用户名。
  required: inclusive
password:
  type: string
  description: 仅 1.x - 数据库用户的密码。需与 `username` 一起使用。
  required: inclusive
database:
  type: string
  description: 仅 1.x - 数据库名称。单个传感器可以覆盖此设置。
  required: false
  default: home_assistant
verify_ssl:
  type: boolean
  description: 仅 1.x - 验证 SSL 证书。对于 2.x，SSL 验证始终启用。
  required: false
  default: true
token:
  type: string
  description: 仅 2.x - 具有对组织和 Bucket 读取访问权限的身份验证令牌。
  required: inclusive
organization:
  type: string
  description: 仅 2.x - 组织 ID。可在 InfluxDB URL 中 `/orgs` 之后找到。
  required: inclusive
bucket:
  type: string
  description: 仅 2.x - Bucket 名称。单个传感器可以覆盖此设置。
  required: false
  default: Home Assistant
queries:
  type: list
  description: 仅 1.x - 使用 InfluxQL 查询的传感器列表。
  required: true
  keys:
    name:
      type: string
      description: 传感器的名称。
      required: true
    unique_id:
      type: string
      description: 此查询的唯一 ID。这允许从 Web 界面更改名称、图标和 entity_id。
      required: false
    unit_of_measurement:
      type: string
      description: 定义传感器的测量单位（如果有）。
      required: false
    measurement:
      type: string
      description: 定义 InfluxDB 中的测量名称（查询的 FROM 子句）。
      required: true
    where:
      type: template
      description: 定义数据选择子句（查询的 where 子句）。这支持[模板](/home-assistant/docs/templating/syntax/)。
      required: true
    value_template:
      type: template
      description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)以从负载中提取值。
      required: false
    database:
      type: string
      description: 要使用的数据库名称。
      required: false
      default: home_assistant
    group_function:
      type: string
      description: 要使用的分组函数。
      required: false
      default: mean
    field:
      type: string
      description: 要选择的字段名称。
      required: true
      default: value
queries_flux:
  type: list
  description: 仅 2.x - 使用 Flux 查询的传感器列表。
  required: true
  keys:
    name:
      type: string
      description: 传感器的名称。
      required: true
    unique_id:
      type: string
      description: 此查询的唯一 ID。这允许从 Web 界面更改名称、图标和 entity_id。
      required: false
    unit_of_measurement:
      type: string
      description: 定义传感器的测量单位（如果有）。
      required: false
    range_start:
      type: string
      description: "范围的起始持续时间或时间值。所有 Flux 查询都需要 `range` 过滤器，系统会自动以 `range(start: {range_start}, stop: {range_stop})` 的形式将其添加到 Flux 查询的开头。"
      required: false
      default: -15m
    range_stop:
      type: string
      description: 范围的结束持续时间或时间值。有关它在查询中的使用方式，请参阅上文的 `range_start`。
      required: false
      default: now()
    query:
      type: template
      description: "用于获取所需数据的一个或多个 flux 过滤器。这些过滤器应将结果集限制为一个表，否则第一个表之后的任何表都将被忽略。你的查询不应以管道符（`|>`）开头或结尾。这支持[模板](/home-assistant/docs/templating/syntax/)。"
      required: true
    group_function:
      type: string
      description: "要使用的分组函数。如果提供，会将 `{group_function}(column: \"_value\")` 添加到你的查询中。与 1.x 查询不同，这不会默认使用 mean。如果省略，则改为添加 `limit(n: 1)`。"
      required: false
    value_template:
      type: template
      description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)以从负载中提取值。请注意，`value` 将被设置为查询输出中 `_value` 字段的值。
      required: false
    bucket:
      type: string
      description: 组织内要读取的 bucket 名称。
      required: false
      default: Home Assistant
    imports:
      type: [string, list]
      description: 为执行查询而导入的库。例如 `strings`、`date` 或 `experimental/query`。
      required: false
{% endconfiguration %}

## 示例

### InfluxDB 1.x 的完整配置

下面的示例配置条目会向你的本地 InfluxDB 实例创建两个请求，一个发往数据库 `db1`，另一个发往 `db2`：

- `select last(value) as value from "°C" where "name" = "foo"`
- `select min(tmp) as value from "%" where "entity_id" = ''salon'' and time > now() - 1h`

```yaml
sensor:
  - platform: influxdb
    host: localhost
    username: home-assistant
    password: password
    queries:
      - name: last value of foo
        unit_of_measurement: °C
        value_template: '{{ value | round(1) }}'
        group_function: last
        where: '"name" = ''foo'''
        measurement: '"°C"'
        field: value
        database: db1
      - name: Min for last hour
        unit_of_measurement: "%"
        value_template: '{{ value | round(1) }}'
        group_function: min
        where: '"entity_id" = ''salon'' and time > now() - 1h'
        measurement: '"%"'
        field: tmp
        database: db2
```

### InfluxDB 2.x 的完整配置

```yaml
sensor:
  - platform: influxdb
    api_version: 2
    token: GENERATED_AUTH_TOKEN
    organization: RANDOM_16_DIGIT_HEX_ID
    bucket: BUCKET_NAME
    queries_flux:
      - range_start: "-1d"
        name: "How long have I been here"
        query: >
          filter(fn: (r) => r._domain == "person" and r._entity_id == "me" and r._value != "{{ states('person.me') }}")
          |> map(fn: (r) => ({ _value: r._time }))
        value_template: "{{ relative_time(strptime(value, '%Y-%m-%d %H:%M:%S %Z')) }}"
      - range_start: "-1d"
        name: "Cost of my house today across all power sensor"
        query: >
          filter(fn: (r) => r.domain == "sensor" and r._field == "value" and regexp.matchRegexpString(r: /_power$/, v: r.entity_id))
          |> keep(columns: ["_value", "_time"])
          |> sort(columns: ["_time"], desc: false)
          |> integral(unit: 5s, column: "_value")
        imports: regexp
        value_template: "{{ value|float / 24.0 / 1000.0 * states('sensor.current_cost_per_kwh')|float }}"
      - range_start: "-1d"
        bucket: Glances Bucket
        name: "Average CPU temp today"
        query: "filter(fn: (r) => r._field == \"value\" and r.entity_id == \"glances_cpu_temperature\")"
        group_function: mean
```

请注意，在使用 Flux 查询时，结果集会被拆分为多个表，你可以在 UI 的 Data Explorer 中查看其工作方式。如果你操作的是由 InfluxDB 历史集成创建的数据，这意味着默认情况下，每个实体的每个属性（除 `unit_of_measurement` 以及你提升为标签的其他属性之外）都会有一个表。

与 1.x 查询相比，这里的表更多；在 1.x 中，所有实体按 `unit_of_measurement` 共用一个表。你仍然可以跨多个传感器创建聚合指标。如上所示，可使用 [keep](https://docs.influxdata.com/flux/v0/stdlib/universe/keep/) 或 [drop](https://docs.influxdata.com/flux/v0/stdlib/universe/drop/) 过滤器。当你移除键列时，InfluxDB 会将共享 `_value` 模式的表合并为一个。

## 在 Influx 中查询数据

Each data point is tagged with the `domain` and the `entity_id` of its entity.
The `entity_id` tag holds the part of the entity ID after the dot, such as `multi_sensor_battery_level`.
To find the data of an entity in InfluxDB or in tools like Grafana, filter on both the `domain` and `entity_id` tags instead of the `friendly_name` attribute.
The `friendly_name` changes when you rename the entity or its device, while the entity ID stays the same.

If you want a readable name of your own that stays the same, add a custom attribute to the entity with [`customize`](/home-assistant/integrations/homeassistant/#editing-entity-settings-in-yaml), and add that attribute to `tags_attributes`.
For example:

```yaml
homeassistant:
  customize:
    sensor.multi_sensor_temperature:
      influx_name: "Outdoor temperature"

influxdb:
  tags_attributes:
    - influx_name
```

### Sensors

对于定义了测量单位的传感器，测量单位会用作测量名称，并且条目会以 `entity_id` 的第二部分作为标签。因此，你需要在查询中添加 WHERE 子句来筛选值。

例如，查询 `sensor.multi_sensor_battery_level` 以 `%` 为单位的电池：

```sql
SELECT * FROM "%" WHERE time > now() - 12h AND "entity_id" = 'multi_sensor_battery_level';
```

或以 `°C` 表示的温度：

```sql
SELECT * FROM "°C" WHERE time > now() - 1h;
```

### 其他所有内容

其他所有内容都可以使用 `entity_id` 作为测量名称进行查询。

```sql
SELECT * FROM "binary_sensor.front_doorbell" WHERE time > now() - 24h;
```

```sql
SELECT "temperature" FROM "climate.kitchen" WHERE time > now() - 24h;
```
