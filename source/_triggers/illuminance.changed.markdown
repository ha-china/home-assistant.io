---
title: "照度变化"
trigger: illuminance.changed
domain: illuminance
description: "当一个或多个照度值发生变化时触发。"
related_triggers:
  - illuminance.crossed_threshold
  - illuminance.detected
  - illuminance.cleared
---

**照度变化**（Illuminance changed）触发器在光照水平读数发生变化后触发。早晨的阳光照进卧室、台灯打开，或者云层遮蔽露台，这些都会表现为照度变化。使用阈值类型来筛选哪些变化对你的自动化有意义。

阈值类型控制新读数必须落在什么范围内触发器才会触发。你可以要求新值高于某个水平、低于某个水平、在某个范围内，或在某个范围之外。发生变化的实体必须是照度传感器。你可以使用带有照度设备类别的数字实体（number entity）作为阈值。

使用**照度变化**来记录光照趋势、在房间明显变亮或变暗时做出反应，或根据环境光照条件协调窗帘和照明。

{% include triggers/ui_header.md %}

要在自动化中使用**照度变化**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的光照传感器所在的区域（例如客厅或后院）。你也可以选择设备、特定实体或标签。当你以多个实体为目标（通过区域、标签或多个实体选择）时，只要其中任何一个发生变化，触发器就会触发。
5. 从该目标显示的触发器中，选择**照度变化**。
6. 在**阈值类型**下，配置哪种类型的变化会触发触发器：
   - 选择**任意变化**，在任何变化时触发，无论方向或新值如何。
   - 选择**高于**或**低于**并输入一个值，仅当新读数高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新读数在该范围之外时触发。
   - 对于每个选项，你可以输入以勒克斯（lux）为单位的固定值、选择传感器实体、选择数字实体，或选择[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些变化会触发触发器：

    - **任意变化**：在任何变化时触发，无论方向或新值如何。
    - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。读数等于阈值时不触发。
    - **在范围内**（含边界）：当新读数介于两个边界之间时触发。读数等于任一边界时也会触发。
    - **在范围外**（不含边界）：当新读数低于下限或高于上限时触发。读数等于任一边界时不触发。

    对于每种模式，你可以输入以勒克斯为单位的固定值，或引用传感器实体、数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**照度变化**被称为 `illuminance.changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: illuminance.changed
  target:
    entity_id: sensor.living_room_illuminance
  options:
    threshold:
      type: above
      value:
        number: 500
{% endexample %}

只要客厅照度传感器的读数变为高于 500 lx 的值，就会触发。若要在任何变化时触发（无论方向或数值），请使用 `type: any` 并省略 `value`。

若仅在新读数处于舒适的阅读范围内时触发：

{% example %}
trigger: |
  trigger: illuminance.changed
  target:
    entity_id:
      - sensor.living_room_illuminance
      - sensor.office_illuminance
  options:
    threshold:
      type: between
      value_min:
        number: 300
      value_max:
        number: 750
{% endexample %}

只要任一照度传感器变化到阅读范围内的值（300 lx 至 750 lx），就会触发。

若要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

{% example %}
trigger: |
  trigger: illuminance.changed
  target:
    entity_id: sensor.living_room_illuminance
  options:
    threshold:
      type: above
      value:
        entity: input_number.brightness_alert_threshold
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种类型的变化会触发触发器：

    - `type: any`：在任何照度变化时触发（无需其他键）。
    - `type: above`（不含边界）：设置一个最小值。当读数严格高于 `value` 时触发。读数等于 `value` 时不触发。`value` 需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当读数严格低于 `value` 时触发。读数等于 `value` 时不触发。`value` 需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当读数介于 `value_min` 和 `value_max` 之间时触发。读数等于任一边界时也会触发。`value_min` 和 `value_max` 各需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外条件。当读数低于 `value_min` 或高于 `value_max` 时触发。读数等于任一边界时不触发。`value_min` 和 `value_max` 各需提供 `number` 键（以勒克斯为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="illuminance sensor" example="sensor.living_room_illuminance" %}

## 良好实践

- 使用带有照度设备类别的传感器。
- 照度以勒克斯（lx）为单位。作为参考：明亮的办公室约为 500 lx，间接日光为数千 lx，直射阳光可超过 100,000 lx。
- 如果你使用实体作为阈值，其实体必须以 `lx` 为单位。如果单位不同或没有单位，触发器不会响应。
- 数字实体支持适用于阈值，而不适用于被检查的目标。数字实体必须使用照度设备类别。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会响应。例如，设置**高于** 500 lx 时，从 800 lx 变化到 600 lx 也会使触发器响应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任意变化**可在每次变化时触发，无论方向或新值落在何处。
- 若仅在照度读数首次越过特定水平时响应，请改用[照度越过阈值](/home-assistant/triggers/illuminance.crossed_threshold/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：露台过亮时关闭百叶窗

当露台照度传感器报告亮度突然增加时，关闭露台百叶窗，避免阳光直射家具。

- **触发器**：照度变化
  - **目标**：露台照度传感器
  - **阈值类型**：高于 30000 lx
- **动作**：关闭遮盖物
  - **目标**：cover.patio_blinds

{% details "YAML example for closing patio blinds on bright sunlight" %}

{% example %}
automation: |
  alias: "Close patio blinds in bright sunlight"
  triggers:
    - trigger: illuminance.changed
      target:
        entity_id: sensor.patio_illuminance
      options:
        threshold:
          type: above
          value:
            number: 30000
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
