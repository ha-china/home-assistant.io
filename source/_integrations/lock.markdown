---
description: 关于如何在 Home Assistant 中设置您的锁的说明。
ha_release: 0.9
ha_domain: lock
---

跟踪您环境中的锁及其状态，并允许您对它们进行控制。

- 为您的每把锁维护一个状态。
- 允许您在自动化中使用锁状态，配合内置的触发器、条件和动作。

{% include integrations/building_block_integration.md %}

## 锁的状态

锁实体可以具有以下状态。三个主要状态与您可以对锁执行的动作相对应。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储该状态的方式。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **已上锁**（`locked`）：锁已锁好。这是锁在执行[上锁](/home-assistant/actions/lock.lock/)动作后达到的状态。
- **正在上锁**（`locking`）：锁正在上锁的过程中。
- **已解锁**（`unlocked`）：锁不再处于锁好状态，这是[解锁](/home-assistant/actions/lock.unlock/)动作的结果。对于带有独立门闩的锁，在您转动把手之前，门仍可能保持关闭。
- **正在解锁**（`unlocking`）：锁正在解锁的过程中。
- **已打开**（`open`）：锁不再处于锁好状态，并且已释放门闩，因此无需转动把手即可推开门。这是锁在执行[打开](/home-assistant/actions/lock.open/)动作后达到的状态，该动作仅在支持此功能的锁上可用。
- **正在打开**（`opening`）：锁正在释放门闩的过程中。
- **卡住**（`jammed`）：锁尝试动作但在完成之前卡住了，例如由于锁舌错位或有东西阻挡。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/triggers_conditions_actions.md %}

## 锁自动化示例

**锁**集成的真正强大之处在于在自动化中使用您的锁。
以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：前门解锁时打开走廊灯

如果您经常满手东西回家，灯已经亮着会很有帮助。此自动化会在前门解锁时打开走廊灯。

- **触发器**：锁已解锁
  - **目标**：前门锁
  - **触发时机**：每次
  - **至少持续**：`00:00:00`
- **动作**：打开灯
  - **目标**：走廊灯

{% details "打开走廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the hallway light when the front door unlocks"
  triggers:
    - trigger: lock.unlocked
      target:
        entity_id: lock.front_door
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：前门仍未上锁时发送睡前提醒

如果您有时忘记在睡前锁门，一个温和的提醒会有所帮助。此自动化在夜间运行，如果前门保持解锁状态达 10 分钟，则发送手机通知。

- **触发器**：时间：22:00
- **条件**：锁已解锁
  - **目标**：前门锁
  - **条件满足方式**：任意
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "睡前锁提醒的 YAML 示例" %}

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
