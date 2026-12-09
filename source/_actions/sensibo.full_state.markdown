---
title: "设置完整状态"
action: sensibo.full_state
domain: sensibo
description: "通过单条命令向 Sensibo 空调设备发送完整状态。"
related_actions:
  - sensibo.get_device_capabilities
  - sensibo.assume_state
---

使用此动作（action）可以通过一条命令向 Sensibo 空调设备发送完整状态，而无需逐项更改各个设置。

这些值必须与 Sensibo API 所期望的值一致，并且区分大小写。只需提供您的设备所支持的字段。请先使用[获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)动作来查找您的设备的有效值。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置完整状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择 Sensibo 空调设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择**设置完整状态**。
7. 选择 **HVAC 模式**并设置您的设备支持的其他选项。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
HVAC mode:
  description: 要设置的 HVAC 模式。可选择 cool、heat、fan、auto、dry 或 off。
Target temperature:
  description: 要设置的目标温度（如果您的设备支持）。
  required: false
Fan mode:
  description: 要设置的风扇模式（如果您的设备支持）。
  required: false
Swing mode:
  description: 要设置的摆风模式（如果您的设备支持）。
  required: false
Horizontal swing mode:
  description: 要设置的水平摆风模式（如果您的设备支持）。
  required: false
Light:
  description: 打开、关闭或调暗设备灯光（如果您的设备支持）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sensibo.full_state`。一个基本示例如下：

{% example %}
action: |
  action: sensibo.full_state
  target:
    entity_id: climate.living_room
  data:
    mode: heat
    target_temperature: 23
{% endexample %}

### YAML 中的选项

{% options_yaml %}
mode:
  description: 要设置的 HVAC 模式。可选择 cool、heat、fan、auto、dry 或 off。
  required: true
  type: string
target_temperature:
  description: 要设置的目标温度（如果您的设备支持）。
  required: false
  type: integer
fan_mode:
  description: 要设置的风扇模式（如果您的设备支持）。
  required: false
  type: string
swing_mode:
  description: 要设置的摆风模式（如果您的设备支持）。
  required: false
  type: string
horizontal_swing_mode:
  description: 要设置的水平摆风模式（如果您的设备支持）。
  required: false
  type: string
light:
  description: 打开、关闭或调暗设备灯光（如果您的设备支持）。可选择 on、off 或 dim。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 须知

- 所有值均区分大小写，必须与 Sensibo API 所期望的值一致。使用[获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)动作来查找您的设备的有效值。
- 只需提供您的设备所支持的字段。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在傍晚设置完整状态

每天下午 6 点为 HVAC 设备应用完整状态。

- **触发器**：时间
  - **时间**：`18:00`
- **动作**：Sensibo：设置完整状态
  - **目标**：客厅

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Example full state"
  triggers:
    - trigger: time
      at: "18:00:00"
  actions:
    - action: sensibo.full_state
      target:
        entity_id: climate.hvac_device
      data:
        mode: heat
        target_temperature: 23
        fan_mode: medium
        swing_mode: fixedMiddleTop
        horizontal_swing_mode: fixedCenter
        light: "off"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
