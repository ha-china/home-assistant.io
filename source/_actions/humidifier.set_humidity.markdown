---
title: "设置加湿器目标湿度"
action: humidifier.set_humidity
domain: humidifier
description: "设置加湿器的目标湿度。"
related_actions:
  - humidifier.set_mode
  - humidifier.turn_on
  - humidifier.turn_off
  - humidifier.toggle
---

使用此操作设置加湿器的目标湿度，例如让房间保持在舒适的水平。

{% include actions/ui_header.md %}

要从自动化或脚本中设置目标湿度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要设置的加湿器。
6. 从该目标显示的动作中，选择 **设置加湿器目标湿度**。
7. 设置你想要应用的 **湿度**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Humidity:
  description: 目标湿度，以百分比表示，范围为 0 到 100。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此操作引用为 `humidifier.set_humidity`。一个基本示例如下所示：

{% example %}
action: |
  action: humidifier.set_humidity
  target:
    entity_id: humidifier.bedroom
  data:
    humidity: 60
{% endexample %}

这将 `humidifier.bedroom` 的目标湿度设置为 60%。

### YAML 中的选项

{% options_yaml %}
humidity:
  description: 目标湿度，以百分比表示，范围为 0 到 100。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- 此操作仅适用于加湿器实体。
- 可接受的湿度范围可能比 0 到 100 更窄，具体取决于你的加湿器。如果数值超出设备支持的范围，该操作将失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨提高目标湿度

在设定时间将加湿器设置为特定的目标湿度。

- **触发器**：时间：07:15
- **动作**：设置加湿器目标湿度
  - **目标**：卧室加湿器
  - **湿度**：60

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Raise the bedroom humidity in the morning"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: humidifier.set_humidity
        target:
          entity_id: humidifier.bedroom
        data:
          humidity: 60
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
