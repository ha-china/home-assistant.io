---
title: "设置 Breeze"
action: renson.set_breeze
domain: renson
description: "配置 Renson 新风机的 Breeze 功能。"
related_actions:
  - renson.set_timer_level
  - renson.set_pollution_settings
---

**Renson: Set Breeze** 动作用于配置 Renson 新风机的 Breeze 功能。当室外温度超过设定值时，Breeze 会增强通风，从而帮助您的住宅自然降温。

您可以设置要使用的通风档位、激活 Breeze 的温度，以及是否开启该功能。

{% include actions/targets.md domain="fan" %}

{% include actions/ui_header.md %}

要在自动化或脚本中配置 Breeze：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择 Renson 新风机。
6. 在该目标显示的动作中，在 **Renson** 下选择 **Set Breeze**。
7. 选择 **Level** 和 **Temperature**，然后开启或关闭 **Activate**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Level:
  description: "Breeze 激活时使用的通风档位。可选：Level 1、Level 2、Level 3 或 Level 4。"
  required: true
Temperature:
  description: 激活 Breeze 的室外温度，单位为摄氏度，取值范围为 15 到 35。
  required: true
Activate:
  description: 是否开启或关闭 Breeze 功能。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `renson.set_breeze`。一个基本示例如下：

{% example %}
action: |
  action: renson.set_breeze
  target:
    entity_id: fan.ventilation
  data:
    breeze_level: level3
    temperature: 22
    activate: true
{% endexample %}

当室外温度超过 22 °C 时，这会以 3 级开启 Breeze。

### YAML 中的选项

{% options_yaml %}
breeze_level:
  description: >
    Breeze 激活时使用的通风档位。可选 `level1`、
    `level2`、`level3` 或 `level4`。
  required: true
  type: string
temperature:
  description: >
    激活 Breeze 的室外温度，单位为摄氏度，
    取值范围为 15 到 35。
  required: true
  type: integer
activate:
  description: 是否开启或关闭 Breeze 功能。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夏季开启 Breeze

此自动化在夏季开始时启用 Breeze 功能，这样每当室外变暖时，新风机就会加强通风。

- **触发器**：状态改变
  - **实体**：Summer mode 辅助元素
  - **到**：On
- **动作**：Renson: Set Breeze
  - **目标**：新风机
  - **Level**：`level3`
  - **Temperature**：`24`
  - **Activate**：开启

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Enable Breeze in summer"
  triggers:
    - trigger: state
      entity_id: input_boolean.summer_mode
      to: "on"
  actions:
    - action: renson.set_breeze
      target:
        entity_id: fan.ventilation
      data:
        breeze_level: level3
        temperature: 24
        activate: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
