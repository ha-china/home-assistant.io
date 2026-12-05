---
title: "获取营业时间"
action: tankerkoenig.get_opening_times
domain: tankerkoenig
description: "获取加油站的营业时间及其临时变更。"
---

**Tankerkoenig: 获取营业时间** 动作会从 [tankerkoenig.de](https://www.tankerkoenig.de/) 获取一个或多个加油站的常规营业时间，以及临时变更，例如节假日期间的停业。

当你希望仪表盘、自动化或脚本显示加油站的开门或关门时间（而不只是当前是否营业）时，这会很有用。后者已由 `Status` 二元传感器涵盖。

{% include actions/targets.md domain="binary_sensor" %}

{% include actions/ui_header.md %}

要从自动化或脚本中获取营业时间：

1. 转到 {% my automations title="**设置** > **自动化和场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在别处调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Tankerkoenig: 获取营业时间**。
6. 选择每个加油站的 `Status` 二元传感器作为目标。
7. 在 **响应变量** 字段中，输入一个用于存储营业时间的名称，例如 `opening_times`。你将在后续步骤中使用此名称来读取营业时间。
8. 选择 **保存**。

### UI 中的选项

除目标外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `tankerkoenig.get_opening_times`。由于此动作会返回数据，请使用 `response_variable` 来捕获结果。一个基本示例如下所示：

{% example %}
action: |
  action: tankerkoenig.get_opening_times
  target:
    entity_id: binary_sensor.my_favorite_gas_station_status
  response_variable: opening_times
{% endexample %}

这会获取加油站的营业时间，并将其存储在 `opening_times` 变量中。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

## 响应数据

响应是目标 `Status` 二元传感器的映射，每个都包含以下字段：

- `opening_times`：常规营业时间。每个条目包含 `days`、`start_time` 和 `end_time`。全天 24 小时营业的加油站会返回单个条目，其中 `days` 为 `Mo-So`、`start_time` 为 `00:00:00`、`end_time` 为 `23:59:59`。没有任何已知营业时间的加油站会返回空列表。
- `overrides`：常规营业时间的临时变更，例如节假日期间的停业或某一天的不同营业时段，以 Tankerkönig 提供的文本形式给出。没有变更时为空。

响应类似于以下内容：

{% example %}
output: |
  binary_sensor.my_favorite_gas_station_status:
    opening_times:
      - days: Mo-Fr
        start_time: "06:00:00"
        end_time: "22:00:00"
      - days: Sa-So
        start_time: "08:00:00"
        end_time: "20:00:00"
    overrides:
      - "24.12.2026, 14:00:00 - 26.12.2026, 23:59:00: geschlossen"
{% endexample %}

## 须知

- 为了保持在 API 限制范围内，营业时间最多每小时从 Tankerkönig 获取一次。在该小时内，动作会返回已存储的营业时间，而不会联系 Tankerkönig。
- 一旦已存储的营业时间超过一小时，动作会重新获取它们。如果此时无法访问 Tankerkönig，动作会失败并报错，而不是返回较旧的营业时间。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
