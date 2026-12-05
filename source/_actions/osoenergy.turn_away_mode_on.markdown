---
title: "设置离家模式"
action: osoenergy.turn_away_mode_on
domain: osoenergy
description: "在设定的时间段内为 OSO Energy 热水器开启离家模式。"
related_actions:
  - osoenergy.turn_on
  - osoenergy.turn_off
---

使用此动作可以在设定的天数内为热水器开启离家模式，例如在您度假时使用。离家模式会激活热水器的假日模式。

{% include actions/ui_header.md %}

要从自动化或脚本中开启离家模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要设置的热水器。
6. 在该目标显示的动作中，在 **OSO Energy** 下，选择 **Set away mode**。
7. 设置保持离家模式激活的 **Duration days** 天数。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Duration days:
  description: 保持离家模式激活的天数。必须在 1 到 365 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `osoenergy.turn_away_mode_on`。一个基本示例如下：

{% example %}
action: |
  action: osoenergy.turn_away_mode_on
  target:
    entity_id: water_heater.heater
  data:
    duration_days: 7
{% endexample %}

这会开启离家模式七天。

### YAML 中的选项

{% options_yaml %}
duration_days:
  description: >
    保持离家模式激活的天数。必须在 1 到 365 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
