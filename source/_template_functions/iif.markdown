---
title: "立即 if（三元表达式）：iif"
function_name: "iif"
description: "在单个表达式中实现基本 if/else 逻辑的简写方式。"
available_as:
  - function
  - filter
category: functional
return_type: any
limited: true
since: "2021.12"
related_functions:
  - is_state
  - states
---

`iif` 模板函数是 if/else 逻辑的简写形式。给它一个条件和两个值，条件为真时返回第一个值，为假时返回第二个值。可以把它想象成问一个是/否问题：_"这是真的吗？如果是，给我这个。如果不是，给我那个。"_

在 Home Assistant 的许多地方，你会希望根据某个事物的当前 {% term state %} 来改变显示或发送的内容。也许你想让 {% term notification %} 根据实际状态显示 _"车库是开着的"_ 或 _"车库是关着的"_。或者你想在家时把灯光亮度设为 100，离家时设为 30。或者在仪表盘上显示 _"已布防"_ 或 _"已撤防"_。这些都是基于条件在两个值之间做选择，而 `iif` 正是为此而设计的。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ iif(states("sensor.temperature") | float > 25, "warm", "cool") }}'
type: string
output: warm

---
filter: '{{ is_state("binary_sensor.front_door", "on") | iif("open", "closed") }}'
type: string
output: open
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
iif(
    condition: Any,
    if_true: Any = True,
    if_false: Any = False,
    if_none: Any = None,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
condition:
  description: >
    要作为布尔值进行求值的值。真值返回 `if_true`，假值返回 `if_false`。
  required: true
  type: any
if_true:
  description: 条件为真时返回的值。
  required: false
  default: "True"
  type: any
if_false:
  description: 条件为假时返回的值。
  required: false
  default: "False"
  type: any
if_none:
  description: >
    条件为 `None` 时返回的值。如果未提供，`None` 将被视为假值并返回 `if_false`。
  required: false
  type: any
{% endfunction_parameters %}

## 与 if 块的比较

`iif` 用单个表达式替代了多行的 {% jinja %}{% if %}{% endjinja %} 块。以下两个 {% term templates %} 产生相同的结果：

{% example %}
template: |
  {% if is_state("binary_sensor.front_door", "on") %}
    open
  {% else %}
    closed
  {% endif %}
title: 使用 if 块
type: string
output: open
{% endexample %}

{% example %}
template: |
  {{ is_state("binary_sensor.front_door", "on") | iif("open", "closed") }}
title: 使用 iif
type: string
output: open
{% endexample %}

当你需要在两个值之间做选择时，使用 `iif`。对于包含多个分支的更复杂逻辑，请改用 {% jinja %}{% if %}{% endjinja %} / {% jinja %}{% elif %}{% endjinja %} / {% jinja %}{% else %}{% endjinja %}。

## 需要了解的事项

- 所有参数都会被求值，即使是没有被返回的那个分支。当某个分支可能引发错误时，请使用 `if`/`else` 块。
- 只有在你传入 `if_none` 时，`None` 才会被单独处理。否则它会被视为假值。
- 像 `0`、空字符串和空列表这样的值都是假值，因此它们会返回 `if_false`，而不是 `if_none`。

{% include template_functions/try_it.md %}

## 注意事项

### 所有参数总是会被求值

与 {% jinja %}{% if %}{% endjinja %} 块不同，`iif` 在决定返回哪个值之前会对_所有_参数进行求值。这意味着无论条件如何，`if_true` 和 `if_false` 的值都会被计算。

在实践中，这很少成为问题，因为大多数参数都是普通的字符串或数字。但如果你的参数包含可能失败的表达式，请注意这一点：

{% example %}
template: |
  {{
    has_value("sensor.temperature")
    | iif(
        states("sensor.temperature") | float,
        "unavailable"
      )
  }}
title: 这可能会导致错误
{% endexample %}

在这种情况下，请改用 {% jinja %}{% if %}{% endjinja %} 块：

{% example %}
template: |
  {% if has_value("sensor.temperature") %}
    {{ states("sensor.temperature") | float }}
  {% else %}
    unavailable
  {% endif %}
title: 更安全的替代方案
{% endexample %}

### None 与其他假值的区别

像 `0`、空字符串和 `false` 这样的值都是假值。它们返回 `if_false` 的值，而不是 `if_none` 的值。只有字面量 `None` 才会触发 `if_none` 参数。如果你需要区分 `0` 和 `None`，必须使用 `if_none` 参数。

{% include template_functions/more_examples.md %}

### 动态通知消息

发送一条通知，其消息内容根据车库门的状态而变化。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The garage door is
          {{ is_state("cover.garage", "open") | iif("open", "closed") }}.
          {{
            is_state("cover.garage", "open")
            | iif("You might want to close it.", "")
          }}
{% endexample %}

### 处理 None 值

默认情况下，`None` 被视为假值并返回 `if_false` 的值。使用第三个参数可以单独处理 `None`。当传感器的属性可能不存在时，这非常有用。

{% example %}
template: |
  {{
    state_attr("sensor.weather", "temperature")
    | iif("has temp", "no temp", "sensor unavailable")
  }}
{% endexample %}

这将返回：
- 当属性为真值（如 `21.5`）时返回 `has temp`
- 当属性为假值（如 `0`）时返回 `no temp`
- 当属性为 `None`（不存在）时返回 `sensor unavailable`

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
