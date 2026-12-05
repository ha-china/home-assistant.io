---
title: "设置恒温器目标温度"
action: climate.set_temperature
domain: climate
description: "设置温控设备的目标温度。"
related_actions:
  - climate.set_hvac_mode
  - climate.set_humidity
  - climate.set_preset_mode
---

使用此动作设置温控设备的目标温度，例如将房间加热到舒适的温度。

{% include actions/ui_header.md %}

要从自动化或脚本中设置目标温度：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择要控制的内容。在 **按目标**（见[目标](#targets)）下，选择要控制的温控设备。
6. 从该目标显示的动作中，选择 **设置恒温器目标温度**。
7. 设置要应用的温度选项。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
目标温度:
  description: 温度设定值。当设备以单一温度为目标时使用。
  required: false
目标温度上限:
  description: 目标温度范围中的最高温度。当设备以温度范围为目标（例如在制热/制冷模式下）时，与目标温度下限一起使用。
  required: false
目标温度下限:
  description: 目标温度范围中的最低温度。当设备以温度范围为目标（例如在制热/制冷模式下）时，与目标温度上限一起使用。
  required: false
HVAC 模式:
  description: 应用温度前要切换到的 HVAC 模式。若未设置，则保持当前模式。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `climate.set_temperature`。一个基本示例如下：

{% example %}
action: |
  action: climate.set_temperature
  target:
    entity_id: climate.living_room
  data:
    temperature: 21
    hvac_mode: heat
{% endexample %}

这会将 `climate.living_room` 设置为加热到 21 度。

要在制热/制冷模式下设置温度范围，请改用目标温度上限和下限：

{% example %}
action: |
  action: climate.set_temperature
  target:
    entity_id: climate.living_room
  data:
    target_temp_high: 24
    target_temp_low: 20
    hvac_mode: heat_cool
{% endexample %}

### YAML 中的选项

{% options_yaml %}
temperature:
  description: 温度设定值。当设备以单一温度为目标时使用。不要与目标温度上限和下限一起使用。
  required: false
  type: float
target_temp_high:
  description: 目标温度范围中的最高温度。当设备以温度范围为目标（例如在制热/制冷模式下）时，必须与目标温度下限一起使用。
  required: false
  type: float
target_temp_low:
  description: 目标温度范围中的最低温度。当设备以温度范围为目标（例如在制热/制冷模式下）时，必须与目标温度上限一起使用。
  required: false
  type: float
hvac_mode:
  description: 应用温度前要切换到的 HVAC 模式。若未设置，则保持当前模式。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- 根据设备支持的功能，使用单一目标温度或目标温度范围。处于制热/制冷模式的设备会同时使用目标温度上限和下限。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间调低温度

在睡前将温控设备设置为较低温度，以在夜间节省能源。

- **触发器**：时间：22:30
- **动作**：设置恒温器目标温度
  - **目标**：客厅恒温器
  - **目标温度**：18

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Lower the living room temperature at night"
    triggers:
      - trigger: time
        at: "22:30:00"
    actions:
      - action: climate.set_temperature
        target:
          entity_id: climate.living_room
        data:
          temperature: 18
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
