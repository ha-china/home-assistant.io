---
title: "连接循环迭代：joiner"
function_name: "joiner"
description: "创建一个辅助元素，用分隔符连接循环迭代，首次调用时返回空字符串。"
available_as:
  - function
category: functional
return_type: joiner
limited: true
since: "0.7"
related_functions:
  - cycler
  - range
---

`joiner` 模板函数会创建一个小型辅助对象，用于在循环中用分隔符连接各项。当你调用 joiner 时，它第一次返回空字符串，之后的每次调用都返回分隔符字符串。这避免了在循环中构建带分隔符的字符串时常见的开头或结尾多出分隔符的问题。

当你需要对各项之间的分隔方式进行更多控制时，这为 [`join`](/home-assistant/template-functions/join/) 过滤器提供了一种替代方案。例如，如果你在循环中有条件地包含某些项，[`join`](/home-assistant/template-functions/join/) 过滤器可能无法正常工作，因为它作用于完整列表。而 `joiner` 只会在实际渲染的项之间输出分隔符。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: |
  {% set sep = joiner(", ") %}
  {% for item in ["apple", "banana", "cherry"] %}
    {{ sep() }}{{ item }}
  {% endfor %}
type: string
output: "apple, banana, cherry"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
joiner(
    separator: str = ", ",
) -> Joiner
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
separator:
  description: >
    插入到各项之间的字符串。默认为 `", "`。
  required: false
  default: '", "'
  type: string
{% endfunction_parameters %}

## 良好实践

- 第一次调用返回空字符串，因此你可以把它放在每一项之前，而不用担心开头出现分隔符。
- 默认分隔符是 `", "`，带有一个尾随空格。
- 每个循环都必须创建一个新的 `joiner()`。跨循环复用同一个会从上次停止的地方继续计数。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 有条件地连接处于活动状态的传感器

构建一个仅包含处于开启状态的传感器的字符串，并正确分隔。

{% example %}
template: |
  {% set sep = joiner(" | ") %}
  {% for entity in ["binary_sensor.front_door", "binary_sensor.back_door",
                    "binary_sensor.garage"] %}
    {% if is_state(entity, "on") %}
      {{ sep() }}{{ state_attr(entity, "friendly_name") }}
    {% endif %}
  {% endfor %}
type: string
output: "Front Door | Garage"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
