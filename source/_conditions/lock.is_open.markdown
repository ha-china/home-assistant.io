---
title: "锁已打开"
condition: lock.is_open
domain: lock
description: "测试一个或多个锁是否处于打开状态。"
related_conditions:
  - lock.is_locked
---

**锁已打开**条件可帮助您检查锁是否已不再锁闭并弹出了锁舌，从而无需转动把手即可推开门。锁通过[打开锁](/home-assistant/actions/lock.open/)动作进入此状态（仅限支持该动作的锁）。当自动化应仅在锁处于打开状态时才继续执行时，可使用此条件。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 在该目标显示的条件中，选择**锁已打开**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制针对多个锁时检查的行为方式。
7. 在**至少持续**下，设置锁必须保持打开多长时间条件才通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个锁时，控制结果的组合方式。选择**任意**表示只要至少一个目标锁处于打开状态即通过，或选择**全部**表示只有所有目标锁都处于打开状态才通过。
  required: false
For at least:
  description: 锁必须保持打开多长时间条件才通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `lock.is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: lock.is_open
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 当前处于打开状态时，此条件通过。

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
    锁必须保持打开多长时间条件才通过。接受时长值，例如 `00:01:00` 表示一分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="locks" %}
- 只有支持[打开锁](/home-assistant/actions/lock.open/)动作的锁才能进入打开状态。对于其他锁，此条件永远不会通过。
- 若要检查锁闭状态，请使用[锁已锁闭](/home-assistant/conditions/lock.is_locked/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：前门锁处于打开状态时保持走廊灯亮起

如果您搬东西进屋时前门锁一直处于打开状态，保持走廊灯亮会很有帮助。此自动化每分钟检查一次，并在锁保持打开状态期间打开灯。

- **触发器**：时间模式：每 1 分钟
- **条件**：锁已打开
- **目标**：前门锁
- **条件通过条件**：任意
- **至少持续**：00:00:10
- **动作**：打开灯
  - **目标**：走廊灯

{% details "锁处于打开状态时保持灯亮起的 YAML 示例" %}

{% example %}
automation: |
  alias: "Keep the hallway light on while the lock is open"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: lock.is_open
      target:
        entity_id: lock.front_door
      options:
        behavior: any
        for: "00:00:10"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：任一露台门锁保持打开状态时发送提醒

如果您想在睡前收到一个简单的提醒，可以检查是否有露台锁仍处于打开状态。此自动化在夜间运行，如果任一目标露台锁保持打开状态达 2 分钟，则发送一条消息。

- **触发器**：时间：22:30
- **条件**：锁已打开
  - **目标**：露台门锁（按标签）
  - **条件通过条件**：任意
  - **至少持续**：00:02:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "露台锁提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me if a patio lock is still open"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: lock.is_open
      target:
        label_id: patio_locks
      options:
        behavior: any
        for: "00:02:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Patio lock still open"
        message: "A patio lock has stayed open for at least 2 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
