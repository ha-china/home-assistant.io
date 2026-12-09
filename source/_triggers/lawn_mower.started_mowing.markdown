---
title: "割草机开始割草"
trigger: lawn_mower.started_mowing
domain: lawn_mower
description: "当一台或多台割草机开始割草时触发。"
---

**割草机开始割草**触发器（trigger）在割草机开始一次割草作业时触发。
当庭院作业开始时，可以用它做出响应，例如静音另一个例程、发送确认消息，或打开割草路线起始路段的灯光。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **割草机开始割草**。
5. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择割草机所在的区域（area）。你也可以选择楼层、设备、特定实体（entity）或标签（label）。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须保持割草状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多台割草机时，控制触发器的触发时机。选择 **每个** 表示任意一台目标割草机开始割草时都触发，**第一个** 表示仅当第一台目标割草机开始割草时触发，**全部** 表示仅在所有目标割草机都已开始割草后触发。
  required: false
For at least:
  description: 割草机必须保持割草状态多长时间后触发器才触发。保持为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lawn_mower.started_mowing`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lawn_mower.started_mowing
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 开始割草时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台割草机时，控制触发器的触发时机。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    割草机必须保持割草状态多长时间后触发器才触发。
    接受时长值，例如 `00:02:00` 表示两分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 该触发器仅在割草机从已知状态变为割草状态时触发。如果割草机从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 如果想忽略割草机离开充电座时的短暂状态切换，可以使用 **至少持续**。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：让家人知道割草机已开始

如果有人正准备把宠物或孩子带到院子里，一条简短的消息可以帮助他们避开割草区域。

- **触发器**：割草机开始割草
  - **目标**：后院割草机
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "割草开始通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the mower starts"
  triggers:
    - trigger: lawn_mower.started_mowing
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower has started mowing."
{% endexample %}

{% enddetails %}

### 自动化：割草开始时关闭洒水器自动化

如果割草机和洒水器不应同时运行，则在割草作业开始时立即关闭洒水器自动化。

- **触发器**：割草机开始割草
  - **目标**：后院割草机
  - **至少持续**：00:02:00
- **动作**：关闭自动化

{% details "暂停洒水器计划的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off sprinklers when mowing starts"
  triggers:
    - trigger: lawn_mower.started_mowing
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:02:00"
  actions:
    - action: automation.turn_off
      target:
        entity_id: automation.water_the_backyard
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
