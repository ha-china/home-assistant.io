---
title: "检测到水分"
condition: moisture.is_detected
domain: moisture
description: "测试一个或多个水分传感器是否正在检测到水分。"
related_conditions:
  - moisture.is_not_detected
  - moisture.is_value
---

当检测到一个或多个水分二进制传感器（binary sensor）正在检测到水时，**检测到水分**条件通过。将其与漏水传感器配合使用，以在潮湿条件下控制自动化（automation）的执行，例如仅在当前存在漏水时才发送通知，或仅在地下室地板仍然潮湿时才运行例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Moisture is detected**。
5. 在 **Targets** 下（参见[目标（Targets）](#targets)），选择一个或多个漏水传感器、设备、一个区域（area）、一个楼层或一个标签。
6. 如果选择了多个目标，在 **Condition passes if** 下，选择 **Any** 或 **All**。
7. 在 **For at least** 下，你可以设置传感器必须持续检测到水分多长时间后条件才通过。保持为零，则一旦检测到水分条件即通过。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个水分传感器时，控制结果的组合方式。选择 **Any** 表示只要至少一个目标传感器正在检测到水分即通过，或选择 **All** 表示只有当所有传感器都在检测到水分时才通过。
For at least:
  description: 传感器必须持续检测到水分多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `moisture.is_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: moisture.is_detected
  target:
    entity_id: binary_sensor.kitchen_sink_leak
{% endexample %}

当厨房水槽下方的漏水传感器当前正在检测到水时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个水分传感器时，控制结果的组合方式：

    - `any`（默认）：只要至少一个目标传感器正在检测到水分即通过。
    - `all`：只有当所有目标传感器都在检测到水分时才通过。
  required: false
  type: string
  default: any
for:
  description: 传感器必须持续检测到水分多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="moisture detector" example="binary_sensor.kitchen_leak" %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件适用于具有 **moisture** 设备类别的二进制传感器，例如水浸传感器。
{% include conditions/unavailable_targets.md entities="sensors" %}
- 对于基于百分比的水分读数（例如土壤湿度探头），请改用[水分水平](/home-assistant/conditions/moisture.is_value/)。
- 要检查相反的状态，请使用[未检测到水分](/home-assistant/conditions/moisture.is_not_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：漏水警报持续时升级处理

当漏水传感器持续检测到水 5 分钟时，发送一条后续通知，这样短暂的滴水不会触发警报，而真正的漏水则会。

- **触发器**：时间模式：每分钟
- **条件**：检测到水分
  - **目标**：地下室漏水传感器
  - **For at least**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a persistent leak alert" %}

{% example %}
automation: |
  alias: "Escalate persistent basement leak"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: moisture.is_detected
      target:
        entity_id: binary_sensor.basement_leak
      options:
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The basement leak sensor has been wet for over 5 minutes."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
