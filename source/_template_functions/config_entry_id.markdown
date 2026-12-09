---
title: "获取配置条目 ID：config_entry_id"
function_name: "config_entry_id"
description: "从实体 ID 获取配置条目 ID。"
available_as:
  - function
  - filter
category: entity
return_type: "string or None"
limited: true
since: "2023.3"
related_functions:
  - config_entry_attr
  - integration_entities
  - entity_name
---

`config_entry_id` 模板函数返回某个 {% term entity %} 所属的配置条目 ID。每个由 {% term integration %} 创建的实体都与一个配置条目相关联，这个函数可以让你查询这种关联关系。如果该实体不存在于注册表中，则返回 `None`。

当你需要使用 [`config_entry_attr`](/home-assistant/template-functions/config_entry_attr/) 查询某个实体背后的配置条目的详细信息时，这个函数很有用。例如，你可能想知道某个实体来自哪个集成域、检查该配置条目是否仍处于活动状态，或者按配置条目对实体进行分组。它在调试时也很有帮助，可以让你将实体追溯到创建它的配置。

{% include template_functions/usage.md %}

{% template_function_usage %}
function: '{{ config_entry_id("light.living_room") }}'
type: string
output: "01234567890abcdef01234567890abcd"

---
filter: '{{ "light.living_room" | config_entry_id }}'
type: string
output: "01234567890abcdef01234567890abcd"
{% endtemplate_function_usage %}

{% include template_functions/signatures.md %}

```signature
config_entry_id(
    entity_id: str,
) -> str | None
```

### 函数参数

可以向此函数提供以下参数。

{% function_parameters %}
entity_id:
  description: >
    要查询的实体 ID。以字符串形式返回配置条目 ID，如果该实体不存在于注册表中则返回 `None`。
  required: true
  type: string
{% endfunction_parameters %}

## 须知

- 对于辅助元素（helper）和通过 YAML 配置的实体，会返回 `None`，因为它们没有配置条目。
- 当实体尚未存在于注册表中时会返回 `None`，这种情况可能在实体刚创建后立即出现。

{% include template_functions/try_it.md %}

{% include template_functions/more_examples.md %}

### 查找实体所属的集成域

将 `config_entry_id` 与 [`config_entry_attr`](/home-assistant/template-functions/config_entry_attr/) 结合使用，可以查出某个实体属于哪个集成域。

{% example %}
template: |
  {{ config_entry_attr(config_entry_id("light.living_room"), "domain") }}
type: string
output: "hue"
{% endexample %}

### 检查实体的配置条目是否已加载

验证实体背后的配置条目是否处于 `loaded` 状态，这意味着该集成正在正常运行。

{% example %}
template: |
  {{
    config_entry_attr(
      config_entry_id("sensor.power_meter"), "state"
    )
  }}
type: string
output: "loaded"
{% endexample %}

{% include template_functions/stuck.md %}

{% include template_functions/related.md %}
