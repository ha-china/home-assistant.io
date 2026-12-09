---
title: "太阳高度角"
condition: sun.elevation
domain: sun
description: "将太阳的高度角与您设置的阈值进行比较。"
related_conditions:
  - sun.is_up
  - sun.is_set
  - sun.is_night
---

当太阳的高度角满足您设置的阈值时，**太阳高度角**（Sun elevation）条件通过。高度角是太阳与地平线之间的角度：0° 表示正好在地平线上，正值表示在地平线之上，负值表示在地平线之下。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)来计算这个角度。

由于高度角跟踪的是太阳的真实位置，它能随季节变化而调整，这是固定的时钟时间无法做到的。您可以用它根据太阳实际的高低来控制自动化，例如只在太阳低到足以产生眩光时才关闭窗帘。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Sun elevation**。
5. 在 **Threshold type** 下，选择高度角的比较方式：
   - 选择 **Above** 或 **Below**，并输入以度为单位的角�度。
   - 选择 **In range**，并输入下限和上限角度。
   - 选择 **Outside range**，并输入下限和上限角度。
   - 对于每个选项，您可以输入固定的角度值（以度为单位），或引用一个传感器实体（entity）或保存该角度的[数字辅助元素](/home-assistant/integrations/input_number/)实体。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Threshold type:
  description: |
    太阳高度角的比较方式。角度以度为单位，0° 为地平线，正值在地平线之上，负值在地平线之下。

    - **Above**（不含边界）：当高度角严格大于该角度时通过。
    - **Below**（不含边界）：当高度角严格小于该角度时通过。
    - **In range**（含边界）：当高度角介于两个角度之间或等于其中之一时通过。
    - **Outside range**（不含边界）：当高度角超出任一角度时通过。

    对于每种模式，您可以输入固定的角度值（以度为单位），或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.elevation`。一个基本示例如下：

{% example %}
condition: |
  condition: sun.elevation
  options:
    threshold:
      type: below
      value:
        number: 4
{% endexample %}

当太阳高度角低于 4° 时通过，这通常是"天色渐暗"的常用替代条件。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    太阳高度角的比较方式。角度以度为单位。

    - `type: above`（不含边界）：当高度角严格大于 `value` 时通过。`value` 可使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：当高度角严格小于 `value` 时通过。`value` 可使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：当高度角介于 `value_min` 和 `value_max` 之间或等于其中之一时通过。两者都需提供，各自使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键。
    - `type: outside`（不含边界）：当高度角低于 `value_min` 或高于 `value_max` 时通过。两者都需提供，各自使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键。
  required: true
  type: map
{% endoptions_yaml %}

## 了解更多

- 此条件不使用目标。它始终检查您配置的家庭位置处的太阳。
- 0° 左右的阈值大致对应日出和日落。对于这些情况，[Sun is up](/home-assistant/conditions/sun.is_up/) 和 [Sun is set](/home-assistant/conditions/sun.is_set/) 更简单。当您需要特定角度时，再使用**太阳高度角**。
- 太阳能达到的最大高度角取决于您的纬度和一年中的时间，因此请选择在您所在位置太阳实际能达到的角度。
- 当您使用实体作为阈值时，其值会在条件运行时读取，而不会被持续跟踪。相反，每次自动化触发时都会重新评估该实体的值。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在太阳较低时关闭窗帘

当露台有人时，关闭朝西的窗帘，但仅在太阳位置较低（高度角低于 15°）、产生最多眩光时才执行。

- **触发器**：状态改变
  - **实体**：露台占用传感器
  - **到**：Detected
- **条件**：太阳高度角（低于 15°）
- **动作**：关闭遮盖物（cover）
  - **目标**：朝西的窗帘

{% details "YAML example for glare-based blinds" %}

{% example %}
automation: |
  alias: "Close blinds against low sun"
  triggers:
    - trigger: state
      entity_id: binary_sensor.patio_occupancy
      to: "on"
  conditions:
    - condition: sun.elevation
      options:
        threshold:
          type: below
          value:
            number: 15
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.west_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
