---
title: "开关处于开启状态"
condition: switch.is_on
domain: switch
description: "测试一个或多个开关是否处于开启状态。"
related_conditions:
  - switch.is_off
---

当自动化（automation）只应在某个开关已经开启时才继续执行时，**开关处于开启状态**条件非常有用。可以用它来避免重复执行动作、在执行其他操作前确认电源插头正在供电，或根据开关当前是否正在使用来对自动化进行分支。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的开关。你也可以选择一个区域、楼层、设备或标签。
5. 在为该目标显示的条件中，选择 **开关处于开启状态**。
6. 在 **条件满足条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置开关必须已开启多长时间。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个开关时，控制是**任意**一个目标开关必须开启，还是**所有**目标开关都必须开启。
  required: false
For at least:
  description: 开关必须已开启多长时间条件才能满足。默认为 `0`（无最短持续时间要求）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `switch.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: switch.is_on
  target:
    entity_id: switch.coffee_machine
{% endexample %}

当 `switch.coffee_machine` 处于开启状态时，此条件满足。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个开关时，控制是 `any`（任意）还是 `all`（所有）目标开关必须开启。
  required: false
  type: string
  default: any
for:
  description: 开关必须已开启多长时间条件才能满足。接受持续时间字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="switch or toggle helper" example="switch.coffee_maker" %}

{% include conditions/behavior.md %}

## 背景知识

- 你可以使用开关实体和[开关辅助元素（toggle helper）](/home-assistant/integrations/input_boolean/)（`input_boolean`）作为[目标](/home-assistant/docs/automation/targets/)。
{% include conditions/unavailable_targets.md entities="switches" %}
- 要检查相反的状态，请使用[开关处于关闭状态](/home-assistant/conditions/switch.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：离家时熨斗仍开启则发出警告

当你离开家时，此自动化会检查熨斗的电源插头是否仍然开启，并发送通知，以便你可以远程将其关闭。

- **触发器**：状态改变：人员离开家
- **条件**：开关处于开启状态
  - **目标**：熨斗电源插头
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for an iron-left-on warning" %}

{% example %}
automation: |
  alias: "Warn if iron is still on when leaving home"
  triggers:
    - trigger: state
      entity_id: person.me
      from: "home"
  conditions:
    - condition: switch.is_on
      target:
        entity_id: switch.iron_power_plug
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The iron is still on. Tap to turn it off."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
