---
title: "割草机遇到错误"
trigger: lawn_mower.errored
domain: lawn_mower
description: "当一台或多台割草机遇到错误时触发。"
---

**割草机遇到错误**触发器会在割草机工作时报告问题的情况下触发。
您可以用它来快速收到通知、暂停相关自动化，或在出门查看情况之前打开附近的灯。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**割草机遇到错误**。
5. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的割草机所在的区域。您也可以选择楼层、设备、特定实体或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置割草机必须保持错误状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多台割草机时，控制触发器何时触发。选择**每个**表示任何目标割草机报告错误时都触发，**第一个**表示仅当第一台目标割草机报告错误时触发，**全部**表示仅在所有目标割草机都报告错误后触发。
  required: false
For at least:
  description: 割草机必须保持错误状态多长时间后触发器才触发。保持为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lawn_mower.errored`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lawn_mower.errored
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 进入错误状态时触发。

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
    割草机必须保持错误状态多长时间后触发器才触发。
    接受时长值，例如 `00:01:00` 表示一分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 值得了解

- 该触发器仅在割草机从已知状态变为错误状态时触发。如果割草机从 `unavailable` 或 `unknown` 恢复，这种恢复不会触发此触发器。
- 如果您想忽略割草机自行恢复期间的短暂状态变化，可以使用**至少持续**。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当割草机需要帮助时发送紧急警报

如果割草机卡在灌木下或报告其他故障，请立即发送警报，以便在日程落后之前解决问题。

- **触发器**：割草机遇到错误
  - **目标**：后院割草机
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "错误警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when the mower reports an error"
  triggers:
    - trigger: lawn_mower.errored
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Lawn mower needs attention"
        message: >
          The backyard mower reported an error.
          Check it in the yard or in the app.
{% endexample %}

{% enddetails %}

### 自动化：在出门之前打开门廊灯

如果割草机在天黑后报告错误，请打开门廊灯，以便在出门前看清院子。

- **触发器**：割草机遇到错误
  - **目标**：后院割草机
  - **至少持续**：00:00:15
- **条件**：太阳已落山
- **动作**：打开灯

{% details "出错时照亮院子的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when the mower errors"
  triggers:
    - trigger: lawn_mower.errored
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:00:15"
  conditions:
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
