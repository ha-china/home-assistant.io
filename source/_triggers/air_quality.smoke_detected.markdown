---
title: "检测到烟雾"
trigger: air_quality.smoke_detected
domain: air_quality
description: "当一个或多个烟雾传感器开始检测到烟雾时触发。"
related_triggers:
  - air_quality.smoke_cleared
---

**检测到烟雾**触发器会在烟雾传感器{% term entity %}开始检测到烟雾的那一刻触发，为您提供关于潜在火灾的最早预警。无论您在凌晨 3 点熟睡、外出度假，还是仅仅在房子的另一个角落，此触发器都能确保 Home Assistant 代表您做出反应。闪烁灯光唤醒熟睡的孩子、解锁房门加快疏散，或向您的手机发送紧急警报，让您随时了解家中的情况。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的烟雾传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**检测到烟雾**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，设置传感器必须保持检测状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个传感器作为目标时，控制触发器何时触发。选择**每个**，则任何目标传感器检测到烟雾时都会触发；选择**第一个**，则仅当组中第一个传感器检测到烟雾时触发；选择**全部**，则仅在所有目标传感器都检测到烟雾后触发。
  required: false
  default: Each
For at least:
  description: 传感器必须保持检测状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.smoke_detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.smoke_detected
  target:
    entity_id: binary_sensor.living_room_smoke
{% endexample %}

每当 `binary_sensor.living_room_smoke` 转换为检测状态时，此触发器都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当多个传感器作为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发前状态必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="smoke detector" example="binary_sensor.hallway_smoke" %}

{% include triggers/behavior.md %}

## 背景知识

- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 出于消防安全考虑，请将**至少持续**延迟设置得较短或为零。涉及烟雾时，每一秒都至关重要。
- 要对相反的转换做出反应，请使用[烟雾清除](/home-assistant/triggers/air_quality.smoke_cleared/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：闪烁灯光并提醒家中所有人

想象一下：深夜时分，走廊里的烟雾传感器被激活。标准警报器会发出蜂鸣声，但戴着耳塞的人或熟睡的人可能不会注意到。此自动化会闪烁客厅里的所有灯光，同时向您的手机发送紧急通知，确保警报通过视觉和听觉同时传达给每个人。

- **触发器**：检测到烟雾
  - **目标**：所有烟雾传感器（按标签）
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：打开灯光（闪烁）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "烟雾检测警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Smoke alert with lights and notification"
  triggers:
    - trigger: air_quality.smoke_detected
      target:
        label_id: smoke_sensors
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        area_id: living_room
      data:
        flash: long
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Smoke detected in the house!"
        title: "Smoke alert"
{% endexample %}

{% enddetails %}

### 自动化：解锁前门，让家人更快撤离

在火灾中，在黑暗中摸索开锁会浪费宝贵的时间。此自动化会在确认烟雾持续 30 秒后解锁前门，为疏散路径清除一个障碍。您的家人可以获得清晰的逃生出口，而您也可以安心，因为您的家正在积极守护他们的安全。

- **触发器**：检测到烟雾
- **目标**：所有烟雾传感器（按标签）
- **触发条件**：每个
- **至少持续**：00:00:30
- **动作**：解锁锁具

{% details "检测到烟雾时解锁房门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Unlock front door on smoke detection"
  triggers:
    - trigger: air_quality.smoke_detected
      target:
        label_id: smoke_sensors
      options:
        behavior: each
        for: "00:00:30"
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
