---
title: "解析版本字符串：version"
function_name: "version"
description: "将字符串转换为支持比较运算符的版本对象。"
available_as:
  - function
  - filter
category: functional
return_type: AwesomeVersion
limited: true
since: "2023.4"
related_functions:
  - states
---

`version` 模板函数将字符串转换为一个可以与其他版本对象进行比较的版本对象。它不是将版本字符串当作纯文本来比较（那样 `9.0` 会错误地排在 `10.0` 之后），而是能够理解语义化版本并进行正确比较。

当你的{% term devices %}或软件以{% term sensor %}值的形式报告其固件或软件版本时，这会非常有用。例如，你可能想检查设备的固件是否过时、在检测到新版本时触发{% term automation %}，或者按版本号筛选设备列表。版本对象可以处理常见的版本格式，如 `1.2.3`、`2024.1.0` 和 `1.0.0-beta`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ version("2.1.0") > version("2.0.0") }}'
type: boolean
output: "true"

---
filter: '{{ "2.1.0" | version > "2.0.0" | version }}'
type: boolean
output: "true"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
version(
    value: str,
) -> AwesomeVersion
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
value:
  description: >
    要解析的版本字符串。支持常见格式，如 `1.2.3`、`2024.1.0` 或 `1.0-beta`。
  required: true
  type: string
{% endfunction_parameters %}

## 比较版本

版本对象支持所有比较运算符。这比直接比较版本字符串安全得多，因为字符串比较会认为 `9.0` 大于 `10.0`。

{% example %}
template: |
  {{ version("10.0") > version("9.0") }}
title: 正确的版本比较
type: boolean
output: "true"
{% endexample %}

{% example %}
template: |
  {{ "10.0" > "9.0" }}
title: 错误的字符串比较
type: boolean
output: "false"
{% endexample %}

## 需要了解的内容

- 你可以将版本对象与纯字符串进行比较，顺序不限。例如，`version("2099.9.9") < "2099.9.10"` 的结果是 `true`。
- 版本解析非常宽松，从不失败，即使对于 `unknown` 这样的文本也是如此。不常见的格式可能会以你意想不到的方式解析，因此请用真实值测试你的比较。
- 如果任意一侧不是有效版本，比较运算符 `<`、`>`、`<=` 和 `>=` 会引发错误。当传感器状态为 `unavailable` 或 `unknown` 时就会发生这种情况。为避免此问题，请先检查状态，例如使用 [`has_value`](/home-assistant/template-functions/has_value/)。`==` 比较永远不会引发错误。
- 当你输出版本对象时，它会显示版本文本。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 检查固件是否为最新

将设备当前的固件版本与所需的最低版本进行比较。

{% example %}
template: |
  {% set current = states("sensor.device_firmware") | version %}
  {% set required = version("3.2.0") %}
  {% if current >= required %}
    Firmware is up to date
  {% else %}
    Firmware update required
  {% endif %}
type: string
output: "Firmware is up to date"
{% endexample %}

### 版本变更时通知

检测软件版本是否已提升，这可能表明已安装了更新。

{% example %}
template: |
  {{ version("2024.4.0") > version("2024.3.1") }}
title: 检查是否有更新的版本
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
