---
title: "割草机暂停割草"
trigger: lawn_mower.paused_mowing
domain: lawn_mower
description: "当一台或多台割草机暂停割草时触发。"
---

**割草机暂停割草**触发器（trigger）会在割草机在一次运行中途停止且未返回充电座时触发。
当你想对中断的任务做出反应时可以使用它，例如发送提醒、暂停另一个庭院任务，或在重新启动割草机之前等待。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **割草机暂停割草**。
5. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择割草机所在的区域（area）。你也可以选择楼层、设备（device）、特定实体（entity）或标签（label）。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须保持暂停多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多台割草机时，控制触发器何时触发。选择 **每个** 表示任何目标割草机暂停时都触发，**第一个** 表示仅当第一台目标割草机暂停时触发，**全部** 表示仅在所有目标割草机都已暂停后触发。
  required: false
For at least:
  description: 割草机必须保持暂停多长时间后触发器才触发。保持为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lawn_mower.paused_mowing`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lawn_mower.paused_mowing
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 变为暂停状态时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台割草机时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    割草机必须保持暂停多长时间后触发器才触发。接受时长值，
    例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 该触发器仅在割草机从已知状态变为暂停状态时触发。如果割草机从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 如果你只想在暂停持续超过短暂停留时才做出反应，请使用 **至少持续**。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：割草机暂停一段时间后提醒自己

如果割草机已暂停 15 分钟，发送一条提醒，以便你决定是继续运行还是将其送回充电座。

- **触发器**：割草机暂停割草
  - **目标**：后院割草机
  - **至少持续**：00:15:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "暂停割草提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me when the mower stays paused"
  triggers:
    - trigger: lawn_mower.paused_mowing
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:15:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The backyard mower has been paused for
          15 minutes.
{% endexample %}

{% enddetails %}

### 自动化：割草机暂停期间关闭洒水器计划

如果割草机因为庭院繁忙而暂停，你也可以停止另一个户外例行任务，直到你决定下一步怎么做。

- **触发器**：割草机暂停割草
  - **目标**：后院割草机
  - **至少持续**：00:05:00
- **动作**：关闭自动化

{% details "关闭另一个自动化的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause sprinkler routine when mowing pauses"
  triggers:
    - trigger: lawn_mower.paused_mowing
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:05:00"
  actions:
    - action: automation.turn_off
      target:
        entity_id: automation.water_the_backyard
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
