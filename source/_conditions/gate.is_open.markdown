---
title: "门处于打开状态"
condition: gate.is_open
domain: gate
description: "测试一个或多个门是否处于打开状态。"
related_conditions:
  - gate.is_closed
---

当目标门中有一个或多个当前处于打开状态时，**门处于打开状态**条件就会通过。当自动化只有在门于运行时刻仍处于打开状态时才应继续执行时，请使用此条件。

此条件适用于提醒、安全检查，以及在你离开住所或准备就寝前应当发出警告的日常例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **门处于打开状态**。
5. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择门所在的区域，例如你的车道或庭院。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见[含多个目标时的行为](#behavior-with-multiple-targets)），选择 **任一** 或 **全部**。
7. 在 **至少持续** 下，输入门必须保持打开多长时间后条件才会通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个门时，控制结果的合并方式。选择 **任一**，只要至少一个目标门处于打开状态即通过；选择 **全部**，则仅当所有目标门都处于打开状态时才通过。
For at least:
  description: 门必须保持打开多长时间后条件才会通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，请将此条件引用为 `gate.is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: gate.is_open
  target:
    entity_id: cover.driveway_gate
{% endexample %}

当 `cover.driveway_gate` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    When multiple gates are targeted, controls how results combine. Accepts `all` or `any`.
  required: false
  type: string
  default: any
for:
  description: >
    How long the gate must have stayed open before the condition passes. For a list of all accepted formats, refer to [Durations in automations and scripts](/home-assistant/docs/automation/durations/).
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized gate" example="cover.driveway_gate" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是设备类别为门的 cover 实体。
{% include conditions/unavailable_targets.md entities="gates" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：日落时如果车道门仍处于打开状态则提醒你

在日落时，此自动化会检查车道门是否仍处于打开状态。如果是，Home Assistant 会发送提醒，以便你在天黑前确保住所安全。

- **触发器**：日落
- **条件**：门处于打开状态
  - **目标**：车道门
  - **条件通过如果**：任一
- **动作**：发送通知消息
  - **目标**：移动应用

{% details "日落时门未关闭提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me if the driveway gate is open at sunset"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: gate.is_open
      target:
        entity_id: cover.driveway_gate
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_mobile_app
      data:
        title: "Driveway gate is open"
        message: "The driveway gate is still open after sunset."
{% endexample %}

{% enddetails %}

### 自动化：你离开家时如果有任何门处于打开状态则警告你

当你离开家时，此自动化会检查是否有任何目标门仍处于打开状态。如果有，你会收到警告，以免走得太远而无法处理。

- **触发器**：离开地理位置区域
  - **目标**：Frenck
  - **地理位置区域**：家
- **条件**：门处于打开状态
  - **目标**：车道门和庭院门
  - **条件通过如果**：任一
- **动作**：发送通知消息
  - **目标**：移动应用

{% details "你离开家时检查门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn me if a gate is open when I leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.frenck
      options:
        zone: zone.home
  conditions:
    - condition: gate.is_open
      target:
        entity_id:
          - cover.driveway_gate
          - cover.courtyard_gate
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_mobile_app
      data:
        title: "A gate is still open"
        message: "The driveway gate or courtyard gate is still open."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
