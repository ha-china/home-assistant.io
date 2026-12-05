---
title: "设置恒温器 HVAC 模式"
action: climate.set_hvac_mode
domain: climate
description: "设置气候设备的 HVAC 模式。"
related_actions:
  - climate.set_temperature
  - climate.set_preset_mode
  - climate.turn_on
  - climate.turn_off
---

使用此动作设置气候设备（climate device）的 HVAC 模式，例如在制热、制冷或关闭之间切换恒温器。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 HVAC 模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的气候设备。
6. 在该目标显示的动作中，选择 **Set thermostat HVAC mode**。
7. 设置您想要应用的 **HVAC mode**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
HVAC mode:
  description: 要设置的 HVAC 模式，例如 heat、cool 或 off。可用模式取决于气候设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `climate.set_hvac_mode`。一个基本示例如下：

{% example %}
action: |
  action: climate.set_hvac_mode
  target:
    entity_id: climate.living_room
  data:
    hvac_mode: heat
{% endexample %}

这会将 `climate.living_room` 设置为制热模式。

### YAML 中的选项

{% options_yaml %}
hvac_mode:
  description: 要设置的 HVAC 模式，例如 heat、cool 或 off。可用模式取决于气候设备。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 可用的 HVAC 模式取决于气候设备。常见模式有 `off`、`heat`、`cool`、`heat_cool`、`auto`、`dry` 和 `fan_only`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：炎热午后切换到制冷

当室内温度超过阈值时，将气候设备设置为制冷。

- **触发器**：数值状态超过阈值
  - **实体**：客厅温度
  - **Above**：`26`
- **动作**：Set thermostat HVAC mode
  - **目标**：客厅恒温器
  - **HVAC mode**：cool

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch the thermostat to cooling on a hot afternoon"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.living_room_temperature
        above: 26
    actions:
      - action: climate.set_hvac_mode
        target:
          entity_id: climate.living_room
        data:
          hvac_mode: cool
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
