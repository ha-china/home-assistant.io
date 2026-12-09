---
title: "序列化为 JSON：to_json"
function_name: "to_json"
description: "将一个值序列化为 JSON 字符串。"
available_as:
  - filter
category: collection
return_type: string
limited: true
since: "0.7"
related_functions:
  - from_json
  - combine
---

`to_json` 过滤器将 Python 对象（如字典、列表、字符串或数字）转换为 JSON 格式的字符串。它与 [`from_json`](/home-assistant/template-functions/from_json/) 相反，后者是将 JSON 字符串解析回对象。

当您需要向外部服务发送结构化数据时，这至关重要。许多集成（如 MQTT、REST 和 webhook）都期望接收 JSON 格式的负载。例如，您可以用传感器数据构建一个字典，并将其转换为 JSON 以便通过 MQTT 发布，或者为 REST API 调用格式化负载。可选参数让您可以控制输出格式：`pretty_print` 添加缩进以提高可读性，`sort_keys` 按字母顺序排列键，`ensure_ascii` 转义非 ASCII 字符。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ {"temperature": 21.5, "humidity": 45} | to_json }}'
type: string
output: '{"temperature":21.5,"humidity":45}'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | to_json(
    ensure_ascii: bool = False,
    pretty_print: bool = False,
    sort_keys: bool = False,
) -> str
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
ensure_ascii:
  description: >
    如果为 `true`，输出中的所有非 ASCII 字符都会被转义。默认为 `false`，即允许 Unicode 字符原样通过。
  required: false
  default: "false"
  type: boolean
pretty_print:
  description: >
    如果为 `true`，输出将以缩进格式化以提高可读性。适用于调试或展示结构化数据。
  required: false
  default: "false"
  type: boolean
sort_keys:
  description: >
    如果为 `true`，字典键将在输出中按字母顺序排序。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 格式化缩进的输出

使用 `pretty_print` 以缩进格式化 JSON，使其在日志或仪表盘中更易于阅读。

{% example %}
template: |
  {{
    {"name": "Living Room", "temperature": 21.5}
    | to_json(pretty_print=true)
  }}
type: string
output: |
  {
    "name": "Living Room",
    "temperature": 21.5
  }
{% endexample %}

## 注意事项

- 默认情况下，输出中键和值之间没有空格，这非常适合 MQTT 或 API 负载，但可读性较差。调试时可开启 `pretty_print`。
- 无法进行 JSON 序列化的值（如 datetime 对象）会引发错误。请先将它们转换为字符串或数字。
- 除非设置 `sort_keys=true`，否则字典键将保持其原始顺序。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 通过 MQTT 发布传感器数据

根据传感器数值构建 JSON 负载，并将其发布到 MQTT 主题。

{% example %}
action: |
  action:
    - action: mqtt.publish
      data:
        topic: "home/sensors/living_room"
        payload: >
          {{
            {
              "temperature": states("sensor.living_room_temperature") | float,
              "humidity": states("sensor.living_room_humidity") | float,
              "timestamp": now() | as_timestamp | int
            } | to_json
          }}
{% endexample %}

### 向 REST API 发送数据

将字典格式化为 JSON，用于 RESTful 通知或 webhook。

{% example %}
action: |
  action:
    - action: rest_command.send_data
      data:
        payload: >
          {{
            {
              "event": "door_opened",
              "entity": "binary_sensor.front_door",
              "state": states("binary_sensor.front_door")
            } | to_json
          }}
{% endexample %}

### 排序键以获得一致的输出

当您需要确定性的输出时，请使用 `sort_keys`，例如在比较 JSON 字符串时。

{% example %}
template: '{{ {"z": 1, "a": 2, "m": 3} | to_json(sort_keys=true) }}'
type: string
output: '{"a":2,"m":3,"z":1}'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
