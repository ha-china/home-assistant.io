---
title: "启用 Climate React"
action: sensibo.enable_climate_react
domain: sensibo
description: "在 Sensibo 空调设备上启用并配置 Climate React。"
related_actions:
  - sensibo.get_device_capabilities
  - sensibo.full_state
---

使用此动作在 Sensibo 空调设备上启用并配置 Climate React。当温度、体感温度或湿度超过您设定的阈值时，Climate React 会自动将设备切换到您定义的状态。

启用此动作的同时也会开启 Climate React。高状态和低状态必须与 Sensibo API 期望的格式完全一致，因此第一次配置时，最简单的方法是在 Sensibo 应用中配置 Climate React。使用[获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)动作来查找您的设备的有效值。

{% include actions/ui_header.md %}

要从自动化或脚本中启用 Climate React：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的内容。在 **按目标** 下（参见[目标](#targets)），选择 Sensibo 空调设备。
6. 在该目标显示的动作中，在 **Sensibo** 下，选择 **启用 Climate React**。
7. 设置阈值、状态和触发类型。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Threshold high:
  description: 超过该值时应用高状态。
State high threshold:
  description: 当值超过高阈值时应用的完整状态。
Threshold low:
  description: 低于该值时应用低状态。
State low threshold:
  description: 当值低于低阈值时应用的完整状态。
Trigger type:
  description: 要响应的内容，可以是温度、体感温度或湿度。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sensibo.enable_climate_react`。一个基本示例如下：

{% example %}
action: |
  action: sensibo.enable_climate_react
  target:
    entity_id: climate.living_room
  data:
    high_temperature_threshold: 24
    high_temperature_state:
      on: true
      targetTemperature: 21
      mode: cool
      fanLevel: high
      temperatureUnit: C
      swing: stopped
      horizontalSwing: stopped
      light: "on"
    low_temperature_threshold: 19
    low_temperature_state:
      on: true
      targetTemperature: 23
      mode: heat
      fanLevel: high
      temperatureUnit: C
      swing: stopped
      horizontalSwing: stopped
      light: "on"
    smart_type: temperature
{% endexample %}

### YAML 中的选项

{% options_yaml %}
high_temperature_threshold:
  description: 超过该值时应用高状态。
  required: true
  type: float
high_temperature_state:
  description: 当值超过高阈值时应用的完整状态。
  required: true
  type: map
low_temperature_threshold:
  description: 低于该值时应用低状态。
  required: true
  type: float
low_temperature_state:
  description: 当值低于低阈值时应用的完整状态。
  required: true
  type: map
smart_type:
  description: 要响应的内容。可选择 temperature、feelslike 或 humidity。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 须知

- 高状态和低状态是完整状态。完整状态如下所示：

  ```yaml
  on: true
  fanLevel: high
  temperatureUnit: C
  targetTemperature: 23
  mode: cool
  swing: fixedBottom
  horizontalSwing: fixedLeft
  light: "on"
  ```

- 所有值均区分大小写，必须与 Sensibo API 期望的值一致。使用[获取设备模式能力](/home-assistant/actions/sensibo.get_device_capabilities/)动作来查找您的设备的有效值。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
