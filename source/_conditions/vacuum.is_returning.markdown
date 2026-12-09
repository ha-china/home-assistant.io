---
title: 吸尘器正在返回
condition: vacuum.is_returning
domain: vacuum
description: "当吸尘器正在返回充电座时通过。"
---

当目标吸尘器（vacuum）中的一个或多个正在返回其充电座或基站时，**吸尘器正在返回**条件通过。

当您只想让自动化（automation）在机器人回家的路上运行时，可以使用此条件，例如打开充电座附近的灯、延迟另一个例程，或等待路径再次畅通后再开始清扫。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **吸尘器正在返回**。
5. 在 **目标** 下，选择吸尘器实体（entity）、区域（area）、楼层或标签（label）。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入吸尘器必须保持返回状态多长时间条件才通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个吸尘器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标吸尘器正在返回即通过，或选择 **全部** 表示只有所有目标吸尘器都在返回时才通过。
  required: true
For at least:
  description: 吸尘器必须保持返回状态多长时间条件才通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `vacuum.is_returning`。一个基本示例如下：

{% example %}
condition: |
  condition: vacuum.is_returning
  target:
    entity_id: vacuum.downstairs
  options:
    behavior: any
{% endexample %}

当 `vacuum.downstairs` 正在返回其充电座时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个吸尘器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    吸尘器必须保持返回状态多长时间条件才通过。
    接受时长格式，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="vacuums" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：吸尘器返回时打开充电座灯

在夜间，此自动化会检查吸尘器当前是否正在返回充电座。如果是，则打开附近的灯，帮助照亮其路径的最后一段。

- **触发器**：时间：22:00
- **条件**：吸尘器正在返回
- **目标**：楼下的吸尘器
- **动作**：打开灯

{% details "YAML example for lighting the dock area" %}

{% example %}
automation: |
  alias: "Light dock area for returning vacuum"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: vacuum.is_returning
      target:
        entity_id: vacuum.downstairs
      options:
        behavior: any
  actions:
    - action: light.turn_on
      target:
        entity_id: light.dock_area
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
