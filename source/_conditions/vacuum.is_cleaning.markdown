---
title: 吸尘器正在清扫
condition: vacuum.is_cleaning
domain: vacuum
description: "当吸尘器正在清扫时通过。"
---

当目标吸尘器中有一台或多台正在清扫时，**吸尘器正在清扫**条件通过。

当你希望自动化（automation）仅在机器人正在清扫时才继续执行时，可以使用此条件，例如在安静活动期间暂停它、避免与另一项地板清扫任务冲突，或仅在清扫仍在进行时发送状态更新。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **吸尘器正在清扫**。
5. 在 **目标** 下，选择吸尘器实体（entity）、区域、楼层或标签。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入条件通过前吸尘器必须持续清扫的时长。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多台吸尘器时，控制结果的组合方式。选择 **任意** 表示只要有一台目标吸尘器正在清扫即通过，或选择 **全部** 表示只有所有目标吸尘器都在清扫时才通过。
  required: true
For at least:
  description: 条件通过前吸尘器必须持续清扫的时长。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `vacuum.is_cleaning`。基本示例如下：

{% example %}
condition: |
  condition: vacuum.is_cleaning
  target:
    entity_id: vacuum.living_room
  options:
    behavior: any
{% endexample %}

当 `vacuum.living_room` 正在清扫时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台吸尘器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    条件通过前吸尘器必须持续清扫的时长。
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

### 自动化：观影时间暂停吸尘器

当观影模式启动时，此自动化首先检查客厅吸尘器是否正在清扫。如果是，Home Assistant 会暂停它，以保持房间安静。

- **触发器**：状态改变
  - **实体**：观影模式辅助元素（helper）
  - **到**：开启
- **条件**：吸尘器正在清扫
- **目标**：客厅吸尘器
- **动作**：暂停吸尘器

{% details "YAML example for pausing a vacuum during movie mode" %}

{% example %}
automation: |
  alias: "Pause vacuum for movie mode"
  triggers:
    - trigger: state
      entity_id: input_boolean.movie_mode
      to: "on"
  conditions:
    - condition: vacuum.is_cleaning
      target:
        entity_id: vacuum.living_room
      options:
        behavior: any
  actions:
    - action: vacuum.pause
      target:
        entity_id: vacuum.living_room
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
