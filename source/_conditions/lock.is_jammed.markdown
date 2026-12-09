---
title: "锁被卡住"
condition: lock.is_jammed
domain: lock
description: "测试一个或多个锁是否被卡住。"
related_conditions:
  - lock.is_locked
---

**锁被卡住**条件可帮助您检查锁当前是否被卡住。当您希望自动化仅在该问题仍然存在时才做出反应时使用它，例如发送重复提醒或在门口打开更多灯光。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如您的前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择**锁被卡住**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制针对多个锁时检查的行为方式。
7. 在**至少持续**下，设置锁必须保持卡住多长时间条件才通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个锁时，控制结果的组合方式。选择**任意**表示只要至少一个目标锁被卡住即通过，或选择**全部**表示只有所有目标锁都被卡住才通过。
  required: false
For at least:
  description: 锁必须保持卡住多长时间条件才通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `lock.is_jammed`。一个基本示例如下：

{% example %}
condition: |
  condition: lock.is_jammed
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 当前被卡住时，此条件通过。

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
    锁必须保持卡住多长时间条件才通过。接受时长值，例如 `00:01:00` 表示一分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 小贴士

{% include conditions/unavailable_targets.md entities="locks" %}
- 如果您想等待一个持续存在的问题而不是短暂的状态报告，请使用**至少持续**。
- 若要检查正常的已上锁状态，请使用[锁已上锁](/home-assistant/conditions/lock.is_locked/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果前门锁仍然被卡住，则发送提醒

如果错过了第一次警报，后续提醒可以帮助您在离开家之前解决问题，避免家中无人看管。此自动化每 10 分钟检查一次，并在前门锁仍然被卡住时发送提醒。

- **触发器**：时间模式：每 10 分钟
- **条件**：锁被卡住
  - **目标**：前门锁
  - **条件通过条件**：任意
  - **至少持续**：00:01:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "重复提醒锁被卡住的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me that the front door lock is jammed"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  conditions:
    - condition: lock.is_jammed
      target:
        entity_id: lock.front_door
      options:
        behavior: any
        for: "00:01:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Front door lock still jammed"
        message: "Check the front door lock and clear the obstruction."
{% endexample %}

{% enddetails %}

### 自动化：当任何室外门锁被卡住时，打开门廊灯

额外的灯光可以更容易地看清锁被卡住的原因。此自动化在日落后运行，如果任何目标室外锁已被卡住至少 15 秒，则打开门廊灯。

- **触发器**：时间模式：每 1 分钟
- **条件**：锁被卡住
- **目标**：室外门锁（按标签）
- **条件通过条件**：任意
- **至少持续**：00:00:15
- **条件**：太阳已落山
- **动作**：打开灯
  - **目标**：门廊灯

{% details "锁被卡住时点亮某个区域的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light while a lock is jammed"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: lock.is_jammed
      target:
        label_id: outside_locks
      options:
        behavior: any
        for: "00:00:15"
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
