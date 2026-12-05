---
title: "关闭加湿器"
action: humidifier.turn_off
domain: humidifier
description: "关闭加湿器。"
related_actions:
  - humidifier.turn_on
  - humidifier.toggle
  - humidifier.set_mode
  - humidifier.set_humidity
---

使用此动作关闭加湿器、除湿器或湿度调节器，例如在夜间将其停止。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭加湿器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要关闭的加湿器。
6. 在该目标显示的动作中，选择 **Turn off humidifier**。
7. 选择 **Save**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `humidifier.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: humidifier.turn_off
  target:
    entity_id: humidifier.bedroom
{% endexample %}

这将关闭 `humidifier.bedroom`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于加湿器实体（entity）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在夜间关闭加湿器

在设定的时间关闭加湿器，例如让夜间保持安静。

- **触发器**：时间：23:00
- **动作**：关闭加湿器
  - **目标**：卧室加湿器

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn off the bedroom humidifier at night"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: humidifier.turn_off
        target:
          entity_id: humidifier.bedroom
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
