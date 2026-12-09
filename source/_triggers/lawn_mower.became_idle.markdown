---
title: "割草机进入空闲状态"
trigger: lawn_mower.became_idle
domain: lawn_mower
description: "当一台或多台割草机进入空闲状态时触发。"
---

**割草机进入空闲状态**触发器在割草机停止并停留在院子里时触发，此时它既没有归位到充电座，也没有处于暂停状态。
这是割草机在停止动作取消其任务后进入的状态，或者是在远离充电座处被开启但没有任务时的状态。当你想对被搁置的割草机做出反应时可以使用它，例如发送提醒，或在一段时间后将其送回充电座。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **割草机进入空闲状态**。
5. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择你的割草机所在的区域。你也可以选择楼层、设备、特定实体或标签。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须保持空闲多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多台割草机时，控制触发器何时触发。选择 **每个** 表示任何一台目标割草机进入空闲状态时都触发，**第一个** 表示仅当第一台目标割草机进入空闲状态时触发，**全部** 表示仅在所有目标割草机都进入空闲状态后触发。
For at least:
  description: 割草机必须保持空闲多长时间后触发器才触发。保持为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lawn_mower.became_idle`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lawn_mower.became_idle
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 变为空闲状态时触发。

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
    割草机必须保持空闲多长时间后触发器才触发。接受时长值，
    例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器仅在割草机从已知状态变为空闲状态时触发。如果割草机从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 暂停的割草机不是空闲状态：它仍有待恢复的任务。对于中断的运行，请使用[割草机暂停割草](/home-assistant/triggers/lawn_mower.paused_mowing/)触发器。
- 并非所有割草机都会报告空闲状态。请检查你的集成支持的状态。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：割草机空闲一段时间后将其送回充电座

停止后，割草机会停留在原地。如果 30 分钟内没有人开始新的运行，此自动化会将其送回充电座。

- **触发器**：割草机进入空闲状态
  - **目标**：后院割草机
  - **至少持续**：00:30:00
- **动作**：割草机返回充电座
  - **目标**：后院割草机

{% details "空闲割草机归位的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dock the mower when it stays idle"
  triggers:
    - trigger: lawn_mower.became_idle
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:30:00"
  actions:
    - action: lawn_mower.dock
      target:
        entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}

### 自动化：割草机停在院子里时发送通知

如果割草机在运行中停止，发送一条消息，以便你检查是否有东西挡住了它。

- **触发器**：割草机进入空闲状态
  - **目标**：后院割草机
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "空闲割草机通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the mower stops"
  triggers:
    - trigger: lawn_mower.became_idle
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower stopped and is waiting in the yard."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
