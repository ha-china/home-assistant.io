---
title: "设置加湿器模式"
action: humidifier.set_mode
domain: humidifier
description: "设置加湿器的模式。"
related_actions:
  - humidifier.set_humidity
  - humidifier.turn_on
  - humidifier.turn_off
  - humidifier.toggle
---

使用此动作设置加湿器的运行模式，例如切换到节能（eco）或离家（away）模式。此动作仅在你的加湿器支持多种模式时有效。可用模式及各模式的功能取决于设备。

{% include actions/ui_header.md %}

要在自动化或脚本中设置模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要设置的加湿器。
6. 在该目标显示的动作中，选择 **设置加湿器模式**。
7. 设置你要应用的 **模式**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Mode:
  description: 要设置的操作模式。必须是你的加湿器支持的模式之一，例如 "normal"、"eco" 或 "away"。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `humidifier.set_mode`。一个基本示例如下：

{% example %}
action: |
  action: humidifier.set_mode
  target:
    entity_id: humidifier.bedroom
  data:
    mode: "eco"
{% endexample %}

这会将 `humidifier.bedroom` 设置为 `eco` 模式。

### YAML 中的选项

{% options_yaml %}
mode:
  description: 要设置的操作模式。必须是你的加湿器支持的模式之一，例如 "normal"、"eco" 或 "away"。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持模式的加湿器实体（entity）。
- 如果你提供的模式不是加湿器支持的模式，动作将失败。请查阅提供该加湿器的集成的文档，了解其可用模式。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早上将加湿器切换到节能模式

在设定的时间将加湿器设置为特定模式，例如让它在白天更安静地运行。

- **触发器**：时间：07:15
- **动作**：设置加湿器模式
  - **目标**：卧室加湿器
  - **模式**：eco

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch the bedroom humidifier to eco mode"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: humidifier.set_mode
        target:
          entity_id: humidifier.bedroom
        data:
          mode: "eco"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
