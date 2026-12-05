---
title: "设置 V40 最小值"
action: osoenergy.set_v40_min
domain: osoenergy
description: "为 OSO Energy 热水器设置 40°C 下的最小水量。"
related_actions:
  - osoenergy.turn_on
  - osoenergy.turn_off
---

使用此动作设置热水器在 40°C 下的最小水量。当可用容量低于该值时，热水器会自动开启，以防止热水用尽。

{% include actions/ui_header.md %}

要从自动化或脚本中设置最小水量：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要设置的热水器。
6. 在该目标显示的动作中，选择 **OSO Energy: Set V40 min**。
7. 设置您要应用的 **V40 min** 值。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
V40 min:
  description: 40°C 下的最小水量，单位为升。必须在 200 到 550 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `osoenergy.set_v40_min`。一个基本示例如下：

{% example %}
action: |
  action: osoenergy.set_v40_min
  target:
    entity_id: water_heater.heater
  data:
    v40_min: 240
{% endexample %}

这会将 40°C 下的最小水量设置为 240 升。

### YAML 中的选项

{% options_yaml %}
v40_min:
  description: >
    40°C 下的最小水量，单位为升。必须在 200
    到 550 之间。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
