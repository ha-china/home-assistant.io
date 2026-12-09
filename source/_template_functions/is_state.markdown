---
title: "测试实体状态：is_state"
function_name: "is_state"
description: "测试实体（entity）是否处于特定状态。"
available_as:
  - function
  - test
category: state
return_type: boolean
limited: false
since: "0.7"
related_functions:
  - states
  - state_attr
  - is_state_attr
  - has_value
---

`is_state` 模板函数用于测试某个 {% term entity %} 是否处于特定状态。它返回 `true` 或 `false`。这可能是你最常使用的模板函数，也是检查某事物处于什么状态的推荐方式。

每当你需要根据 {% term device %} 或 {% term sensor %} 的当前状态做出决策时，`is_state` 就是正确的方式。报警器是否已布防？有人在家吗？门开着吗？洗衣机还在运行吗？这些都是关于实体状态的"是/否"问题，而 `is_state` 可以回答它们。它也比直接比较状态更安全，因为即使实体尚不存在（例如在 Home Assistant 启动期间），它也不会抛出错误，而是返回 `false`。

{% tip %}
自动化条件和触发器已经可以通过可视化编辑器检查实体的状态，无需模板。当你需要在模板表达式、通知消息或模板传感器中使用结果时，再使用 `is_state()`。
{% endtip %}

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ is_state("device_tracker.phone", "home") }}'
type: boolean
output: "true"

---
test: |
  {% if "device_tracker.phone" is is_state("home") %}
    Phone is home!
  {% endif %}
type: string
output: "Phone is home!"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
is_state(
    entity_id: str,
    state: str | list[str],
) -> bool
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
entity_id:
  description: 要检查的实体 ID。
  required: true
  type: string
state:
  description: >
    要比较的状态值。可以是单个字符串，也可以是字符串列表，只要与其中任意一个匹配即可。
  required: true
  type: [string, list]
{% endfunction_parameters %}

## 与多个状态进行比较

你可以传入一个状态列表进行比较。如果实体的状态与列表中的任意值匹配，该函数将返回 `true`。

{% example %}
template: '{{ is_state("vacuum.roborock", ["cleaning", "returning"]) }}'
type: boolean
output: "true"
{% endexample %}

## 需要知道的事

- 当实体不存在时返回 `false`（而不是报错），因此在启动期间比字符串比较更安全。
- 要比较的状态始终是字符串。数值状态需要用引号包裹，例如 `is_state("sensor.x", "25")`。
- 传入状态列表时，只要其中任意一个匹配就返回 `true`，相当于 OR 检查。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在自动化 {% term condition %} 中使用

仅当报警器处于离家布防状态时，才运行 {% term automation %} 的其余部分。

{% example %}
automation: |
  condition:
    - condition: template
      value_template: >
        {{ is_state("alarm_control_panel.home", "armed_away") }}
{% endexample %}

### 在通知中与 iif 结合使用

发送一条包含前门当前状态的 {% term notification %}，使用 [`iif`](/home-assistant/template-functions/iif/) 将状态转换为人类可读的词语。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The front door is
          {{
            iif(is_state("binary_sensor.front_door", "on"),
            "open", "closed")
          }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
