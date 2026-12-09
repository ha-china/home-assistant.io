---
title: "燃气解除"
trigger: air_quality.gas_cleared
domain: air_quality
description: "当一个或多个燃气传感器停止检测到燃气时触发。"
related_triggers:
  - air_quality.gas_detected
---

**燃气解除**（Gas cleared）触发器在燃气传感器{% term entity %}停止检测到燃气后触发，让您知道危险已经过去，空气重新变得安全。在燃气警报带来的紧张之后，收到一条清晰、自动的确认信息，知道一切恢复正常，会让人感到非常安心。使用此触发器可以发送解除警报的通知、重新打开警报期间被关闭的燃气阀门，或者将您的家恢复到日常状态。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择燃气传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**燃气解除**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制多个传感器被指定为触发目标时触发器的行为。
7. 在**至少持续**下，设置传感器必须保持解除状态多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个传感器被指定为触发目标时，控制触发器何时触发。选择**每个**表示任一目标传感器解除时都触发，**首个**表示仅当组中第一个传感器解除时触发，**全部**表示仅在所有目标传感器都解除后触发。
  required: false
  default: Each
For at least:
  description: 传感器必须保持解除状态多长时间后触发器才会触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.gas_cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.gas_cleared
  target:
    entity_id: binary_sensor.kitchen_gas
{% endexample %}

每当 `binary_sensor.kitchen_gas` 转换为解除状态时都会触发。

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
- 使用**至少持续**选项来确保燃气确实已散去。设置五到十分钟的延迟，可以在您采取行动之前确认读数持续保持正常。
- 要对相反的状态转换做出反应，请使用[燃气检测](/home-assistant/triggers/air_quality.gas_detected/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：通过解除警报通知获得安心

燃气警报响起后，您最不希望的就是一直担心情况是否真正得到解决。这个自动化会等待家中所有燃气传感器至少保持解除状态十分钟，然后向您的手机发送一条令人安心的通知。无需再亲自检查传感器，也不必反复猜测是否可以安全回到室内。

- **触发器**：燃气解除
  - **目标**：所有燃气传感器（按标签）
  - **触发条件**：全部
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a gas all-clear notification" %}

{% example %}
automation: |
  alias: "Gas all-clear notification"
  triggers:
    - trigger: air_quality.gas_cleared
      target:
        label_id: gas_sensors
      options:
        behavior: all
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All gas sensors are clear."
        title: "Gas all-clear"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
