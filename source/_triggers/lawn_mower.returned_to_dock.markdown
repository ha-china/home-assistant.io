---
title: "割草机返回充电座"
trigger: lawn_mower.returned_to_dock
domain: lawn_mower
description: "在一台或多台割草机返回充电座后触发。"
---

**割草机返回充电座**触发器（trigger）会在割草机完成作业并到达充电座时触发。
当你希望 Home Assistant 在庭院作业完成的瞬间做出反应时可以使用它，例如发送通知、关闭露台灯，或启动后续任务。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **割草机返回充电座**。
5. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你的割草机使用的区域（area）。你也可以选择楼层、设备（device）、特定实体（entity）或标签（label）。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须在充电座上停留多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多台割草机时，控制触发器何时触发。选择 **每个** 表示任何一台目标割草机返回充电座都会触发，**第一个** 表示仅在第一台目标割草机返回充电座时触发，**全部** 表示仅在所有目标割草机都返回充电座后触发。
  required: false
For at least:
  description: 割草机必须在充电座上停留多长时间后触发器才触发。保持为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lawn_mower.returned_to_dock`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lawn_mower.returned_to_dock
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 到达充电座时会触发。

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
    割草机必须在充电座上停留多长时间后触发器才触发。接受时长值，
    例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 该触发器仅在割草机从已知状态变为充电座状态时触发。如果割草机从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 如果你希望等割草机在充电座上完全停稳后再运行自动化，请使用 **至少持续**。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：割草完成后发送通知

如果你想在庭院作业完成时收到简单提醒，可以使用此触发器在割草机返回充电座后立即发送消息。

- **触发器**：割草机返回充电座
  - **目标**：后院割草机
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "割草机返回充电座时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the mower docks"
  triggers:
    - trigger: lawn_mower.returned_to_dock
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower is back at the dock."
{% endexample %}

{% enddetails %}

### 自动化：割草机返回后关闭露台灯

如果你在割草流程中提前打开露台灯以帮助割草机找到充电座，那么此触发器是结束该流程的好方法。在返回充电座后等待 30 秒，可以让割草机在自动化运行前有时间停稳。

- **触发器**：割草机返回充电座
  - **目标**：后院割草机
  - **至少持续**：00:00:30
- **动作**：关闭灯

{% details "关闭露台灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the patio light after docking"
  triggers:
    - trigger: lawn_mower.returned_to_dock
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:00:30"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.patio
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
