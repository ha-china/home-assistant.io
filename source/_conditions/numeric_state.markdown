---
title: "数值状态"
condition: numeric_state
domain: homeassistant
description: "测试实体状态中的数字，或其某个属性中的数字，是否高于或低于某个限值。"
related_conditions:
  - state
  - temperature.is_value
  - power.is_value
---

**数值状态**（Numeric state）条件检查某个数字当前是否高于或低于某个限值。该数字来自{% term entity %}（实体）的状态，或其某个属性。当自动化只应在某个值处于特定范围内时才继续执行时，可以使用它。例如，只有当房间温度高于 24&nbsp;°C，或设备电池电量低于 20% 时，自动化才继续执行。

限值可以是一个固定数字，也可以是另一个实体的值。使用你自己创建的[数字辅助元素](/home-assistant/integrations/input_number/#creating-a-number-helper)的值，可以在以后更改限值而无需编辑自动化。

如果编辑器显示了以你要检查的内容命名的条件，请改用那个条件。例如，温度请使用[温度值](/home-assistant/conditions/temperature.is_value/)，功率读数请使用[功率值](/home-assistant/conditions/power.is_value/)。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**数值状态**。
5. 在**实体**中，选择要检查的实体。
6. 可选：在**属性**中，选择要检查的属性以代替主状态。
7. 至少设置一个限值：
   - 对于下限，在**下限**下选择**固定数字**或**实体的值**。然后，在**高于**中输入数字或选择实体。
   - 对于上限，对**上限**和**低于**执行相同操作。
   - 要检查值是否在某个范围内，请同时设置两个限值。
8. 可选：在**值模板**中，输入一个从状态计算数字的模板。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Entity:
  description: 要检查的实体。
  required: true
Attribute:
  description: 要检查的实体属性，以代替主状态。
  required: false
Lower limit:
  description: "**高于**是**固定数字**还是**实体的值**。默认为**固定数字**。"
  required: false
Above:
  description: 值必须高于此数字。数字本身不通过。作为**实体的值**，你可以选择数字辅助元素、number 实体或传感器。
  required: false
Upper limit:
  description: "**低于**是**固定数字**还是**实体的值**。默认为**固定数字**。"
  required: false
Below:
  description: 值必须低于此数字。数字本身不通过。作为**实体的值**，你可以选择数字辅助元素、number 实体或传感器。
  required: false
Value template:
  description: 一个计算要检查数字的模板。例如，模板可以转换单位。在模板中，`state` 是实体的状态对象。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: numeric_state`。一个基本示例如下：

{% example %}
condition: |
  condition: numeric_state
  entity_id: sensor.living_room_temperature
  above: 17
  below: 25
{% endexample %}

当客厅温度高于 17 且低于 25 时，此条件通过。

### YAML 中的选项

YAML 中的选项与 UI 中相同。

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，使用 `numeric_state`。
  required: true
  type: string
entity_id:
  description: 要检查的实体 ID，或实体 ID 列表。有多个实体时，所有实体都必须在限值范围内。
  required: true
  type: [string, list]
attribute:
  description: 要检查的实体属性，以代替主状态。
  required: false
  type: string
above:
  description: >
    值必须高于此数字。除了数字，你还可以使用 `input_number`、`number`、`sensor` 或 `zone` 实体的实体 ID。此时条件将使用该实体的当前状态。你必须设置 `above`、`below`，或两者都设置。
  required: false
  type: [float, string]
below:
  description: >
    值必须低于此数字。除了数字，你还可以使用 `input_number`、`number`、`sensor` 或 `zone` 实体的实体 ID。此时条件将使用该实体的当前状态。你必须设置 `above`、`below`，或两者都设置。
  required: false
  type: [float, string]
value_template:
  description: >
    一个计算要检查数字的模板。在模板中，`state` 是实体的状态对象。
  required: false
  type: template
{% endoptions_yaml %}

以下示例在两个温度都低于 18 时通过：

{% example %}
condition: |
  condition: numeric_state
  entity_id:
    - sensor.kitchen_temperature
    - sensor.living_room_temperature
  below: 18
{% endexample %}

以下示例在检查限值之前，将传感器的值修正 2&nbsp;度：

{% example %}
condition: |
  condition: numeric_state
  entity_id: sensor.living_room_temperature
  above: 17
  below: 25
  value_template: "{{ float(state.state) + 2 }}"
{% endexample %}

## 条件的目标

此条件检查一个或多个实体：

- 使用 UI 选项**实体**，或 YAML 选项 `entity_id`，检查一个实体。
- 要检查多个实体，请在 YAML 中使用 `entity_id` 值列表。所有实体都必须在限值范围内。在 UI 中，为每个实体添加一个**数值状态**条件。

## 须知

- 与限值完全相同的值不会通过。例如，**高于**设置为 `24` 时，值为 `24` 不会通过。
- 如果值不可用（`unavailable`）或未知（`unknown`），条件不会通过。如果你用作限值的实体不可用或未知，也会发生同样的情况。
- 如果你用作限值的实体不存在，条件将因错误而失败。错误会显示在追踪中。
- 如果值不是数字，条件将因错误而失败。例如，像 `on` 或 `open` 这样的状态不是数字。错误会显示在追踪中。
- 如果你选择的**属性**是实体所没有的，条件不会通过。
- 此条件检查当前值。要在值越过限值时启动自动化，请使用[数值状态越过阈值](/home-assistant/triggers/numeric_state/)触发器。
- 要检查不是数字的状态，请使用[状态](/home-assistant/conditions/state/)条件。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在夜间温暖时打开卧室风扇

在 22:00，此自动化会打开卧室风扇，但仅当卧室温度高于 24&nbsp;°C 时。

- **触发器**：时间
  - **时间**：22:00:00
- **条件**：数值状态
  - **实体**：卧室温度（`sensor.bedroom_temperature`）
  - **高于**：24
- **动作**：打开风扇
  - **目标**：卧室风扇（`fan.bedroom`）

{% details "在温暖时打开卧室风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedroom fan on warm nights"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.bedroom_temperature
      above: 24
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom
{% endexample %}

{% enddetails %}

### 自动化：仅在土壤干燥时给花园浇水

每天早上 07:00，此自动化会打开花园灌溉，但仅当土壤湿度低于某个限值时。该限值来自你自己创建的[数字辅助元素](/home-assistant/integrations/input_number/#creating-a-number-helper)，例如**土壤湿度限值**（`input_number.soil_moisture_limit`）。要在以后更改限值，只需更改辅助元素的值，无需编辑自动化。

- **触发器**：时间
  - **时间**：07:00:00
- **条件**：数值状态
  - **实体**：花园土壤湿度（`sensor.garden_soil_moisture`）
  - **上限**：实体的值
  - **低于**：土壤湿度限值（`input_number.soil_moisture_limit`）
- **动作**：打开开关
  - **目标**：花园灌溉（`switch.garden_irrigation`）

{% details "在土壤干燥时给花园浇水的 YAML 示例" %}

{% example %}
automation: |
  alias: "Water the garden when the soil is dry"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.garden_soil_moisture
      below: input_number.soil_moisture_limit
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.garden_irrigation
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
