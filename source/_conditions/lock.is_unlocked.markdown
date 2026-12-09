---
title: "锁处于未锁定状态"
condition: lock.is_unlocked
domain: lock
description: "测试一个或多个锁是否处于未锁定状态。"
related_conditions:
  - lock.is_locked
---

**锁处于未锁定状态**条件可帮助您检查锁当前是否处于未锁定状态。当自动化应仅在门未上锁时才继续执行时使用它，例如在睡前提醒您锁门。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如您的前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 在该目标显示的条件中，选择**锁处于未锁定状态**。
6. 在**条件满足条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制针对多个锁时检查的行为方式。
7. 在**至少持续**下，设置锁必须保持未锁定状态多长时间条件才满足。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个锁时，控制结果的组合方式。选择**任意**表示只要至少一个目标锁未锁定即满足，或选择**全部**表示只有所有目标锁都未锁定才满足。
  required: false
For at least:
  description: 锁必须保持未锁定状态多长时间条件才满足。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `lock.is_unlocked`。一个基本示例如下：

{% example %}
condition: |
  condition: lock.is_unlocked
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 当前处于未锁定状态时，此条件满足。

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
    锁必须保持未锁定状态多长时间条件才满足。接受类似 `00:10:00` 表示 10 分钟的时长。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="locks" %}
- 如果您想忽略门重新上锁前的短暂解锁，请使用**至少持续**。
- 若要检查已上锁状态，请使用[锁处于已锁定状态](/home-assistant/conditions/lock.is_locked/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果前门仍未上锁，发送睡前提醒

如果您有时忘记在睡前锁门，一个温和的提醒会有所帮助。此自动化在夜间运行，如果前门已保持未锁定状态 10 分钟，则发送手机通知。

- **触发器**：时间：22:00
- **条件**：锁处于未锁定状态
  - **目标**：前门锁
  - **条件满足条件**：任意
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "睡前锁门提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me if the front door is unlocked at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: lock.is_unlocked
      target:
        entity_id: lock.front_door
      options:
        behavior: any
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Front door still unlocked"
        message: "The front door has stayed unlocked for 10 minutes."
{% endexample %}

{% enddetails %}

### 自动化：日落后如果任何室外门锁保持未锁定状态，打开一盏灯

如果天黑后室外门仍未上锁，一个可见的提醒会有所帮助。此自动化每 5 分钟检查一次，当任何目标室外锁保持未锁定状态时打开一盏灯。

- **触发器**：时间模式：每 5 分钟
- **条件**：锁处于未锁定状态
- **目标**：室外门锁（按标签）
- **条件满足条件**：任意
- **至少持续**：00:05:00
- **条件**：太阳已落山
- **动作**：打开灯
  - **目标**：客厅灯

{% details "可视化未锁定提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on a lamp when an outside lock stays unlocked"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: lock.is_unlocked
      target:
        label_id: outside_locks
      options:
        behavior: any
        for: "00:05:00"
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
