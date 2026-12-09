---
title: "检测到水汽"
trigger: moisture.detected
domain: moisture
description: "当一个或多个水汽传感器开始检测到水汽时触发。"
related_triggers:
  - moisture.cleared
  - moisture.changed
  - moisture.crossed_threshold
---

当检测到水汽（Moisture detected）触发器在一个或多个水汽二进制传感器开始检测到水时触发。可将其用于水槽下方、洗碗机后面、洗衣机旁边或地下室中的漏水传感器，以便在水出现的第一时间做出反应。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Moisture detected**。
5. 选择 **Add target**（参见[目标（Targets）](#targets)），并选择要监视的漏水传感器。你也可以选择区域、楼层、设备或标签。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制多个传感器作为目标时触发器的行为。
7. 在 **For at least** 下，你可以设置传感器必须持续检测到水汽多长时间后触发器才会触发。保持为零则立即触发。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个水汽传感器作为目标时，控制触发器何时触发：

    - **Each**（默认）：每当任一目标传感器开始检测到水汽时触发。
    - **First**：仅在第一个传感器开始检测到水汽时触发。
    - **All**：仅在所有目标传感器都开始检测到水汽后触发。
  required: false
For at least:
  description: 传感器必须持续检测到水汽多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `moisture.detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: moisture.detected
  target:
    entity_id: binary_sensor.kitchen_sink_leak
{% endexample %}

当厨房水槽下方的漏水传感器检测到水时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个水汽传感器作为目标时，控制触发器何时触发：

    - `each`（默认）：每当任一目标传感器开始检测到水汽时触发。
    - `first`：仅在第一个传感器开始检测到水汽时触发。
    - `all`：仅在所有目标传感器都开始检测到水汽后触发。
  required: false
  type: string
  default: each
for:
  description: 传感器必须持续检测到水汽多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="moisture detector" example="binary_sensor.kitchen_leak" %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器适用于具有 **moisture** 设备类别的二进制传感器，例如水漏传感器。
- 处于 `unknown` 或 `unavailable` 状态的传感器不算作检测到水汽。
- 若要在漏水消除时做出反应，请使用[水汽消除](/home-assistant/triggers/moisture.cleared/)。
- 对于基于百分比的水汽传感器（例如土壤湿度探头），请使用[水汽含量变化](/home-assistant/triggers/moisture.changed/)或[水汽含量超过阈值](/home-assistant/triggers/moisture.crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：检测到漏水时关闭水总阀

当家中任何漏水传感器检测到水时，关闭智能水阀并发送紧急通知。

- **触发器**：检测到水汽
  - **目标**：所有漏水传感器（按标签）
  - **触发条件**：Each
- **动作 1**：关闭阀门
  - **目标**：水总阀
- **动作 2**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a leak shutoff automation" %}

{% example %}
automation: |
  alias: "Shut off water on leak detection"
  triggers:
    - trigger: moisture.detected
      target:
        label_id: leak_sensors
  actions:
    - action: valve.close_valve
      target:
        entity_id: valve.water_main
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Leak detected! The water main has been closed."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
