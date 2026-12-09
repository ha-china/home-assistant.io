---
title: "割草机已停靠"
condition: lawn_mower.is_docked
domain: lawn_mower
description: "测试一台或多台割草机是否已停靠。"
---

当一台或多台目标割草机当前已停靠时，**割草机已停靠**条件通过。
当你只希望割草机安全返回停靠点后才让自动化继续时使用此条件，例如在关闭庭院灯或发送完成摘要之前。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **且如果** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **割草机已停靠**。
5. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择使用割草机的区域。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见[多目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **持续至少** 下，设置条件通过前割草机必须保持停靠的时长。将其保留为零则仅检查当前状态。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多台割草机时，控制结果的组合方式。选择 **任意**，则至少有一台目标割草机已停靠时即通过；选择 **全部**，则仅当所有目标割草机都已停靠时才通过。
For at least:
  description: 条件通过前割草机必须保持停靠的时长。将其保留为零则仅检查当前状态。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `lawn_mower.is_docked`。基本示例如下：

{% example %}
condition: |
  condition: lawn_mower.is_docked
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 当前已停靠时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台割草机时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前割草机必须保持停靠的时长。接受时长格式，例如
    `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="lawn mowers" %}
- 如果你想等到割草机保持停靠一段时间后条件才通过，请使用 **持续至少**。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：割草机停靠后关闭庭院灯

在傍晚结束时，你可能希望停靠点附近的灯保持亮着，直到割草机完全回到原位。

- **触发器**：时间：22:30
- **条件**：割草机已停靠
  - **目标**：后院割草机
  - **持续至少**：00:05:00
- **动作**：关闭灯光

{% details "关闭庭院灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the yard light after docking"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: lawn_mower.is_docked
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:05:00"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.garden_path
{% endexample %}

{% enddetails %}

### 自动化：仅在割草机保持停靠后发送摘要

如果你希望避免在短暂停留期间发送消息，请等待 10 分钟后再发送完成通知。

- **触发器**：时间：21:00
- **条件**：割草机已停靠
  - **目标**：后院割草机
  - **持续至少**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "停靠状态摘要的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a docked summary"
  triggers:
    - trigger: time
      at: "21:00:00"
  conditions:
    - condition: lawn_mower.is_docked
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower has been docked for 10 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
