---
title: "获取翻译后的状态：state_translated"
function_name: "state_translated"
description: "以您配置的语言返回实体的翻译后状态值。"
available_as:
  - function
  - filter
category: state
return_type: string
limited: false
since: "2023.9"
related_functions:
  - states
  - state_attr_translated
  - is_state
---

`state_translated` 模板函数返回 {% term entity %} 的状态，并翻译为 Home Assistant 中配置的语言。[`states`](/home-assistant/template-functions/states/) 返回原始状态值，而此函数返回界面中显示的本地化版本。原始状态是内部值，例如 `on`、`off` 或 `heat`。

当您希望在 {% term notifications %} 或仪表盘文本中包含实体状态，并使其与您配置的语言一致时，此函数非常有用。例如，如果您的 Home Assistant 设置为德语，`state_translated("climate.living_room")` 可能会返回 _"Heizen"_ 而不是 `heat`。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ state_translated("climate.living_room") }}'
type: string
output: Heat

---
filter: '{{ "climate.living_room" | state_translated }}'
type: string
output: Heat
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
state_translated(
    entity_id: str,
) -> str
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
entity_id:
  description: >
    要获取翻译后状态的实体 ID。以您配置的语言返回状态。如果实体不存在，则返回 `unknown`。
  required: true
  type: string
{% endfunction_parameters %}

## 背景知识

- 返回的文本取决于 Home Assistant 中配置的语言，因此将结果与固定的英文单词（如 `"Heat"`）进行比较，在语言更改后将无法匹配。请使用 [`states`](/home-assistant/template-functions/states/) 进行比较，并将 `state_translated` 保留用于显示。
- 语言来自 **设置** > **系统** > **常规**。用户配置文件中的语言不会产生影响。
- Home Assistant 首先查找来自实体所属集成的翻译。接着，它会尝试设备类别的翻译，然后是域的默认翻译。
- 如果您的语言没有翻译，则使用英文文本。如果完全不存在翻译，您将获得原始状态值。
- 状态 `unknown` 和 `unavailable` 会原样返回。它们永远不会被翻译。
- 如果实体不存在，结果为 `unknown`。格式错误的实体 ID 会导致错误。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 在通知中使用

以您配置的语言发送包含温控器状态的通知。

{% example %}
action: |
  action:
    - action: notify.mobile
      data:
        message: >
          The living room climate is
          {{ state_translated("climate.living_room") }}
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
