---
title: "设置风扇转速"
action: fan.set_percentage
domain: fan
description: "设置风扇的转速。"
related_actions:
  - fan.increase_speed
  - fan.decrease_speed
---

当你明确知道想要的转速时，**设置风扇转速**动作非常有用。使用它可以将风扇调整到特定档位，例如 25% 的安静送风或 100% 的快速制冷。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在创建自动化，请在 **当** 部分添加触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择一个区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择 **设置风扇转速**。
7. 在 **百分比** 下，设置你想要的转速。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Percentage:
  description: 要设置的转速，范围为 0 到 100 百分比。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.set_percentage`。一个基本示例如下：

{% example %}
action: |
  action: fan.set_percentage
  target:
    entity_id: fan.office
  data:
    percentage: 40
{% endexample %}

这会将 `fan.office` 设置为 40% 的转速。

### YAML 中的选项

{% options_yaml %}
percentage:
  description: 要设置的转速，范围为 0 到 100 百分比。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持转速控制的风扇。
- 选择器允许 `0`，但某些设备可能会将其视为关闭或忽略它。
- 若要按步进调高或调低转速，请使用[提高风扇转速](/home-assistant/actions/fan.increase_speed/)或[降低风扇转速](/home-assistant/actions/fan.decrease_speed/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨将办公室风扇设置为安静转速

以轻柔的送风开始新的一天，在通话时减少干扰。

- **触发器**：时间：08:00
- **动作**：设置风扇转速
  - **目标**：办公室风扇
  - **百分比**：`35`%

{% details "安静办公室风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Office fan to 35 percent"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.office
      data:
        percentage: 35
{% endexample %}

{% enddetails %}

### 自动化：阳光照入时将客厅风扇调至全速

当午后的阳光开始加热房间时，你可以将风扇调至全速以加快制冷。

- **触发器**：时间：15:00
- **动作**：设置风扇转速
  - **目标**：客厅风扇
  - **百分比**：`100`%

{% details "午后强劲送风的 YAML 示例" %}

{% example %}
automation: |
  alias: "Living room fan to full speed"
  triggers:
    - trigger: time
      at: "15:00:00"
  actions:
    - action: fan.set_percentage
      target:
        entity_id: fan.living_room
      data:
        percentage: 100
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
