---
description: 将 SQL 传感器集成到 Home Assistant 的说明。
ha_release: 0.63
ha_domain: sql
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**SQL** {% term integration %} 集成使您能够使用 [sqlalchemy](https://www.sqlalchemy.org) 库支持的 [SQL](https://en.wikipedia.org/wiki/SQL) 数据库中的值来填充传感器状态（及属性）。
如果与 `recorder` 集成数据库一起使用，可用于展示关于 Home Assistant 传感器的统计信息。它也可以与外部数据源一起使用。

**此集成可以通过配置流程和 YAML 两种方式进行配置。**

{% include integrations/config_flow.md %}

## 通过 YAML 配置

要配置此传感器，请在您的 {% term "`configuration.yaml`" %} 文件中定义传感器连接变量和查询列表。每个查询都会创建一个传感器。

要启用它，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
修改 {% term "`configuration.yaml`" %} 文件后，[重启 Home Assistant](/home-assistant/docs/configuration/#reloading-the-configuration-to-apply-changes) 以应用更改。您在 YAML 中设置的传感器会列在 {% my entities title="**Entities**" %} 标签页中。YAML 设置不会在集成页面上为它们添加条目。

```yaml
# Example configuration.yaml
sql:
  - name: Sun state
    query: >
      SELECT
        states.state
      FROM
        states
        LEFT JOIN state_attributes ON (
          states.attributes_id = state_attributes.attributes_id
        )
      WHERE
        metadata_id = (
          SELECT
            metadata_id
          FROM
            states_meta
          where
            entity_id = 'sun.sun'
        )
      ORDER BY
        state_id DESC
      LIMIT
        1;
    column: "state"
```

{% configuration %}
sql:
  description: 集成。
  required: true
  type: map
  keys:
    db_url:
      description: 指向您数据库的 URL。请参阅[支持的数据库引擎](/home-assistant/integrations/recorder/#custom-database-engines)。
      required: false
      default: "默认使用 recorder 的 `db_url`。"
      type: string
    name:
      description: 传感器的名称。
      required: true
      type: template
    query:
      description: SQL 查询字符串，最多应返回 1 个结果。
      required: true
      type: template
    column:
      description: 要选择的字段名称。
      required: true
      type: string
    unit_of_measurement:
      description: 定义传感器的测量单位（如有）。当设置了 `device_class` 时，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
      required: false
      type: string
    value_template:
      description: 定义一个模板，用于从数据中提取值。
      required: false
      type: template
    unique_id:
      description: 为此传感器提供一个唯一 ID。
      required: false
      type: string
    device_class:
      description: "为此传感器提供[设备类别（device class）](/home-assistant/integrations/sensor#device-class)。"
      required: false
      type: string
    state_class:
      description: "为此传感器提供[状态类别（state class）](/home-assistant/integrations/sensor/#state-class)。"
      required: false
      type: string
    icon:
      description: "定义实体图标的模板。"
      required: false
      type: template
    picture:
      description: "定义实体图片的模板。"
      required: false
      type: template
    availability:
      description: "定义实体状态是否可用的模板。"
      required: false
      type: template
{% endconfiguration %}

## 数据更新

默认情况下，该集成每 30 秒执行一次 SQL 查询来更新传感器。
如果您在 UI 中设置了该集成，并希望以不同的间隔更新，可以在集成的系统选项中禁用自动刷新（**Enable polling for changes**），并按照您期望的频率创建自己的自动化。

您在 YAML 中设置的传感器没有集成条目，因此无法通过**系统选项**关闭它们的默认轮询。

如果您在 UI 中设置了该集成，请按照以下步骤了解如何定义自定义间隔的详细步骤。

### 定义自定义轮询间隔

{% include common-tasks/define_custom_polling.md %}

{% include integrations/actions.md %}

## 信息

请参阅[支持的数据库引擎](/home-assistant/integrations/recorder/#custom-database-engines)，了解此集成可以连接哪些数据库。

如果未指定“Database URL”，SQL 集成将连接到 Home Assistant Recorder 数据库。

属性无需显式配置。集成会将查询返回的所有列设置为属性。

请注意，在所有情况下，仅使用返回的第一行。

{% include integrations/using_templates.md %}

## 示例

在本节中，您可以找到一些如何使用此传感器的实际示例。

### 实体的当前状态

此示例显示传感器 `sensor.temperature_in` 之前*记录的*状态。

```yaml
sensor:
  - platform: random
    name: Temperature in
    unit_of_measurement: "°C"
```

查询将如下所示：

```sql
SELECT
  states.state
FROM
  states
WHERE
  metadata_id = (
    SELECT
      metadata_id
    FROM
      states_meta
    WHERE
      entity_id = 'sensor.temperature_in'
  )
ORDER BY
  state_id DESC
LIMIT
  1;
```

使用 `state` 作为值的列。

### 使用模板统计状态变化次数

此示例显示传感器 `sensor.temperature_in` 的状态变化次数，
使用另一个传感器的状态来提供时间窗口。

```yaml
sensor:
  - platform: random
    name: Temperature in
    unit_of_measurement: "°C"
```

查询将如下所示：

{% raw %}

```sql
SELECT
  count(state) as changes
FROM
  (
    SELECT
      states.state
    FROM
      states
    WHERE
      metadata_id = (
        SELECT
          metadata_id
        FROM
          states_meta
        WHERE
          entity_id = 'sensor.temperature_in'
      )
      AND last_updated_ts >= strftime('%s','{{ states("sensor.datetime_helper") }}')
  )
```

{% endraw %}

使用 `changes` 作为值的列。

### 实体的上一个状态

基于前面温度的示例，获取之前状态的查询为：
```sql
SELECT
  states.state
FROM
  states
WHERE
  state_id = (
    SELECT
      states.old_state_id
    FROM
      states
    WHERE
      metadata_id = (
        SELECT
          metadata_id
        FROM
          states_meta
        WHERE
          entity_id = 'sensor.temperature_in'
      )
      AND old_state_id IS NOT NULL
    ORDER BY
      last_updated_ts DESC
    LIMIT
      1
  );
```

使用 `state` 作为值的列。

### 实体 x 时间之前的状态

如果您想提取实体在一天、一小时或一分钟之前的状态，查询为：

```sql
SELECT 
  states.state
FROM 
  states 
  INNER JOIN states_meta ON 
    states.metadata_id = states_meta.metadata_id
WHERE 
  states_meta.entity_id = 'sensor.temperature_in' 
  AND last_updated_ts <= strftime('%s', 'now', '-1 day')
ORDER BY 
  last_updated_ts DESC 
LIMIT
  1;
```

将 `-1 day` 替换为目标偏移量，例如 `-1 hour`。
使用 `state` 作为值的列。

请记住，根据传感器的更新频率和其他因素，这可能无法 100% 准确地反映您所测量的实际情况。由于您的数据库不一定保存了恰好 24 小时前的值，请使用 “>=” 或 “<=” 来获取最接近的值之一。

#### MariaDB

在 MariaDB 上，可以使用以下 where 子句来比较时间戳：

```sql
...
  AND last_updated_ts <= UNIX_TIMESTAMP(NOW() - INTERVAL 1 DAY)
...
```

将 `- INTERVAL 1 DAY` 替换为目标偏移量，例如 `- INTERVAL 1 HOUR`。

### 数据库大小

#### Postgres

```sql
SELECT pg_database_size('dsmrreader')/1024/1024 as db_size;
```
使用 `db_size` 作为值的列。
将 `dsmrreader` 替换为您数据库的正确名称。

{% tip %}
上述查询返回的测量单位是 `MiB`，请正确配置。

将设备类别设置为 `Data size`，以便您可以使用 UI 单位转换。
{% endtip %}

#### MariaDB/MySQL

将 `table_schema="homeassistant"` 更改为您用作数据库名称的名称，以确保您的传感器正常工作。

```sql
SELECT table_schema "database", Round(Sum(data_length + index_length) / POWER(1024,2), 1) "value" FROM information_schema.tables WHERE table_schema="homeassistant" GROUP BY table_schema;
```
使用 `value` 作为值的列。

{% tip %}
上述查询返回的测量单位是 `MiB`，请正确配置。

将设备类别设置为 `Data size`，以便您可以使用 UI 单位转换。
{% endtip %}

#### SQLite

如果您使用的是 `recorder` 集成，则无需指定数据库的位置。对于所有其他情况，请添加 `sqlite:////path/to/database.db` 作为 Database URL。

```sql
SELECT ROUND(page_count * page_size / 1024 / 1024, 1) as size FROM pragma_page_count(), pragma_page_size();
```
使用 `size` 作为值的列。

{% tip %}
上述查询返回的测量单位是 `MiB`，请正确配置。

将设备类别设置为 `Data size`，以便您可以使用 UI 单位转换。
{% endtip %}
