---
title: "太阳高度角变化"
trigger: sun.elevation_changed
domain: sun
description: "每当太阳高度角变化时触发，可选择限制在你设置的阈值或范围内。"
related_triggers:
  - sun.elevation_crossed_threshold
  - sun.solar_noon
  - sun.solar_midnight
---

**太阳高度角变化**触发器在太阳高度角变化时触发。高度角是太阳与地平线之间的角度：0° 正好在地平线上，正值在地平线之上，负值在地平线之下。Home Assistant 会随着太阳在天空中移动而持续重新计算高度角。

使用阈值类型来筛选哪些变化是重要的。你可以对任何变化做出反应，也可以只对高于某个角度、低于某个角度、在某个范围内或范围外的变化做出反应。这对于记录太阳的运行轨迹，或用于在太阳停留在天空特定区域时做出响应的自动化非常有用。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **太阳高度角变化**。
5. 在 **阈值类型** 下，配置哪些变化会触发该触发器：
   - 选择 **任何变化**，无论数值如何，每次高度角变化都会触发。
   - 选择 **高于** 或 **低于** 并输入以度为单位的角度，仅当新高度角高于或低于该角度时触发。
   - 选择 **在范围内** 并输入下限和上限角度，仅当新高度角落在该范围内时触发。
   - 选择 **在范围外** 并输入下限和上限角度，仅当新高度角在该范围之外时触发。
   - 对于除 **任何变化** 之外的每个选项，你可以输入以度为单位的角度，或引用保存该角度的传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
6. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些变化会触发该触发器。角度以度为单位，其中 0° 为地平线，正值在地平线之上，负值在地平线之下。

    - **任何变化**：任何高度角变化都会触发，无论数值如何。
    - **高于** 或 **低于**（不含边界）：仅当新高度角严格高于或低于该角度时触发。
    - **在范围内**（含边界）：当新高度角介于两个角度之间或等于其中之一时触发。
    - **在范围外**（不含边界）：当新高度角低于下限角度或高于上限角度时触发。

    对于除 **任何变化** 之外的每种模式，你可以输入以度为单位的角度，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.elevation_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.elevation_changed
  options:
    threshold:
      type: any
{% endexample %}

这会在每次高度角变化时触发。若要仅在新高度角高于某个角度时触发，请使用 `type: above` 并指定一个值：

{% example %}
trigger: |
  trigger: sun.elevation_changed
  options:
    threshold:
      type: above
      value:
        number: 30
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种类型的变化会触发该触发器。角度以度为单位。

    - `type: any`：任何变化都会触发（无需其他键）。
    - `type: above`（不含边界）：当新高度角严格高于 `value` 时触发。`value` 需提供 `number` 键（以度为单位的角度）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：当新高度角严格低于 `value` 时触发。`value` 需提供 `number` 键（以度为单位的角度）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：当新高度角介于 `value_min` 和 `value_max` 之间或等于其中之一时触发。两者都需提供，各自使用 `number` 键（以度为单位的角度）或 `entity` 键。
    - `type: outside`（不含边界）：当新高度角低于 `value_min` 或高于 `value_max` 时触发。两者都需提供，各自使用 `number` 键（以度为单位的角度）或 `entity` 键。
  required: true
  type: map
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它始终监测你配置的家庭位置的太阳。
- 高度角更新频繁，因此 **任何变化** 和各阈值类型会在太阳移动时反复触发。如果你只想对某个角度的单次跨越做出反应，请改用[太阳高度角越过阈值](/home-assistant/triggers/sun.elevation_crossed_threshold/)。
- 太阳能达到的最大高度角取决于你的纬度和一年中的时间，因此请选择太阳在你的位置实际能达到的阈值角度。
- 若要使用命名的晨昏阶段而非原始角度，请使用[黎明](/home-assistant/triggers/sun.dawn/)和[黄昏](/home-assistant/triggers/sun.dusk/)。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待太阳移动，或临时设置一个太阳即将越过的阈值。

{% include triggers/more_examples.md %}

### 自动化：太阳高照时调暗灯光

当太阳高度角保持在 30° 以上时，将客厅灯光调暗，以便在日光充足时节省能源。

- **触发器**：太阳高度角变化
  - **阈值类型**：高于（30°）
- **动作**：打开灯（亮度 30%）
  - **目标**：客厅灯光

{% details "YAML example for dimming lights while the sun is high" %}

{% example %}
automation: |
  alias: "Dim lights while the sun is high"
  triggers:
    - trigger: sun.elevation_changed
      options:
        threshold:
          type: above
          value:
            number: 30
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness_pct: 30
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
