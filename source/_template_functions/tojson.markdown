---
title: "序列化为 JSON：tojson"
function_name: "tojson"
description: "将值序列化为 JSON 格式的字符串。"
available_as:
  - filter
category: type
return_type: string
limited: true
since: "0.7"
related_functions:
  - to_json
  - from_json
---

`tojson` 过滤器将值（如字典、列表、字符串或数字）转换为 JSON 格式的字符串。这是 Jinja 的标准 `tojson` 过滤器。它接受一个可选的 `indent` 参数，用于以缩进方式美化输出。

当您需要为外部服务生成 JSON 输出或进行调试时，此过滤器非常有用。如果您需要对输出进行更多控制，请改用 [`to_json`](/home-assistant/template-functions/to_json/) 过滤器。它提供了额外的选项，例如保留特殊字符原样不变。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ {"temperature": 21.5, "unit": "C"} | tojson }}'
type: string
output: '{"temperature": 21.5, "unit": "C"}'
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | tojson(
    indent: int | None = None,
) -> str
```

### 函数参数

以下参数可以提供给此过滤器。

{% function_parameters %}
indent:
  description: >
    美化输出时用于缩进的空格数。设置为 `none`（默认值）时，输出为紧凑格式，没有额外的空白。
  required: false
  default: "none"
  type: integer
{% endfunction_parameters %}

## 美化输出

使用 `indent` 参数以缩进方式格式化 JSON，提高可读性。

{% example %}
template: |
  {{ {"name": "Living Room", "temperature": 21.5} | tojson(indent=2) }}
title: 使用 2 空格缩进进行美化输出
type: string
output: |
  {
    "name": "Living Room",
    "temperature": 21.5
  }
{% endexample %}

## 注意事项

- 默认输出中每个逗号和冒号后都有一个空格，这与 [`to_json`](/home-assistant/template-functions/to_json/) 不同，后者生成紧凑的字符串。
- 字典的键总是按字母顺序排序。
- 某些字符会被转义：`<`、`>`、`&` 和 `'` 会变成 `\u003c`、`\u003e`、`\u0026` 和 `\u0027`。这使得输出可以安全地放置在 HTML 文本、`<script>` 元素或使用单引号的 HTML 属性中。双引号不会被转义，因此不要将输出放置在使用双引号的属性中。
- ASCII 范围之外的字符也会被转义。例如，`°C` 会变成 `\u00b0C`。要保留这些字符原样不变，请使用 [`to_json`](/home-assistant/template-functions/to_json/)。
- 日期和时间值以及状态对象无法被转换，否则会导致错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 通过 MQTT 发送 JSON 载荷

从{% term sensor %}的值构建一个字典，并将其序列化以用于 MQTT 发布动作。

{% example %}
action: |
  action:
    - action: mqtt.publish
      data:
        topic: "home/sensors"
        payload: >
          {{
            {
              "temperature": states("sensor.temperature") | float,
              "humidity": states("sensor.humidity") | float
            } | tojson
          }}
{% endexample %}

### 序列化列表

将值列表转换为 JSON 数组字符串。

{% example %}
template: '{{ ["on", "off", "on"] | tojson }}'
type: string
output: '["on", "off", "on"]'
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
