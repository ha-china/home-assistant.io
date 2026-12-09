---
title: "锁已上锁"
trigger: lock.locked
domain: lock
description: "当一个或多个锁上锁时触发。"
related_triggers:
  - lock.unlocked
---

**锁已上锁**（Lock locked）触发器可帮助您在锁达到已上锁状态时做出响应。当您希望 Home Assistant 在关闭灯光、布防警报或发送状态更新之前确认门已锁好时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**锁已上锁**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制针对多个锁时触发器的行为。
7. 在**至少持续**下，设置锁必须保持上锁状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当针对多个锁时，控制触发器何时触发。选择**每个**可在任意目标锁上锁时每次都触发，选择**第一个**仅在第一个目标锁上锁时触发，或选择**全部**仅在所有目标锁都上锁后触发。
  required: false
For at least:
  description: 锁必须保持上锁状态多长时间后触发器才触发。设置为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lock.locked`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lock.locked
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 变为已上锁状态时触发。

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
    锁必须保持上锁状态多长时间后触发器才触发。接受时长值，
    例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在锁从已知状态变为已上锁状态时触发。如果锁从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 如果您希望在锁保持安全状态一段时间后再执行操作，请使用**至少持续**。
- 要在门不再锁好时做出响应，请使用[锁已解锁](/home-assistant/triggers/lock.unlocked/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：前门上锁后关闭入口灯

进门后锁上前门时，您可能不再需要明亮的入口灯了。此自动化在门上锁后等待 30 秒，然后关闭灯光。

- **触发器**：锁已上锁
- **目标**：前门锁
- **触发条件**：每个
- **至少持续**：00:00:30
- **动作**：关闭灯光

{% details "关闭入口灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the entry light after locking"
  triggers:
    - trigger: lock.locked
      target:
        entity_id: lock.front_door
      options:
        behavior: each
        for: "00:00:30"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.entry
{% endexample %}

{% enddetails %}

### 自动化：所有外门上锁后布防警报

如果您希望在布防前进行最后一次检查，请等待每个外门锁都报告已上锁。此自动化仅在所有目标锁都安全后才布防警报。

- **触发器**：锁已上锁
- **目标**：外门锁（按标签）
- **触发条件**：全部
- **至少持续**：00:00:00
- **动作**：离家模式布防警报

{% details "所有锁安全后布防警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm the alarm after all locks are locked"
  triggers:
    - trigger: lock.locked
      target:
        label_id: outside_locks
      options:
        behavior: all
        for: "00:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
