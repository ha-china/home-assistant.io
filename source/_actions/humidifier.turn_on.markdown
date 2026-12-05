---
title: "打开加湿器"
action: humidifier.turn_on
domain: humidifier
description: "打开加湿器。"
related_actions:
  - humidifier.turn_off
  - humidifier.toggle
  - humidifier.set_mode
  - humidifier.set_humidity
---

使用此动作可以打开加湿器、除湿机或恒湿器（hygrostat），例如开始为房间增加湿度。

{% include actions/ui_header.md %}

要从自动化或脚本中打开加湿器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要打开的加湿器。
6. 在该目标显示的动作中，选择 **打开加湿器**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `humidifier.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: humidifier.turn_on
  target:
    entity_id: humidifier.bedroom
{% endexample %}

这会打开 `humidifier.bedroom`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 值得了解

- 此动作仅适用于加湿器实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在早晨打开加湿器

在设定的时间打开加湿器，例如在您醒来之前开始为房间增加湿度。

- **触发器**：时间：07:00
- **动作**：打开加湿器
  - **目标**：卧室加湿器

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Turn on the bedroom humidifier in the morning"
    triggers:
      - trigger: time
        at: "07:00:00"
    actions:
      - action: humidifier.turn_on
        target:
          entity_id: humidifier.bedroom
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
