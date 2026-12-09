---
title: "恒温器目标温度越过阈值"
trigger: climate.target_temperature_crossed_threshold
domain: climate
description: "当一个或多个恒温器的温度设定值越过阈值时触发。"
related_triggers:
  - climate.target_temperature_changed
  - climate.target_humidity_crossed_threshold
---

**恒温器目标温度越过阈值**触发器在恒温器{% term entity %}的目标温度（设定值）越过某个阈值时触发。与[恒温器目标温度变化](/home-assistant/triggers/climate.target_temperature_changed/)不同——后者在目标温度变化并落在某个特定值时触发——此触发器仅在设定值从阈值一侧越过到另一侧的那一刻触发。

当您想要在设定值进入或退出某个范围的确切时刻做出反应时，可以使用此触发器，例如当恒温器被调整到更激进或更保守的温度时。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器目标温度越过阈值**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的恒温器所在的区域（例如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**恒温器目标温度越过阈值**。
6. 在**阈值类型**下，配置哪种越界方式会触发触发器：
   - 选择**高于**并输入一个值，当设定值越过高于该值时触发。
   - 选择**低于**并输入一个值，当设定值越过低于该值时触发。
   - 选择**在范围内**并输入下限和上限，当设定值从范围外越过进入范围内时触发。
   - 选择**在范围外**并输入下限和上限，当设定值越过离开范围时触发。
   - 对于每个选项，您可以输入固定温度，或选择传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**单位**下，选择用于阈值比较的温度单位（°C 或 °F）。
8. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个恒温器时触发器的行为。
9. 在**至少持续**下，设置恒温器必须超出阈值多长时间后触发器才触发。保持为零则立即触发。
10. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪种越界方式会触发触发器：

    - **高于**（不含边界）：当设定值越过到严格高于阈值时触发。设定值等于阈值时不视为越界。
    - **低于**（不含边界）：当设定值越过到严格低于阈值时触发。设定值等于阈值时不视为越界。
    - **在范围内**（含边界）：当设定值越过进入范围时触发。设定值等于任一边界时视为在范围内。
    - **在范围外**（不含边界）：当设定值越过离开范围时触发。设定值等于任一边界时仍视为在范围内。

    对于每种模式，您可以输入固定温度，或引用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
Unit:
  description: 用于阈值比较的温度单位。接受 `°C` 或 `°F`。使用数值阈值时必填（使用实体引用时不需要）。默认为 `°C`。
Trigger when:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - **每个**（默认）：任何目标恒温器越过阈值时都会触发。
    - **第一个**：仅在第一次越过阈值时触发。
    - **全部**：仅在所有目标恒温器都越过阈值后触发。
  required: false
For at least:
  description: 恒温器设定值必须超出阈值多长时间后触发器才触发。有助于避免短暂调整导致的误触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器目标温度越过阈值**被称为 `climate.target_temperature_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.target_temperature_crossed_threshold
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: above
      value:
        number: 24
        unit_of_measurement: "°C"
{% endexample %}

当 `climate.living_room` 的目标温度越过高于 24°C 时触发。

要在设定值越过进入节能范围时触发：

{% example %}
trigger: |
  trigger: climate.target_temperature_crossed_threshold
  target:
    entity_id: climate.living_room
  options:
    threshold:
      type: between
      value_min:
        number: 18
        unit_of_measurement: "°C"
      value_max:
        number: 22
        unit_of_measurement: "°C"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义触发器何时应触发的映射：

    - `type: above`（不含边界）：设置一个最小值。当设定值越过到严格高于 `value` 时触发。设定值等于 `value` 时不视为越界。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当设定值越过到严格低于 `value` 时触发。设定值等于 `value` 时不视为越界。`value` 需提供 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当设定值越过进入范围时触发。设定值等于任一边界时视为在范围内。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外条件。当设定值越过离开范围时触发。设定值等于任一边界时仍视为在范围内。需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面数字）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

    使用 `number` 键时，还必须包含 `unit_of_measurement` 以指定温度单位（`°C` 或 `°F`）。使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则触发器不会响应。

    例如：

    ```yaml
    threshold:
      type: outside
      value_min:
        entity: input_number.comfortable_temperature_min
      value_max:
        number: 24
        unit_of_measurement: °C
    ```

    `sensor` 或 `number` 实体的当前值将用作阈值，这使您可以动态比较两个温度设定值。
  required: true
  type: map
behavior:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - `each`（默认）：任何目标恒温器越过阈值时都会触发。
    - `first`：仅在第一次越过阈值时触发。
    - `all`：仅在所有目标恒温器都越过阈值后触发。
  required: false
  type: string
  default: each
for:
  description: |
    恒温器设定值必须超出阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在设定值超出阈值 10 秒后才触发，这有助于忽略意外或短暂的调整。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 良好实践

- 使用暴露目标温度属性的气候（climate）实体。
- 此触发器监控的是目标温度设定值（您希望恒温器维持的温度），而不是当前室温（实际测量的温度）。要对测量的室温变化做出反应，请改用[温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)。
- 阈值类型控制越界的方向。**高于**和**低于**在沿一个方向越过单个值时触发，而**在范围内**和**在范围外**在越过范围的边界时触发。
- 触发器仅在越界的时刻触发，而不是在设定值持续超出阈值期间。
- 要对落在某个特定值的任何变化做出反应，请改用[恒温器目标温度变化](/home-assistant/triggers/climate.target_temperature_changed/)。
- 所有温度值都会自动转换为您指定的单位。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当所有设定值降低时激活节能模式

当客厅区域的所有恒温器设定值都越过低于 20°C 时，激活节能模式预设以节省能源。等待所有恒温器可确保整个区域都已设置为节能状态。

- **触发器**：恒温器目标温度越过阈值
  - **目标**：客厅区域
  - **阈值类型**：低于（20°C）
  - **触发条件**：全部
- **动作**：设置恒温器预设模式

{% details "YAML example for activating economy mode" %}

{% example %}
automation: |
  alias: "Activate economy mode when all setpoints lowered"
  triggers:
    - trigger: climate.target_temperature_crossed_threshold
      target:
        area_id: living_room
      options:
        threshold:
          type: below
          value:
            number: 20
            unit_of_measurement: "°C"
        behavior: all
  actions:
    - action: climate.set_preset_mode
      target:
        area_id: living_room
      data:
        preset_mode: "eco"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
