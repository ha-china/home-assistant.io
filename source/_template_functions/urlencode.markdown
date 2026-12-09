---
title: "对值进行 URL 编码：urlencode"
function_name: "urlencode"
description: "对由值组成的字典进行 URL 编码，以便在 HTTP 请求中使用。"
available_as:
  - function
category: strings
return_type: string
limited: true
since: "0.117"
related_functions:
  - slugify
  - ordinal
---

`urlencode` 模板函数将键值对组成的字典转换为 URL 编码的查询字符串。这是 Home Assistant 对默认 `urlencode` 过滤器的重写版本，专门设计用于处理字典以构建 HTTP 请求参数。

在{% term automations %}和{% term scripts %}中构建用于 REST 命令、webhook 或 API 调用的 URL 时，这个函数非常有用。例如，您可能需要向外部服务发送带有正确编码参数的数据，或者为 webhook URL 构建查询字符串。该函数会确保值中的特殊字符被正确转义，从而能够正确传输。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ urlencode({"name": "Living Room", "value": "23.5"}) }}'
type: string
output: name=Living+Room&value=23.5
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
urlencode(
    value: dict,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    一个由键值对组成的字典，将被编码为 URL 查询字符串格式。键和值用 `=` 连接，各键值对之间用 `&` 分隔。
  required: true
  type: map
{% endfunction_parameters %}

## 需要了解的信息

- 值中的空格会被编码为 `+`，而不是 `%20`。大多数服务器两者都接受，但如果您特别需要 `%20`，请在此之后自行替换。
- 仅接受字典。若要编码单个字符串（例如 URL 路径片段），请手动处理，或在合适的情况下使用 [`slugify`](/home-assistant/template-functions/slugify/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 构建带参数的 webhook URL

构建一个包含编码查询参数的完整 URL，用于调用外部 webhook。

{% example %}
template: |
  {{
    "https://example.com/webhook?" ~ urlencode({
      "token": "abc123",
      "message": "Front door opened",
      "room": "Living Room"
    })
  }}
type: string
output: "https://example.com/webhook?token=abc123&message=Front+door+opened&room=Living+Room"
{% endexample %}

### 将传感器数据发送到外部服务

将传感器值编码为查询字符串，以便在 REST 命令中使用。

{% example %}
action: |
  action:
    - action: rest_command.send_data
      data:
        payload: >
          {{
            urlencode({
              "temperature": states("sensor.temperature"),
              "humidity": states("sensor.humidity"),
              "location": "home"
            })
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
