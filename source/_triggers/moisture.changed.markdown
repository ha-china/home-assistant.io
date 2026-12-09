---
title: "湿度含量变化"
trigger: moisture.changed
domain: moisture
description: "当一个或多个湿度含量值发生变化时触发。"
related_triggers:
  - moisture.crossed_threshold
  - moisture.detected
  - moisture.cleared
---

**湿度含量变化**触发器在湿度读数发生变化后触发。花盆中的土壤湿度会随着土壤变干而缓慢下降，浇水后上升，或在条件稳定时保持在目标区间内。使用阈值类型来筛选哪些变化对你的自动化有意义。

使用**湿度含量变化**来记录土壤湿度趋势、在土壤过于干燥时触发植物浇水，或在读数发生可能预示问题的变化时向你发出警报。

{% include triggers/ui_header.md %}

要在自动化中使用**湿度含量变化**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择湿度传感器（例如土壤湿度探头）。你也可以选择一个区域、一个设备或一个标签。
5. 从该目标显示的触发器中，选择**湿度含量变化**。
6. 在**阈值类型**下，配置哪种类型的变化会触发触发器：
   - 选择**任意变化**，在任何变化时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值，仅当新读数高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新读数在该范围之外时触发。
   - 对于每个选项，你可以输入一个固定的百分比（0–100%），选择一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些变化会触发触发器：

    - **任意变化**：在任何变化时触发，无论方向或新值如何。
    - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。等于阈值的读数不会触发。
    - **在范围内**（含边界）：当新读数介于两个边界之间时触发。等于任一边界的读数会触发。
    - **在范围外**（不含边界）：当新读数低于下限或高于上限时触发。等于任一边界的读数不会触发。

    对于每种模式，你可以输入一个固定的百分比（0–100%），或引用一个传感器实体或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**湿度含量变化**被称为 `moisture.changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: moisture.changed
  target:
    entity_id: sensor.fiddle_leaf_soil_moisture
  options:
    threshold:
      type: below
      value:
        number: 25
{% endexample %}

只要琴叶榕的土壤湿度传感器移动到低于 25% 的值，就会触发。

要仅在读数保持在目标范围内时触发：

{% example %}
trigger: |
  trigger: moisture.changed
  target:
    entity_id:
      - sensor.tomato_soil_moisture
      - sensor.basil_soil_moisture
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 70
{% endexample %}

要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

{% example %}
trigger: |
  trigger: moisture.changed
  target:
    entity_id: sensor.fiddle_leaf_soil_moisture
  options:
    threshold:
      type: below
      value:
        entity: input_number.plant_dry_threshold
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种类型的变化会触发触发器：

    - `type: any`：在任何湿度变化时触发（无需其他键）。
    - `type: above`（不含边界）：设置一个最小值。当读数严格高于 `value` 时触发。等于 `value` 的读数不会触发。`value` 需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当读数严格低于 `value` 时触发。等于 `value` 的读数不会触发。`value` 需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。等于任一边界的读数会触发。`value_min` 和 `value_max` 各需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外区间。当读数低于 `value_min` 或高于 `value_max` 时触发。等于任一边界的读数不会触发。`value_min` 和 `value_max` 各需提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="moisture sensor" example="sensor.plant_moisture" %}

## 值得了解

- 此触发器适用于具有 **moisture** 设备类别的传感器，例如土壤湿度探头。对于干湿泄漏传感器，请改用[检测到湿度](/home-assistant/triggers/moisture.detected/)或[湿度消除](/home-assistant/triggers/moisture.cleared/)。
- 如果你使用实体作为阈值，其实体必须使用 `%` 作为单位。如果单位不同或没有单位，触发器不会响应。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会响应。例如，使用**高于** 30% 时，从 45% 变为 35% 会使触发器响应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任意变化**可在每次变化时触发，无论方向或新值落在何处。
- 要仅在湿度首次越过特定水平时响应，请改用[湿度含量越过阈值](/home-assistant/triggers/moisture.crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当土壤变干时给植物浇水

当室内植物的土壤湿度降至 25% 以下时，短暂打开连接到小型水泵的智能插座来浇水。

- **触发器**：湿度含量变化
  - **目标**：土壤湿度传感器
  - **阈值类型**：低于 25%
- **动作**：打开开关（浇水水泵）

{% details "YAML example for an automatic plant watering" %}

{% example %}
automation: |
  alias: "Water the fiddle leaf when soil is dry"
  triggers:
    - trigger: moisture.changed
      target:
        entity_id: sensor.fiddle_leaf_soil_moisture
      options:
        threshold:
          type: below
          value:
            number: 25
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.plant_pump
    - delay: "00:00:10"
    - action: switch.turn_off
      target:
        entity_id: switch.plant_pump
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
