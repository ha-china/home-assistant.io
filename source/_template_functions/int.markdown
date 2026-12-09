---
title: "转换为整数：int"
function_name: "int"
description: "将值转换为整数，转换失败时可返回可选的默认值。"
available_as:
  - function
  - filter
category: type
return_type: integer
limited: true
since: "0.7"
related_functions:
  - float
  - is_number
  - round
  - bool
---

`int` 模板函数将值转换为整数（整型数字）。如果值无法转换，`int` 会引发错误。如果你提供了默认值，则会返回默认值。与 [`float`](/home-assistant/template-functions/float/) 一样，提供默认值后，就可以安全地用于有时可能无效的 {% term sensor %} 值。

在 Home Assistant 中，所有 {% term entity %} 状态都以字符串形式存储。当你需要用整数进行数学运算、比较或传递给 {% term action %} 时，需要先进行转换。`int` 函数还支持 `base` 参数，用于转换十六进制、八进制或二进制字符串。如果你需要小数精度，请改用 [`float`](/home-assistant/template-functions/float/)。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ int("42") }}'
type: integer
output: "42"

---
filter: '{{ states("sensor.battery_level") | int }}'
type: integer
output: "87"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
int(
    value: Any,
    default: Any,
    base: int = 10,
) -> int | Any
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
value:
  description: >
    要转换为整数的值。表示数字的字符串（如 `42` 或 `21.5`）会被转换。非数值（如 `none`）会引发错误，除非提供了默认值。
  required: true
  type: any
default:
  description: >
    转换失败时返回的值，例如 `0`。如果省略 `default` 且转换失败，`int` 会引发错误，模板也会失败。最好始终设置 `default`。
  required: false
  type: any
base:
  description: >
    转换时使用的进制。默认为 `10`（十进制）。十六进制使用 `16`，八进制使用 `8`，二进制使用 `2`。
  required: false
  default: "10"
  type: integer
{% endfunction_parameters %}

## 使用默认值

由于 {% term sensor %} 状态可能是 `unavailable` 或 `unknown`，请始终提供默认值，以防止 {% term template %} 失效。

{% example %}
template: '{{ states("sensor.battery_level") | int(0) }}'
title: 使用默认值的安全转换
type: integer
output: "87"
{% endexample %}

## 从其他进制转换

使用 `base` 参数转换十六进制、八进制或二进制字符串。

{% example %}
template: '{{ int("ff", base=16) }}'
title: 将十六进制转换为整数
type: integer
output: "255"
{% endexample %}

{% example %}
template: '{{ int("0b1010", base=2) }}'
title: 将二进制转换为整数
type: integer
output: "10"
{% endexample %}

## 注意事项

- 浮点数会向零截断，而不是四舍五入。`2.9 | int` 结果为 `2`，`-2.9 | int` 结果为 `-2`。如果需要四舍五入，请先使用 [`round`](/home-assistant/template-functions/round/)。
- 带小数的字符串也会被截断。`"21.5" | int` 结果为 `21`，`"1e3" | int` 结果为 `1000`。
- 布尔值 `true` 转换为 `1`，`false` 转换为 `0`。
- 带前缀的字符串（如 `"0x1A"`）在不指定 `base` 时会引发错误。请使用 `base=16`，或使用 `base=0` 自动检测前缀。
- `base` 参数仅适用于字符串输入。对数字使用 `base=16` 不会对其进行转换。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 根据传感器设置灯光亮度

将 {% term entity %} 状态用作灯光的亮度值。`int` 过滤器将字符串状态转换为适用于亮度属性的整数。

{% example %}
action: |
  action:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness: >
          {{ states("sensor.ambient_light") | int(128) }}
{% endexample %}

### 使用整数运算统计项目

计算自计数器上次重置以来已经过了多少个完整小时。

{% example %}
template: |
  {{
    ((as_timestamp(now())
      - as_timestamp(states.counter.runtime.last_changed)) / 3600)
    | int(0)
  }}
type: integer
output: "3"
{% endexample %}

### 在条件中使用

仅在电池电量高于阈值时才继续执行。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ states("sensor.phone_battery") | int(0) > 20 }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
