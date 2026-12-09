---
title: "检测到燃气"
trigger: air_quality.gas_detected
domain: air_quality
description: "当一个或多个燃气传感器开始检测到燃气时触发。"
related_triggers:
  - air_quality.gas_cleared
---

当燃气传感器{% term entity %}开始检测到家中的燃气时，**检测到燃气**触发器会立即触发，无论是炉灶附近的天然气泄漏，还是地下室积聚的可燃气体。燃气泄漏是一种每一秒的早期预警都至关重要的紧急情况。借助此触发器，Home Assistant 会立即向您发出警报，让您和家人有时间做出反应，即使是在深夜或您外出不在家时。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择燃气传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**检测到燃气**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制多个传感器被指定为触发目标时触发器的行为。
7. 在**至少持续**下，设置传感器必须保持检测状态多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个传感器被指定为触发目标时，控制触发器何时触发。选择**每个**，则任何被指定的传感器检测到燃气时都会触发；选择**首个**，则仅当组中第一个传感器检测到燃气时触发；选择**全部**，则仅在所有被指定的传感器都检测到燃气后触发。
  required: false
  default: Each
For at least:
  description: 传感器必须保持检测状态多长时间后触发器才会触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.gas_detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.gas_detected
  target:
    entity_id: binary_sensor.kitchen_gas
{% endexample %}

每当 `binary_sensor.kitchen_gas` 转换为检测状态时，此触发器都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当多个传感器被指定为触发目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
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

{% include triggers/targets.md entity_type="gas detector" example="binary_sensor.kitchen_gas" %}

{% include triggers/behavior.md %}

## 背景知识

- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 使用**至少持续**选项可避免传感器短暂波动导致的误报。设置一个较短的延迟（例如一到两分钟）有助于确认读数是真实的。
- 要对相反的转换做出反应，请使用[燃气已清除](/home-assistant/triggers/air_quality.gas_cleared/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：厨房检测到燃气的瞬间收到紧急手机警报

想象一下，您在楼上或外出办事，而厨房里的一个灶具阀门正在泄漏。此自动化会在您的厨房燃气传感器检测到燃气的一瞬间，立即向您的手机发送紧急通知，让您尽早收到警告并采取行动。

- **触发器**：检测到燃气
  - **目标**：厨房燃气传感器
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "燃气检测通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify on kitchen gas detection"
  triggers:
    - trigger: air_quality.gas_detected
      target:
        entity_id: binary_sensor.kitchen_gas
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Gas detected in the kitchen!"
        title: "Gas alert"
{% endexample %}

{% enddetails %}

### 自动化：自动关闭燃气阀门以保护您的家

当燃气泄漏发生在所有人都熟睡或无人在家时，您希望房子能够自我保护。此自动化会监控家中的每一个燃气传感器，并在确认读数持续 30 秒后，自动关闭主燃气阀门。这层额外的安全保障意味着您无需依赖自己保持清醒并在附近，也能防止危险情况的发生。

- **触发器**：检测到燃气
- **目标**：所有燃气传感器（按标签）
- **触发条件**：每个
- **至少持续**：00:00:30
- **动作**：关闭阀门

{% details "自动关闭燃气的 YAML 示例" %}

{% example %}
automation: |
  alias: "Shut gas valve on detection"
  triggers:
    - trigger: air_quality.gas_detected
      target:
        label_id: gas_sensors
      options:
        behavior: each
        for: "00:00:30"
  actions:
    - action: valve.close_valve
      target:
        entity_id: valve.gas_main
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
