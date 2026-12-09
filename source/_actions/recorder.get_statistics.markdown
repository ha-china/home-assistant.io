---
title: "获取 Recorder 统计数据"
action: recorder.get_statistics
domain: recorder
response: required
description: "获取一个或多个实体的长期统计数据。"
related_actions:
  - recorder.get_history
  - recorder.purge
  - recorder.purge_entities
  - recorder.enable
  - recorder.disable
---

使用此动作获取一个或多个实体在一段时间内的长期统计数据，例如平均值、最小值、最大值或总和。当自动化或脚本需要历史数值时，这非常实用，例如比较本周与上周的能源使用量。

只有拥有管理员权限的用户才能运行此动作。

{% note %}
统计数据仅适用于存储{% term "Long-term statistics" %}的实体。对于其他实体（或要获取原始状态变化），请改用 [`recorder.get_history`](/home-assistant/actions/recorder.get_history/)。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中获取统计数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **Recorder: Get Recorder statistics**。
6. 设置您想要使用的选项。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Statistic IDs:
  description: 要返回统计数据的实体或统计项。
Start time:
  description: 返回统计数据的起始时间。
End time:
  description: 返回统计数据的结束时间。如果省略，则返回从起始时间开始的所有统计数据。
  required: false
Period:
  description: "对统计数据分组的时间周期。可选值：5minute、hour、day、week、month 或 year。"
Types:
  description: "要返回的数值类型。可选一个或多个：change、last_reset、max、mean、min、state 或 sum。"
Units:
  description: 可选的单位转换映射。为每个设备类别提供一个目标单位，以便将统计数据从数据库中存储的单位进行转换。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `recorder.get_statistics`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: recorder.get_statistics
  data:
    statistic_ids:
      - sensor.energy_meter
      - sensor.water_usage
    start_time: "2025-06-10 00:00:00"
    end_time: "2025-06-11 23:00:00"
    period: hour
    types:
      - sum
      - mean
    units:
      energy: kWh
      volume: L
  response_variable: consumption_stats
{% endexample %}

### YAML 中的选项

{% options_yaml %}
statistic_ids:
  description: 要返回统计数据的实体或统计项。
  required: true
  type: list
start_time:
  description: 返回统计数据的起始时间，例如 2025-06-10 00:00:00。
  required: true
  type: string
end_time:
  description: 返回统计数据的结束时间。如果省略，则返回从起始时间开始的所有统计数据。
  required: false
  type: string
period:
  description: "对统计数据分组的时间周期。可选值：5minute、hour、day、week、month 或 year。"
  required: true
  type: string
types:
  description: "要返回的数值类型。可选一个或多个：change、last_reset、max、mean、min、state 或 sum。"
  required: true
  type: list
units:
  description: 可选的单位转换映射。为每个设备类别提供一个目标单位，以便将统计数据从数据库中存储的单位进行转换。
  required: false
  type: map
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回按您请求的每个统计 ID 为键的统计数据。每个统计项包含一个周期列表。每个周期始终包含开始和结束时间，以及您请求的数值类型：

- `start`：周期的开始时间。
- `end`：周期的结束时间。
- `change`：周期内的数值变化量。
- `last_reset`：数值上次重置的时间，适用于计量类数值。
- `max`：周期内的最高值。
- `mean`：周期内的平均值。
- `min`：周期内的最低值。
- `state`：该周期记录的状态。
- `sum`：周期结束时的累计总量。

响应的简化示例如下：

```yaml
statistics:
  sensor.energy_meter:
    - start: "2025-06-10T00:00:00+00:00"
      end: "2025-06-10T01:00:00+00:00"
      sum: 1234.5
      mean: 0.42
    - start: "2025-06-10T01:00:00+00:00"
      end: "2025-06-10T02:00:00+00:00"
      sum: 1236.1
      mean: 0.39
```

## 其他须知

- 只有存储{% term "Long-term statistics" %}的实体才会返回数据。如果实体没有统计数据，则不会包含在响应中。对于其他实体（或要获取原始状态变化），请改用 [`recorder.get_history`](/home-assistant/actions/recorder.get_history/)。
- 您在 **Types** 中设置的数值类型决定了每个周期包含哪些字段，此外始终包含开始和结束时间。

{% include actions/stuck.md %}

{% include actions/related.md %}
