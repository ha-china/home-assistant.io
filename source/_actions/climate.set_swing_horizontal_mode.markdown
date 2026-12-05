---
title: "设置恒温器水平摆动模式"
action: climate.set_swing_horizontal_mode
domain: climate
description: "设置气候设备的水平摆动模式。"
related_actions:
  - climate.set_swing_mode
  - climate.set_fan_mode
  - climate.set_hvac_mode
---

使用此操作设置气候设备（climate device）的水平摆动模式，例如控制空调如何左右引导气流。

{% include actions/ui_header.md %}

要在自动化或脚本中设置水平摆动模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要控制的气候设备。
6. 在该目标显示的动作中，选择 **Set thermostat horizontal swing mode**。
7. 设置您要应用的 **Horizontal swing mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Horizontal swing mode:
  description: 要设置的水平摆动模式，例如 off 或 on。可用模式取决于气候设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `climate.set_swing_horizontal_mode`。一个基本示例如下：

{% example %}
action: |
  action: climate.set_swing_horizontal_mode
  target:
    entity_id: climate.living_room
  data:
    swing_horizontal_mode: "on"
{% endexample %}

这会开启 `climate.living_room` 的水平摆动。

### YAML 中的选项

{% options_yaml %}
swing_horizontal_mode:
  description: 要设置的水平摆动模式，例如 off 或 on。可用模式取决于气候设备。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 可用的水平摆动模式取决于气候设备。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：开始制冷时左右扩散气流

当气候设备开始制冷时，将其设置为左右摆动气流。

- **触发器**：数值状态越过阈值
  - **实体**：客厅温度
  - **Above**：`26`
- **动作**：Set thermostat horizontal swing mode
  - **目标**：客厅恒温器
  - **Horizontal swing mode**：on

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Spread the airflow sideways when cooling starts"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.living_room_temperature
        above: 26
    actions:
      - action: climate.set_swing_horizontal_mode
        target:
          entity_id: climate.living_room
        data:
          swing_horizontal_mode: "on"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
