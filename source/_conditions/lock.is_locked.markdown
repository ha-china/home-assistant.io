---
title: "锁已上锁"
condition: lock.is_locked
domain: lock
description: "测试一个或多个锁是否已上锁。"
related_conditions:
  - lock.is_unlocked
---

**锁已上锁**条件可帮助您检查锁当前是否处于安全状态。当自动化应仅在门已上锁后才继续执行时使用它，例如布防警报或关闭入口附近的设备。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择您要检查的内容。在 **By target** 下（参见[目标](#targets)），选择您的锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体（entity）或标签。
5. 从该目标显示的条件中，选择 **Lock is locked**。
6. 在 **Condition passes if** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**，以控制针对多个锁时检查的行为方式。
7. 在 **For at least** 下，设置锁必须保持上锁多长时间条件才通过。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个锁时，控制结果的组合方式。选择 **Any** 表示只要至少一个目标锁已上锁即通过，或选择 **All** 表示仅当所有目标锁都已上锁时才通过。
  required: false
For at least:
  description: 锁必须保持上锁多长时间条件才通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `lock.is_locked`。一个基本示例如下：

{% example %}
condition: |
  condition: lock.is_locked
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 当前已上锁时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个锁时，控制结果的组合方式。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    锁必须保持上锁多长时间条件才通过。接受时长值，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 背景知识

{% include conditions/unavailable_targets.md entities="locks" %}
- 当您想避免因短暂的状态变化而触发操作时，请使用 **For at least**。
- 要检查门是否未上锁，请使用[锁已解锁](/home-assistant/conditions/lock.is_unlocked/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当所有外门锁都已上锁时才布防警报

在夜间布防房屋之前，您可能希望进行最后一次检查，确保每扇外门都已锁好。此自动化在就寝时间运行，并且仅在所有目标锁都已上锁时才布防警报。

- **触发器**：时间：23:00
- **条件**：锁已上锁
- **目标**：外门锁（按标签）
- **Condition passes if**：All
- **For at least**：00:00:00
- **动作**：离家模式布防警报

{% details "检查所有外门锁的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm the alarm only when all locks are locked"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: lock.is_locked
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

### 自动化：前门上锁 5 分钟后关闭门廊灯

当前门已上锁一段时间后，您可能不再需要门廊灯了。此自动化每天晚上进行检查，并在门保持上锁 5 分钟后关闭灯光。

- **触发器**：时间模式：每 5 分钟
- **条件**：锁已上锁
- **目标**：前门锁
- **Condition passes if**：Any
- **For at least**：00:05:00
- **条件**：太阳已落山
- **动作**：关闭灯光
  - **目标**：门廊灯

{% details "关闭门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the porch light after the door stays locked"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: lock.is_locked
      target:
        entity_id: lock.front_door
      options:
        behavior: any
        for: "00:05:00"
    - condition: sun.is_set
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
