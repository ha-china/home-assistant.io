---
title: "设置恒温器风扇模式"
action: climate.set_fan_mode
domain: climate
description: "设置气候设备的风扇模式。"
related_actions:
  - climate.set_swing_mode
  - climate.set_swing_horizontal_mode
  - climate.set_hvac_mode
---

使用此动作设置气候设备（climate device）的风扇模式，例如改变空调的风扇速度。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置风扇模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的气候设备。
6. 在该目标显示的动作中，选择 **Set thermostat fan mode**。
7. 设置您想要应用的 **Fan mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Fan mode:
  description: 要设置的风扇模式，例如 low、medium 或 high。可用模式取决于气候设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `climate.set_fan_mode`。一个基本示例如下：

{% example %}
action: |
  action: climate.set_fan_mode
  target:
    entity_id: climate.living_room
  data:
    fan_mode: low
{% endexample %}

这会将 `climate.living_room` 的风扇设置为 low。

### YAML 中的选项

{% options_yaml %}
fan_mode:
  description: 要设置的风扇模式，例如 low、medium 或 high。可用模式取决于气候设备。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 可用的风扇模式取决于气候设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在炎热的下午提高风扇速度

当房间变暖时，将气候设备设置为更高的风扇速度。

- **Trigger**: Numeric state crossed threshold
  - **Entity**: Living room temperature
  - **Above**: `26`
- **Action**: Set thermostat fan mode
  - **Target**: Living room thermostat
  - **Fan mode**: high

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Increase the fan speed on a hot afternoon"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.living_room_temperature
        above: 26
    actions:
      - action: climate.set_fan_mode
        target:
          entity_id: climate.living_room
        data:
          fan_mode: high
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
