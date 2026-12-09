---
title: "割草机开始返回充电座"
trigger: lawn_mower.started_returning
domain: lawn_mower
description: "当一台或多台割草机开始返回充电座时触发。"
---

**割草机开始返回充电座**触发器在割草机停止割草并开始返回其充电座时触发。
当您想在割草机到达之前做出反应时可以使用它，例如打开小径灯、延迟另一个任务，或发送割草即将完成的消息。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **割草机开始返回充电座**。
5. 选择您要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择您的割草机使用的区域。您也可以选择楼层、设备、特定实体或标签。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须保持返回状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多台割草机时，控制触发器何时触发。选择 **每个** 表示任何目标割草机开始返回时都触发，**第一个** 表示仅当第一台目标割草机开始返回时触发，或 **全部** 表示仅在所有目标割草机都已开始返回后触发。
  required: false
For at least:
  description: 割草机必须保持返回状态多长时间后触发器才触发。保持为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lawn_mower.started_returning`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lawn_mower.started_returning
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 开始返回充电座时触发。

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
    割草机必须保持返回状态多长时间后触发器才触发。
    接受时长值，例如 `00:01:00` 表示一分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在割草机从已知状态变为返回状态时触发。如果割草机从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 如果您只想在割草机返回一小段时间后才做出反应，请使用 **至少持续**。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：割草机返回时打开小径灯

如果割草机停在院子中较暗的区域，当它开始返回时打开附近的灯，使其路线的最后一段保持可见。

- **触发器**：割草机开始返回充电座
  - **目标**：后院割草机
- **条件**：太阳已落山
- **动作**：打开灯

{% details "照亮通往充电座小径的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the path light when the mower returns"
  triggers:
    - trigger: lawn_mower.started_returning
      target:
        entity_id: lawn_mower.backyard
  conditions:
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garden_path
{% endexample %}

{% enddetails %}

### 自动化：发送割草即将完成的消息

如果有人在等待使用院子，当割草机开始返回时发送一条简短消息，让他们知道割草即将完成。

- **触发器**：割草机开始返回充电座
  - **目标**：后院割草机
  - **至少持续**：00:01:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "返回充电座通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the mower starts returning"
  triggers:
    - trigger: lawn_mower.started_returning
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:01:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower is on its way back to the dock."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
