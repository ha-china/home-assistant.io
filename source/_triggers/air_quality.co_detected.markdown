---
title: "检测到一氧化碳"
trigger: air_quality.co_detected
domain: air_quality
description: "当一个或多个一氧化碳传感器开始检测到一氧化碳时触发。"
related_triggers:
  - air_quality.co_cleared
---

**检测到一氧化碳**触发器会在一氧化碳传感器{% term entity %}开始检测到一氧化碳的那一刻触发。一氧化碳无色无味，这使它成为最危险的家庭隐患之一，因为您根本无法凭自身感官察觉。此触发器让 Home Assistant 能够立即向您发出警告，无论您的家人正在睡觉、孩子在楼下玩耍，还是您在外工作。将它与响亮的警报器以及紧急手机通知搭配使用，可构建最强大的安全防护网。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见[目标](#targets)），选择您的一氧化碳传感器所在的区域（例如厨房或车库）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **Carbon monoxide detected**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制多个传感器作为目标时触发器的行为。
7. 在 **For at least** 下，设置传感器必须保持检测状态多久后触发器才会触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个传感器作为目标时，控制触发器何时触发。选择 **Each** 表示任何目标传感器检测到一氧化碳时都会触发，**First** 表示仅当组中第一个传感器检测到一氧化碳时触发，或 **All** 表示仅在所有目标传感器都检测到一氧化碳后才触发。
  required: false
  default: Each
For at least:
  description: 传感器必须保持检测状态多久后触发器才会触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `air_quality.co_detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: air_quality.co_detected
  target:
    entity_id: binary_sensor.hallway_co
{% endexample %}

每当 `binary_sensor.hallway_co` 转换为检测状态时，此触发器都会触发。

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

{% include triggers/targets.md entity_type="carbon monoxide detector" example="binary_sensor.hallway_carbon_monoxide" %}

{% include triggers/behavior.md %}

## 良好须知

- 触发器仅在传感器从已知的有效状态转换时触发。如果传感器从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 一氧化碳无色无味，因此自动化警报尤为重要。将此触发器与响亮的通知或警报器动作搭配使用，以获得最大安全性。
- 要对相反的转换做出反应，请使用[一氧化碳已清除](/home-assistant/triggers/air_quality.co_cleared/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：拉响警报并通知全家人

想象一下，您家中所有人都已熟睡，而故障的炉子开始泄漏一氧化碳。此自动化会在任何传感器检测到一氧化碳的瞬间触发家中所有警报器，并向您的手机发送紧急通知。这几秒钟的提前预警，能保护对您最重要的人。

- **触发器**：检测到一氧化碳
  - **目标**：所有一氧化碳传感器（按标签）
- **动作**：打开警报器
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "一氧化碳警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "CO alarm and notification"
  triggers:
    - trigger: air_quality.co_detected
      target:
        label_id: co_sensors
  actions:
    - action: siren.turn_on
      target:
        entity_id: siren.home_alarm
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Carbon monoxide detected!"
        title: "CO alert"
{% endexample %}

{% enddetails %}

### 自动化：一氧化碳积聚时自动为车库通风

在车库中怠速的汽车或运转的燃气工具会产生一氧化碳，并在封闭空间中快速积聚。此自动化会在确认持续一分钟的读数后打开排气扇，帮助在情况变得危险之前净化空气。您还可以将其与通知结合使用，以便了解需要检查导致积聚的原因。

- **触发器**：检测到一氧化碳
  - **目标**：车库一氧化碳传感器
  - **For at least**：00:01:00
- **动作**：打开风扇
  - **目标**：车库排气扇

{% details "检测到一氧化碳时通风的 YAML 示例" %}

{% example %}
automation: |
  alias: "Garage ventilation on CO detection"
  triggers:
    - trigger: air_quality.co_detected
      target:
        entity_id: binary_sensor.garage_co
      options:
        for: "00:01:00"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.garage_exhaust
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
