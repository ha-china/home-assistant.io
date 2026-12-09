---
title: "恒温器目标湿度变化"
trigger: climate.target_humidity_changed
domain: climate
description: "当一个或多个恒温器的湿度设定点发生变化时触发。"
related_triggers:
  - climate.target_humidity_crossed_threshold
  - climate.target_temperature_changed
---

**恒温器目标湿度变化**触发器在恒温器{% term entity %}的目标湿度（设定点）发生变化后触发。目标湿度是你希望恒温器维持的湿度，而不是当前房间湿度。有些恒温器支持湿度控制，允许你在温度之外设置目标湿度水平。当你想对目标湿度的调整做出反应时，无论是通过用户界面、{% term automation %}、语音命令还是直接在设备上进行的调整，都可以使用此触发器。

使用阈值类型来筛选哪些变化对你的自动化有意义。你可以在任何变化时触发，也可以仅当新设定点高于、低于、处于某个特定范围之内或之外时触发。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器目标湿度变化**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的恒温器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器目标湿度变化**。
6. 在**阈值类型**下，配置哪种类型的变化会触发该触发器：
   - 选择**任何变化**以在任何变化时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值（以 % 为单位），仅当新设定点高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新设定点落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新设定点在该范围之外时触发。
   - 对于每个选项，你可以输入固定的百分比，或选择一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些变化会触发该触发器：

    - **任何变化**：在任何变化时触发，无论方向或新值如何。
    - **高于**或**低于**（不含边界）：仅当新设定点严格高于或低于阈值（以 % 为单位）时触发。设定点等于阈值时不触发。
    - **在范围内**（含边界）：当新设定点介于两个边界之间时触发。设定点等于任一边界时也会触发。
    - **在范围外**（不含边界）：当新设定点低于下限或高于上限时触发。设定点等于任一边界时不触发。

    对于每种模式，你可以输入固定的百分比，或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器目标湿度变化**被称为 `climate.target_humidity_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.target_humidity_changed
  target:
    entity_id: climate.bedroom
  options:
    threshold:
      type: above
      value:
        number: 50
{% endexample %}

只要 `climate.bedroom` 的目标湿度变为高于 50% 的值，就会触发。要在任何变化时触发（无论方向或值如何），请使用 `type: any` 并省略 `value`。

要仅当新设定点处于舒适范围内时触发：

{% example %}
trigger: |
  trigger: climate.target_humidity_changed
  target:
    entity_id: climate.bedroom
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 60
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种类型的变化会触发该触发器：

    - `type: any`：在任何目标湿度变化时触发（无需其他键）。
    - `type: above`（不含边界）：设置一个最小值。当设定点严格高于 `value` 时触发。设定点等于 `value` 时不触发。`value` 需提供 `number` 键（表示字面百分比 0–100）或 `entity` 键（表示 `input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当设定点严格低于 `value` 时触发。设定点等于 `value` 时不触发。`value` 需提供 `number` 键（表示字面百分比 0–100）或 `entity` 键（表示 `input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当设定点介于 `value_min` 和 `value_max` 之间时触发。设定点等于任一边界时也会触发。需提供 `value_min` 和 `value_max`，每个都带有 `number` 键（表示字面百分比 0–100）或 `entity` 键（表示 `input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外条件。当设定点低于 `value_min` 或高于 `value_max` 时触发。设定点等于任一边界时不触发。需提供 `value_min` 和 `value_max`，每个都带有 `number` 键（表示字面百分比 0–100）或 `entity` 键（表示 `input_number`、`number` 或 `sensor` 实体）。

    例如：

    ```yaml
    threshold:
      type: outside
      value_min:
        entity: input_number.comfortable_humidity_min
      value_max:
        number: 60
    ```

    `sensor` 或 `number` 实体的当前值将用作阈值，这让你可以动态比较两个湿度设定点。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md %}

## 了解更多

- 使用暴露了目标湿度属性的气候（climate）实体。
- 此触发器监控的是目标湿度设定点（你希望恒温器维持的湿度），而不是当前房间湿度（实际测量的湿度）。要对测得的房间湿度变化做出反应，请改用[相对湿度变化](/home-assistant/triggers/humidity.changed/)。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会做出反应。例如，使用**高于** 50% 时，从 60% 变为 55% 会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次变化时触发，无论方向或新值落在何处。
- 要仅在目标湿度首次越过特定水平时做出反应，请改用[恒温器目标湿度越过阈值](/home-assistant/triggers/climate.target_humidity_crossed_threshold/)。
- 湿度值以百分比表示（0-100%）。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当恒温器湿度设定点变化时调节加湿器

当卧室区域的恒温器将其目标湿度更改为高于 50% 的值时，打开所有独立加湿器以补充气候系统。

- **触发器**：恒温器目标湿度变化
  - **目标**：卧室区域
  - **阈值类型**：高于（50%）
- **动作**：打开加湿器

{% details "YAML example for supplemental humidifier control" %}

{% example %}
automation: |
  alias: "Turn on humidifiers for high humidity targets"
  triggers:
    - trigger: climate.target_humidity_changed
      target:
        area_id: bedroom
      options:
        threshold:
          type: above
          value:
            number: 50
  actions:
    - action: humidifier.turn_on
      target:
        entity_id: humidifier.bedroom
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
