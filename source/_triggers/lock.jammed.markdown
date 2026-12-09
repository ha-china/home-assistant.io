---
title: "锁卡住"
trigger: lock.jammed
domain: lock
description: "当一个或多个锁卡住时触发。"
related_triggers:
  - lock.locked
---

**锁卡住**触发器可帮助您在锁无法完成其动作时做出反应。当您希望 Home Assistant 就门口的问题（例如门闩错位或有东西挡住锁）向您发出警告时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**锁卡住**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制针对多个锁时触发器的行为。
7. 在**至少持续**下，设置锁必须保持卡住多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当针对多个锁时，控制触发器何时触发。选择**每个**可在任何目标锁卡住时每次都触发，选择**第一个**仅在第一个目标锁卡住时触发，或选择**全部**仅在所有目标锁都卡住后触发。
  required: false
For at least:
  description: 锁必须保持卡住多长时间后触发器才触发。设置为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lock.jammed`。基本示例如下：

{% example %}
trigger: |
  trigger: lock.jammed
  target:
    entity_id: lock.front_door
{% endexample %}

当 `lock.front_door` 进入卡住状态时触发。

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
    锁必须保持卡住多长时间后触发器才触发。接受时长值，例如 `00:01:00` 表示一分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在锁从已知状态变为卡住状态时触发。如果锁从 `unavailable` 或 `unknown` 恢复，该恢复不会触发此触发器。
- 卡住的锁通常需要立即处理，因此除非您想忽略短暂的报告，否则请将**至少持续**设置得较短。
- 要确认锁稍后达到其正常状态，请使用[锁已上锁](/home-assistant/triggers/lock.locked/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：前门锁卡住时通知您

如果前门锁在有人外出时卡住，您需要立即知道，以免门处于未锁好的状态。此自动化会在锁报告卡住时立即发送手机通知。

- **触发器**：锁卡住
  - **目标**：前门锁
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "锁卡住警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the front door lock jams"
  triggers:
    - trigger: lock.jammed
      target:
        entity_id: lock.front_door
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Front door lock jammed"
        message: "Check the front door lock. It may be blocked."
{% endexample %}

{% enddetails %}

### 自动化：夜间任何室外门锁卡住时打开门廊灯

如果天黑后室外入口的锁卡住，额外的光线可以帮助您看清问题所在。此自动化会在任何目标室外锁保持卡住 10 秒时打开门廊灯。

- **触发器**：锁卡住
- **目标**：室外门锁（按标签）
- **触发条件**：每个
- **至少持续**：00:00:10
- **条件**：太阳位于地平线以下
- **动作**：打开灯

{% details "锁卡住时照亮入口的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light for a jammed lock"
  triggers:
    - trigger: lock.jammed
      target:
        label_id: outside_locks
      options:
        behavior: each
        for: "00:00:10"
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
