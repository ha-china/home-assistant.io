---
title: "锁已打开"
trigger: lock.opened
domain: lock
description: "当一个或多个锁打开时触发。"
related_triggers:
  - lock.locked
---

**锁已打开**触发器可帮助您在锁不再处于锁定状态并释放锁舌时做出响应，此时无需转动把手即可推开门。这是支持[打开锁](/home-assistant/actions/lock.open/)动作的锁在执行该动作后达到的状态。当您希望 Home Assistant 在有人被放行进入时做出响应（例如打开灯光、暂停警报流程或记录进入事件）时，可以使用此触发器。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如您的前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**锁已打开**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制针对多个锁时触发器的行为。
7. 在**至少持续**下，设置锁必须保持打开状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当针对多个锁时，控制触发器何时触发。选择**每个**可在任何目标锁打开时都触发，选择**第一个**仅在第一个目标锁打开时触发，或选择**全部**仅在所有目标锁都打开后触发。
  required: false
For at least:
  description: 锁必须保持打开状态多长时间后触发器才触发。设置为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lock.opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lock.opened
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 变为打开状态时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个锁时，控制触发器何时触发。
    接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    锁必须保持打开状态多长时间后触发器才触发。接受时长值，
    例如 `00:00:30` 表示 30 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在锁从已知状态变为打开状态时触发。如果锁从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 只有支持[打开锁](/home-assistant/actions/lock.open/)动作的锁才能达到打开状态。对于其他锁，此触发器永远不会触发。
- 要在同一个锁重新被锁定时做出响应，请使用[锁已锁定](/home-assistant/triggers/lock.locked/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：夜间前门锁打开时打开门厅灯

天黑后开锁进门时，如果走廊已经亮着灯会很有帮助。此自动化在日落后前门锁达到打开状态时打开门厅灯。

- **触发器**：锁已打开
- **目标**：前门锁
- **触发条件**：每个
- **至少持续**：00:00:00
- **条件**：太阳位于地平线以下
- **动作**：打开灯

{% details "锁打开时点亮门厅的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the hall light when the front door lock opens"
  triggers:
    - trigger: lock.opened
      target:
        entity_id: lock.front_door
      options:
        behavior: each
        for: "00:00:00"
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hall
{% endexample %}

{% enddetails %}

### 自动化：露台门锁打开时暂停警报倒计时

如果您已创建用于处理警报进入步骤的脚本，打开露台门锁可以启动不同的响应。此自动化在露台门锁达到打开状态时运行该脚本。

- **触发器**：锁已打开
- **目标**：露台门锁
- **触发条件**：每个
- **至少持续**：00:00:00
- **动作**：脚本：打开脚本

{% details "运行用户创建脚本的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run the patio entry script when the patio door lock opens"
  triggers:
    - trigger: lock.opened
      target:
        entity_id: lock.patio_door
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: script.patio_entry_sequence
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
