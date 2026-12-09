---
title: "开关处于关闭状态"
condition: switch.is_off
domain: switch
description: "测试一个或多个开关是否处于关闭状态。"
related_conditions:
  - switch.is_on
---

当自动化应仅在开关当前未开启时才继续执行时，**开关处于关闭状态**条件非常有用。使用它可以避免发送重复的关闭命令、防止启动已经断电的设备，或仅在已知电源插头处于关闭状态时才执行操作。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的开关。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择 **开关处于关闭状态**。
6. 在 **条件满足条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置开关必须已关闭多长时间。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个开关时，控制是 **任意** 一个目标开关必须关闭，还是 **所有** 目标开关都必须关闭。
  required: false
For at least:
  description: 开关必须已关闭多长时间条件才能通过。默认值为 `0`（无最短持续时间要求）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `switch.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: switch.is_off
  target:
    entity_id: switch.porch_light
{% endexample %}

当 `switch.porch_light` 处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个开关时，控制是 `any`（任意）还是 `all`（所有）目标开关必须关闭。
  required: false
  type: string
  default: any
for:
  description: 开关必须已关闭多长时间条件才能通过。接受持续时间字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="switch or toggle helper" example="switch.coffee_maker" %}

{% include conditions/behavior.md %}

## 了解更多

- 你可以使用开关实体和[开关辅助元素（toggle helper）](/home-assistant/integrations/input_boolean/)（`input_boolean`）作为[目标](/home-assistant/docs/automation/targets/)。
{% include conditions/unavailable_targets.md entities="switches" %}
- 要检查相反的状态，请使用[开关处于开启状态](/home-assistant/conditions/switch.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在咖啡机关闭时于早晨启动咖啡机

当你的早晨例程运行时，如果咖啡机的电源插头已经开启，这将避免发送另一个启动命令。

- **触发器**：时间：07:00
- **条件**：开关处于关闭状态
  - **目标**：咖啡机电源插头
- **动作**：开启开关
  - **目标**：咖啡机电源插头

{% details "YAML example for a morning coffee start" %}

{% example %}
automation: |
  alias: "Start coffee machine at 07:00 if off"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: switch.is_off
      target:
        entity_id: switch.coffee_machine
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.coffee_machine
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
