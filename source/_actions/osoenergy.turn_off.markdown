---
title: "关闭加热"
action: osoenergy.turn_off
domain: osoenergy
description: "关闭 OSO Energy 热水器的加热。"
related_actions:
  - osoenergy.turn_on
---

使用此动作关闭热水器的加热。您可以将其关闭一小时，或直到达到最低温度。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭加热：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要关闭的热水器。
6. 在该目标显示的动作中，在 **OSO Energy** 下，选择 **Turn off heating**。
7. 设置 **Until temp limit** 以选择是关闭直到达到最低温度，还是关闭一小时。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Until temp limit:
  description: 启用时关闭加热直到达到最低温度，禁用时关闭一小时。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `osoenergy.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: osoenergy.turn_off
  target:
    entity_id: water_heater.heater
  data:
    until_temp_limit: true
{% endexample %}

这将关闭加热，直到达到最低温度。

### YAML 中的选项

{% options_yaml %}
until_temp_limit:
  description: >
    设置为 true 时关闭加热直到达到最低温度，设置为 false 时关闭一小时。
  required: true
  type: boolean
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
