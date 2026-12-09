---
title: "获取实体状态：states"
function_name: "states"
description: "返回实体的状态值，或让你遍历所有实体状态。"
available_as:
  - function
  - filter
category: state
return_type: string
limited: false
since: "0.7"
related_functions:
  - is_state
  - state_attr
  - has_value
  - expand
---

`states` 模板函数以文本值的形式返回某个{% term entity %}的当前状态。例如，灯可能返回 `on` 或 `off`，温度{% term sensor %}可能返回 `21.5`，人可能返回 `home` 或 `away`。

这是 Home Assistant 中最基础的模板函数。每当你想读取传感器的显示值、检查某个{% term device %}是否开启，或在{% term notification %}或计算中使用某个值时，都会用到 `states()`。它也是一种安全的读取状态的方式。如果实体不存在，它会返回 `unknown` 而不会引发错误。

{% tip %}
对于仪表盘，[Tile 卡片](/home-assistant/dashboards/tile/)无需任何模板即可显示实体的状态。当你需要在自动化、通知消息或其他模板中使用该值时，再使用 `states()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ states("sensor.living_room_temperature") }}'
type: string
output: "21.5"

---
filter: '{{ "sensor.living_room_temperature" | states }}'
type: string
output: "21.5"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
states(
    entity_id: str,
    rounded: bool = False,
    with_unit: bool = False,
) -> str
```

### 函数参数

以下参数可以提供给此函数。

{% function_parameters %}
entity_id:
  description: >
    要获取状态的实体 ID。以字符串形式返回状态，如果实体不存在或 ID 格式错误，则返回 `unknown`。
  required: true
  type: string
rounded:
  description: >
    当为 `true` 时，传感器实体的状态会四舍五入到其显示精度，即 UI 中显示的相同舍入方式。你可以在传感器的设置中设置显示精度，或由集成建议一个。其他实体的状态保持不变。省略时，跟随 `with_unit`。
  required: false
  default: "false"
  type: boolean
with_unit:
  description: >
    当为 `true` 时，在状态后添加一个空格和实体的测量单位，例如 `21.5 °C`。除非显式设置了 `rounded`，否则隐含 `rounded`。
  required: false
  default: "false"
  type: boolean
{% endfunction_parameters %}

## 遍历状态

你也可以不带参数使用 `states` 来遍历所有实体，或使用 `states.domain` 来遍历特定域的实体。

{% example %}
template: |
  {% for state in states.sensor %}
    {{ state.entity_id }}: {{ state.state }}
  {% endfor %}
{% endexample %}

{% tip %}

不确定实体处于什么状态？前往 {% my tools_states title="**Settings** > **Tools** > **States**" %} 查看系统中每个实体的当前状态和所有属性。

{% endtip %}

## 重要：状态始终是字符串

`states()` 返回的值始终是文本字符串，即使是数值型传感器也是如此。如果你需要用它进行数学运算，请先使用 `| float` 或 `| int` 进行转换。

{% example %}
template: '{{ states("sensor.living_room_temperature") | float(0) + 1 }}'
type: float
output: "22.5"
{% endexample %}

## 需要知道的事项

- 当实体不存在时，返回文本 `unknown`，而不是 `None`，也不会报错。
- 结果始终是字符串，即使是数值型传感器。在进行数学运算前，请使用 [`float`](/home-assistant/template-functions/float/) 或 [`int`](/home-assistant/template-functions/int/) 进行转换。
- 对不存在的实体使用 `states.sensor.name.state`（点号表示法）会得到空值并记录一条警告。错误可能发生在下一步，例如当你使用 `| float` 转换空值时。而使用 `states("sensor.name")`，你会得到 `unknown`。
- 在启动期间，或当实体不可用时，状态为 `unknown` 或 `unavailable`。在没有默认值的情况下使用 `| float` 转换该文本会导致错误。请添加默认值，例如 `| float(0)`，或先使用 [`has_value`](/home-assistant/template-functions/has_value/) 检查实体。
- 当你遍历状态时，实体的顺序是不确定的。它们不会被排序。
- 在没有触发器的模板实体中，遍历状态的更新频率较低。遍历所有状态（`states`）最多每分钟更新一次。遍历单个域（如 `states.light`）最多每秒更新一次。对模板中直接提到的实体的更改仍会立即更新它。详情请参阅[更新速率限制](/home-assistant/integrations/template/#rate-limiting-updates)。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在通知中使用传感器值

在通知消息中包含当前温度读数。使用 `with_unit=true` 自动附加实体的测量单位，这样输出将使用传感器报告的任何单位（°C、°F、K），而无需硬编码。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The temperature is {{ states("sensor.outside_temperature", with_unit=true) }}
{% endexample %}

### 在执行操作前检查数值

读取传感器值，将其转换为数字，并在{% term condition %}中使用它。

{% example %}
template: '{{ states("sensor.humidity") | float(0) > 70 }}'
type: boolean
output: "true"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
