---
title: "查询"
action: sql.query
domain: sql
response: required
description: "执行只读 SQL 查询并返回结果。"
---

**SQL: Query** 动作会对数据库运行只读的 `SELECT` 查询，并返回找到的行。

当您希望自动化或脚本按需获取数据时，这非常有用，例如查询最近的历史记录或汇总数值，而无需为每个查询添加单独的传感器。仅允许使用 `SELECT` 语句。

{% important %}
只有在通过添加至少一个 SQL 传感器设置好 [SQL 集成](/home-assistant/integrations/sql/) 后，**SQL: Query** 动作才可用。
{% endimportant %}

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。相反，您需要输入要运行的查询，以及可选的要查询的数据库。

{% include actions/ui_header.md %}

要从自动化或脚本中运行查询：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SQL: Query**。
6. 输入 **Query**，以及可选的 **Database URL**。
7. 在 **Response variable** 字段中，输入一个用于存储结果的名称，例如 `query_result`。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Query:
  description: 要运行的 `SELECT` 查询。仅允许使用 `SELECT` 语句。
  required: true
Database URL:
  description: 要连接的数据库的 URL。如果未提供，则使用默认的 Home Assistant recorder 数据库。
  required: false
Response variable:
  description: 用于存储结果的变量名称。如果未提供，则不会存储结果。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `sql.query`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: sql.query
  data:
    query: |-
      SELECT
        states.state,
        last_updated_ts
      FROM
        states
        INNER JOIN states_meta ON
          states.metadata_id = states_meta.metadata_id
      WHERE
        states_meta.entity_id = 'sun.sun'
      ORDER BY
        last_updated_ts DESC
      LIMIT
        3;
  response_variable: sun_history
{% endexample %}

这会运行查询并将结果存储在 `sun_history` 变量中。

### YAML 中的选项

{% options_yaml %}
query:
  description: >
    要运行的 `SELECT` 查询。仅允许使用 `SELECT` 语句。
  required: true
  type: string
db_url:
  description: >
    要连接的数据库的 URL。如果未提供，则使用默认的
    Home Assistant recorder 数据库。
  required: false
  type: string
response_variable:
  description: >
    用于存储结果的变量名称。
    如果未提供，则不会存储结果。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `result`，它是一个行列表。每一行都是列名到其值的映射。

数据库返回的数据会被转换为与动作响应兼容的格式。将应用以下转换：

- `Decimal` 类型被转换为浮点数。
- `date` 和 `datetime` 对象被转换为 ISO 8601 格式的字符串。
- `bytes` 和 `bytearray` 被转换为以 `0x` 为前缀的十六进制字符串。
- 所有其他基本类型（字符串、整数、浮点数和布尔值）按原样返回。

对于上面的示例，响应类似于以下内容：

{% example %}
output: |
  result:
    - state: below_horizon
      last_updated_ts: 1760634101.8498254
    - state: below_horizon
      last_updated_ts: 1760633981.849044
    - state: below_horizon
      last_updated_ts: 1760633861.848531
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
