---
title: "合并动作响应：merge_response"
function_name: "merge_response"
description: "将动作响应字典合并为一个扁平列表。"
available_as:
  - function
category: collection
return_type: list
limited: true
since: "2024.1"
related_functions:
  - combine
  - to_json
  - from_json
  - flatten
---

`merge_response` 模板函数接收来自多实体动作调用的响应字典，并将其合并为单个扁平列表。当你调用一个面向多个{% term entities %}的动作时，响应是一个以实体 ID 为键的字典，其中每个值包含该实体的响应数据。`merge_response` 会将这种结构扁平化为单个列表。它会为每个条目添加 `entity_id` 以便参考。对于包含列表的响应（例如日历事件），它还会添加一个 `value_key`，其值为该列表的名称。

当你调用像 `calendar.get_events` 或 `weather.get_forecasts` 这样同时面向多个实体的动作时，这非常有用。如果没有 `merge_response`，你需要手动遍历响应字典并从每个实体中提取条目。这个函数会替你完成这些工作，并生成一个统一的列表，便于排序、筛选和展示。结果中的每个条目都包含一个 `entity_id` 字段，因此你仍然可以分辨它来自哪个实体。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: |
  {{ merge_response(response) }}
type: list
output: |
  [
    {
      "start": "2024-03-15",
      "summary": "Meeting",
      "entity_id": "calendar.work",
      "value_key": "events",
    },
    {
      "start": "2024-03-15",
      "summary": "Dentist",
      "entity_id": "calendar.personal",
      "value_key": "events",
    },
  ]
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
merge_response(
    value: dict,
) -> list
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要合并的动作响应字典。每个键是一个实体 ID，每个值是一个包含该实体响应数据的字典。如果输入本身或任何实体的响应不是字典，则会收到错误 `Response is not a dictionary`。
  required: true
  type: map
{% endfunction_parameters %}

## 背景知识

- 为每个条目添加一个 `entity_id` 字段，以便在合并后分辨每个响应来自哪个实体。
- 某些响应恰好有一个包含列表的键，例如 `events`。在这种情况下，所有这些列表的条目会被合并为一个列表。每个条目还会获得一个 `value_key` 字段，其值为该键的名称，例如 `events`。
- 其他响应字典也可以使用，例如包含多个键的情况。此时每个实体的响应会成为列表中的一个条目。
- 结果不会排序。如果顺序很重要，请使用 [`sort`](/home-assistant/template-functions/sort/)。
- 空响应会返回空列表（`[]`）。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 合并来自多个日历的日历事件

调用面向多个日历的 `calendar.get_events`，并将所有事件合并为一个已排序的列表。

{% example %}
action: |
  action:
    - action: calendar.get_events
      target:
        entity_id:
          - calendar.work
          - calendar.personal
      data:
        duration:
          hours: 24
      response_variable: agenda
    - action: notify.mobile
      data:
        message: >
          Today's events:
          {% for event in merge_response(agenda) | sort(attribute="start") %}
          - {{ event.summary }} ({{ event.entity_id.split(".")[1] }})
          {% endfor %}
{% endexample %}

### 合并天气预报

将来自多个天气实体的预报合并为一个列表以便比较。

{% example %}
action: |
  action:
    - action: weather.get_forecasts
      target:
        entity_id:
          - weather.home
          - weather.office
      data:
        type: daily
      response_variable: forecasts
    - action: notify.mobile
      data:
        message: >
          {% for item in merge_response(forecasts) %}
          {{ item.entity_id }}: {{ item.temperature }}C
          {% endfor %}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
