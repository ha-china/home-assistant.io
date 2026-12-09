---
title: "获取配置条目属性：config_entry_attr"
function_name: "config_entry_attr"
description: "从配置条目中获取特定属性。"
available_as:
  - function
  - filter
category: entity
return_type: any
limited: true
since: "2023.3"
related_functions:
  - config_entry_id
  - integration_entities
  - state_attr
---
`config_entry_attr` 模板函数根据配置条目 ID 从配置条目中返回特定属性。您可以检索 `domain`、`title`、`state`、`source`、`disabled_by` 和 `pref_disable_polling` 等属性。如果配置条目不存在，则返回 `None`。

这对于检查 {% term entities %} 背后的配置非常有用。例如，您可能想检查某个配置条目是否仍已加载并正常工作、查明它属于哪个 {% term integration %} 域，或者在 {% term notification %} 中显示配置条目的标题。结合 [`config_entry_id`](/home-assistant/template-functions/config_entry_id/)，您可以将任何实体追溯到其配置条目，并读取有关它的详细信息。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ config_entry_attr("01234567890abcdef01234567890abcd", "title") }}'
type: string
output: "Living Room Hue Bridge"

---
filter: '{{ "01234567890abcdef01234567890abcd" | config_entry_attr("title") }}'
type: string
output: "Living Room Hue Bridge"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
config_entry_attr(
    config_entry_id: str,
    attr_name: str,
) -> Any
```

### 函数参数

可以为该函数提供以下参数。

{% function_parameters %}
config_entry_id:
  description: >
    要查找的配置条目 ID。您可以从 [`config_entry_id`](/home-assistant/template-functions/config_entry_id/) 获取该 ID。
  required: true
  type: string
attr_name:
  description: >
    要检索的属性。必须是以下之一：`domain`、`title`、`state`、`source`、`disabled_by` 或 `pref_disable_polling`。
  required: true
  type: string
{% endfunction_parameters %}

## 可用属性

可以从配置条目中检索以下属性：

- `domain`：集成域（例如 `hue`、`zwave_js`）。
- `title`：配置条目的用户自定义标题。
- `state`：配置条目的当前状态（例如 `loaded`、`setup_error`、`not_loaded`）。
- `source`：配置条目的创建方式（例如 `user`、`discovery`）。
- `disabled_by`：配置条目被禁用的原因，如果未禁用则为 `None`。
- `pref_disable_polling`：是否已为此配置条目禁用轮询。

## 注意事项

- 当配置条目不存在时，返回 `None`。
- 仅允许使用上面列出的固定属性名称。任何其他属性名称都会导致错误**无效的配置条目属性**，即使该配置条目不存在也是如此。
- 配置条目 ID 必须是文本。如果它是 `None`，模板将失败并出现错误**必须提供配置条目 ID**。例如，当您为在 YAML 中设置的实体传入 [`config_entry_id`](/home-assistant/template-functions/config_entry_id/) 的结果时，就会发生这种情况，因为该实体没有配置条目。
- 输入的是配置条目 ID，而不是实体 ID。请先使用 [`config_entry_id`](/home-assistant/template-functions/config_entry_id/) 从实体进行解析。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 从实体检查配置条目的状态

查找实体背后的配置条目并检查其状态，以查看集成是否正在运行。

{% example %}
template: |
  {% set entry_id = config_entry_id("light.living_room") %}
  {{ config_entry_attr(entry_id, "state") }}
type: string
output: "loaded"
{% endexample %}

### 获取实体的集成域

查明哪个集成负责特定实体。

{% example %}
template: |
  {% set entry_id = config_entry_id("sensor.power_meter") %}
  {{ config_entry_attr(entry_id, "domain") }}
type: string
output: "shelly"
{% endexample %}

### 检查配置条目是否为自动发现

确定配置条目是手动设置的，还是自动发现的。

{% example %}
template: |
  {% set entry_id = config_entry_id("light.bedroom") %}
  {{ config_entry_attr(entry_id, "source") }}
type: string
output: "discovery"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
