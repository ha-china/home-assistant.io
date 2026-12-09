---
title: "解析 JSON 字符串：from_json"
function_name: "from_json"
description: "将 JSON 字符串解析为 Python 对象。"
available_as:
  - filter
category: collection
return_type: any
limited: true
since: "0.7"
related_functions:
  - to_json
  - combine
---

`from_json` 过滤器接收一个 JSON 格式的字符串，并将其解析为 Python 对象（字典、列表、字符串、数字或布尔值）。它与 [`to_json`](/home-assistant/template-functions/to_json/) 相反，后者是将对象转换为 JSON 字符串。

在处理从外部服务接收的数据时，这至关重要。许多集成将 JSON 数据以字符串形式存储在{% term entity %}状态或属性中。例如，MQTT 消息、REST 传感器响应和 webhook 负载通常以 JSON 字符串的形式到达，你需要先解析它们才能访问其中的各个值。解析后，你可以使用标准的字典和列表操作来提取所需的数据。可选的 [`default`](/home-assistant/template-functions/default/) 参数让你可以在 JSON 无效时提供一个回退值，从而避免{% term templates %}中出现错误。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ ''{"temperature": 21.5, "humidity": 45}'' | from_json }}'
type: dict
output: "{'temperature': 21.5, 'humidity': 45}"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | from_json(
    default: Any = <raises error>,
) -> Any
```

### 函数参数

可以为该过滤器提供以下参数。

{% function_parameters %}
default:
  description: >
    当 JSON 字符串无效或无法解析时返回的值。如果未提供，则在输入无效时会引发错误。
  required: false
  type: any
{% endfunction_parameters %}

## 使用默认值

如果输入可能不是有效的 JSON，请提供一个默认值以避免错误。

{% example %}
template: '{{ "not valid json" | from_json(default={}) }}'
type: dict
output: "{}"
{% endexample %}

## 值得了解的信息

- 如果不提供默认值，无效的 JSON 会引发错误，这可能会破坏你的模板。
- JSON 仅使用双引号。像 `'{"a": 1}'` 这样的单引号字符串需要包裹一个内部本身使用双引号的字符串。
- 返回匹配的 Python 类型：对象变为 dict，数组变为 list，`null` 变为 `None`。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 解析 MQTT 消息

从 JSON 格式的 MQTT 传感器负载中提取一个值。

{% example %}
template: |
  {% set payload = states("sensor.mqtt_sensor") | from_json %}
  Temperature: {{ payload.temperature }}
  Humidity: {{ payload.humidity }}
type: string
output: |
  Temperature: 21.5
  Humidity: 45
{% endexample %}

### 解析 REST 传感器响应

访问以 JSON 字符串形式存储的 REST API 响应中的嵌套数据。

{% example %}
template: |
  {% set data = states("sensor.api_response") | from_json %}
  {{ data.results | map(attribute="name") | list }}
type: list
output: '["Item A", "Item B", "Item C"]'
{% endexample %}

### 使用默认值进行安全解析

在处理可能并非总是有效 JSON 的数据时，使用默认值可以让你的{% term template %}保持正常工作。

{% example %}
template: |
  {% set data = states("sensor.maybe_json")
     | from_json(default={"status": "unknown"}) %}
  Status: {{ data.status }}
type: string
output: "Status: unknown"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
