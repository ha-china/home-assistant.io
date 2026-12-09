---
title: "水浸解除"
trigger: moisture.cleared
domain: moisture
description: "当一个或多个水浸传感器停止检测到水浸时触发。"
related_triggers:
  - moisture.detected
  - moisture.changed
  - moisture.crossed_threshold
---

**水浸解除**触发器（trigger）在一个或多个水浸二进制传感器（binary sensor）停止检测到水时触发。可以用它来了解漏水何时已经干涸、刚拖过的地板何时重新变干，或在潮湿区域恢复正常后重置警告。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Moisture cleared**。
5. 选择 **Add target**（参见[目标（target）](#targets)），并选择要监视的漏水传感器。你也可以选择区域（area）、楼层、设备（device）或标签（label）。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制目标为多个传感器时触发器的行为。
7. 在 **For at least** 下，你可以设置传感器必须保持干燥多长时间后触发器才会触发。使用此选项可避免对滴水之间的短暂恢复做出反应。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个水浸传感器时，控制触发器何时触发：

    - **Each**（默认）：每当任一目标传感器停止检测到水浸时触发。
    - **First**：仅在第一个传感器停止检测到水浸时触发。
    - **All**：仅在所有目标传感器都停止检测到水浸后触发。
  required: false
For at least:
  description: 传感器必须保持干燥多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `moisture.cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: moisture.cleared
  target:
    entity_id: binary_sensor.basement_leak
  options:
    for: "00:10:00"
{% endexample %}

这会在地下室漏水传感器已保持干燥 10 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个水浸传感器时，控制触发器何时触发：

    - `each`（默认）：每当任一目标传感器停止检测到水浸时触发。
    - `first`：仅在第一个传感器停止检测到水浸时触发。
    - `all`：仅在所有目标传感器都停止检测到水浸后触发。
  required: false
  type: string
  default: each
for:
  description: 传感器必须保持干燥多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="moisture detector" example="binary_sensor.kitchen_leak" %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器适用于具有 **moisture** 设备类别（device class）的二进制传感器，例如漏水传感器。
- 处于 `unknown` 或 `unavailable` 状态的传感器不算作干燥。
- 将 **For at least** 设置为几分钟，有助于避免在该区域仍然潮湿时对短暂的恢复做出反应。
- 要在首次检测到水浸时做出反应，请使用[水浸检测](/home-assistant/triggers/moisture.detected/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：区域干燥后清除漏水警告

在漏水传感器保持干燥 15 分钟后，发送通知，让你知道情况已稳定，可以确认该警报。

- **触发器**：Moisture cleared
  - **目标**：地下室漏水传感器
  - **Trigger when**：Each
  - **For at least**：00:15:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a leak-cleared notification" %}

{% example %}
automation: |
  alias: "Notify when basement leak is cleared"
  triggers:
    - trigger: moisture.cleared
      target:
        entity_id: binary_sensor.basement_leak
      options:
        for: "00:15:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The basement leak sensor has been dry for 15 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
