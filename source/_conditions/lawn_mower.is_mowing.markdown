---
title: "割草机正在割草"
condition: lawn_mower.is_mowing
domain: lawn_mower
description: "测试一台或多台割草机是否正在割草。"
---

当一台或多台目标割草机正在主动割草时，**割草机正在割草** 条件通过。
当你希望自动化只在割草机在院子里作业期间继续执行时使用它，例如在延迟启动洒水器之前，或因下雨而让割草机返回之前。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **割草机正在割草**。
5. 选择你想要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择你的割草机所在的区域。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见 [多目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **持续至少** 下，设置割草机必须在割草状态下保持多长时间后条件才通过。将其保留为零则仅检查当前状态。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当指定多台割草机为目标时，控制结果如何合并。选择 **任意** 表示只要至少有一台目标割草机正在割草即通过，选择 **全部** 表示只有当所有目标割草机都在割草时才通过。
For at least:
  description: 割草机必须在割草状态下保持多长时间后条件才通过。将其保留为零则仅检查当前状态。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `lawn_mower.is_mowing`。一个基本示例如下：

{% example %}
condition: |
  condition: lawn_mower.is_mowing
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 当前正在割草时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当指定多台割草机为目标时，控制结果如何合并。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    割草机必须在割草状态下保持多长时间后条件
    通过。接受像 `00:02:00` 这样的时长表示两分钟。有关所有可接受格式的列表，请参阅 [自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="lawn mowers" %}
- 如果你想确保割草作业确实正在进行后再让条件通过，请使用 **持续至少**。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：开始下雨时让割草机返回充电座

如果割草机作业期间开始下雨，在将其送回充电座之前，先确认它确实正在割草。

- **触发器**：状态变化：雨量传感器开启
- **条件**：割草机正在割草
  - **目标**：后院割草机
- **动作**：让割草机返回充电座

{% details "下雨时让割草机返回充电座的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dock the mower when it starts raining"
  triggers:
    - trigger: state
      entity_id: binary_sensor.rain_detected
      to: "on"
  conditions:
    - condition: lawn_mower.is_mowing
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: lawn_mower.dock
      target:
        entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

### 自动化：客人进入院子前暂停割草机

如果客人即将抵达后院，只在割草机当时确实正在割草时才暂停它。

- **触发器**：状态变化：大门打开
- **条件**：割草机正在割草
  - **目标**：后院割草机
  - **持续至少**：00:02:00
- **动作**：暂停割草机

{% details "为客人暂停割草机的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause the mower when the gate opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_gate
      to: "on"
  conditions:
    - condition: lawn_mower.is_mowing
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:02:00"
  actions:
    - action: lawn_mower.pause
      target:
        entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
