---
title: "烟雾已消散"
trigger: air_quality.smoke_cleared
domain: air_quality
description: "当一个或多个烟雾传感器停止检测到烟雾时触发。"
related_triggers:
  - air_quality.smoke_detected
---

**烟雾已消散**（Smoke cleared）触发器在烟雾传感器{% term entity %}停止检测到烟雾后触发，让您的家确认危险已经过去，可以放心呼吸了。在烟雾报警的混乱之后，自动解除警报能带来真正的安心。使用此触发器可以重新锁上疏散期间解锁的门，向家人发送令人安心的通知，或者让您的家恢复正常作息。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见[目标](#targets)），选择您的烟雾传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **Smoke cleared**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制多个传感器作为目标时触发器的行为。
7. 在 **For at least** 下，设置传感器必须保持已消散状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个传感器作为目标时，控制触发器何时触发。选择 **Each** 表示任何目标传感器消散时都触发，**First** 表示仅当组中第一个传感器消散时触发，或 **All** 表示仅在所有目标传感器都已消散后触发。
  required: false
  default: Each
For at least:
  description: 传感器必须保持已消散状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.smoke_cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.smoke_cleared
  target:
    entity_id: binary_sensor.living_room_smoke
{% endexample %}

每当 `binary_sensor.living_room_smoke` 转换为已消散状态时，此触发器就会触发。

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

## 良好实践

- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 使用 **For at least** 选项来确认烟雾确实已经消散。十到十五分钟的延迟有助于避免过早解除警报。
- 要对相反的转换做出反应，请使用[烟雾已检测到](/home-assistant/triggers/air_quality.smoke_detected/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：烟雾消散后重新保护您的家

在烟雾事件发生后，您的前门被解锁以帮助所有人安全疏散。一旦所有烟雾传感器保持消散状态十五分钟，此自动化会重新锁上门，并向您的手机发送令人安心的通知。您的家恢复安全状态，而您无需亲自检查每个传感器就能知道情况已真正解决。

- **触发器**：烟雾已消散
  - **目标**：所有烟雾传感器（按标签）
  - **触发条件**：All
  - **至少持续**：00:15:00
- **动作**：Lock lock
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for re-locking after smoke clears" %}

{% example %}
automation: |
  alias: "Re-lock door after smoke clears"
  triggers:
    - trigger: air_quality.smoke_cleared
      target:
        label_id: smoke_sensors
      options:
        behavior: all
        for: "00:15:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All smoke sensors are clear."
        title: "Smoke all-clear"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
