---
title: "设置默认值：default"
function_name: "default"
description: "如果变量未定义，则提供回退值。可选地还会替换 none、空值和 false 值。"
available_as:
  - filter
category: type
return_type: any
limited: true
since: "0.7"
related_functions:
  - defined
  - undefined
  - none
  - iif
---

当应用 `default` 过滤器的变量未定义时，`default` 过滤器会返回回退值。如果可选的 `boolean` 参数设置为 `true`，它还会替换假值（空字符串、`0`、`false`、`none` 和空集合）。这是最常用的模板过滤器之一。

在 Home Assistant 模板中，你经常需要处理可能因上下文而存在或不存在的变量。例如，{% term trigger %} 变量仅在 {% term automation %} 实际运行时才可用，而来自 {% jinja %}{% set %}{% endjinja %} 块的自定义变量可能有条件地定义。`default` 过滤器让你能够编写稳健的模板，即使某些输入缺失或为空，也始终能生成可用的值。

{% include template_functions/usage.md %}

{% template_function_usage %}
filter: '{{ my_variable | default("fallback") }}'
type: string
output: "fallback"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
value | default(
    default_value: Any = "",
    boolean: bool = false,
) -> Any
```

### 函数参数

以下参数可传递给此过滤器。

{% function_parameters %}
default_value:
  description: >
    当输入未定义（或当 `boolean` 为 `true` 时为假值）时要返回的值。默认为空字符串。
  required: false
  default: '""'
  type: any
boolean:
  description: >
    如果为 `true`，过滤器还会将假值（`false`、`0`、`none`、空字符串和空集合）替换为默认值。如果为 `false`（默认值），则只替换未定义的变量。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 处理未定义变量

当变量尚未定义时，`default` 过滤器会返回回退值，而不是引发错误。

{% example %}
template: '{{ undefined_var | default("no value") }}'
title: 未定义变量获得回退值
type: string
output: "no value"
{% endexample %}

## 使用布尔模式替换假值

当 `boolean` 设置为 `true` 时，过滤器还会替换空字符串、`0`、`false`、`none` 和空列表。

{% example %}
template: '{{ "" | default("empty!", true) }}'
title: 布尔模式下空字符串被替换
type: string
output: "empty!"
{% endexample %}

{% example %}
template: '{{ 0 | default(42, true) }}'
title: 布尔模式下零被替换
type: integer
output: "42"
{% endexample %}

## 须知

- 如果不使用 `boolean=true`，默认值只对未定义变量生效。`None`、空字符串和 `0` 会原样通过。
- `default_value` 的默认值是空字符串，而不是 `None`。
- `default` 无法保护未定义值上的属性链。例如，如果 `trigger` 未定义，`{{ trigger.to_state.state | default("unknown") }}` 会在 `default` 运行前引发错误。
- 这不会捕获 `unavailable` 或 `unknown` 实体状态，因为它们是已定义的字符串。对于这些情况，请结合使用 [`has_value`](/home-assistant/template-functions/has_value/) 或 [`float`](/home-assistant/template-functions/float/)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 安全访问触发器数据

{% term Trigger %} 变量仅在 {% term automation %} 运行时才可用。在自动化之外测试模板时，`trigger` 未定义。此时读取 `trigger.to_state` 会在 `default` 运行前引发错误。某些触发器也没有 `to_state`，例如当你选择 **运行动作** 时。而当实体被移除时，`to_state` 为 `none`。此示例涵盖所有三种情况。`default(none)` 会将缺失的 `to_state` 转换为 `none`，因此日志中不会出现警告。

{% example %}
template: |
  {% set to_state = trigger.to_state | default(none)
       if trigger is defined else none %}
  {{ to_state.state if to_state else "unknown" }}
title: 安全访问触发器状态
type: string
output: "unknown"
{% endexample %}

### 提供默认传感器值

当实体可能没有特定属性时，提供合理的默认值。`state_attr` 对缺失的属性返回 `none`。将 `true` 作为第二个参数传入，以便 `default` 也替换 `none`。

{% example %}
template: |
  {{
    state_attr("climate.living_room", "preset_mode")
    | default("none", true)
  }}
type: string
output: "comfort"
{% endexample %}

### 数值状态的回退值

`states` 始终返回文本，即使实体缺失也是如此。在这种情况下它返回 `unknown`，因此 `default` 没有可替换的内容。为确保计算不会失败，请改用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 的默认参数。

{% example %}
template: |
  {{ states("sensor.temperature") | float(0) + 5 }}
type: float
output: "26.5"
{% endexample %}

### 在自动化动作中使用

当名称未设置时，设置一条带有回退问候语的通知消息。空的文本辅助元素的状态为空字符串。将 `true` 作为第二个参数传入，以便 `default` 也替换空字符串。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          Hello {{ states("input_text.user_name") | default("friend", true) }}!
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
