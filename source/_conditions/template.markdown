---
title: "模板"
condition: template
domain: homeassistant
description: "测试模板是否渲染为 true。"
related_conditions:
  - state
  - numeric_state
---

**模板**（Template）条件会检查某个[模板](/home-assistant/docs/templating/)当前是否渲染为 `true`。当没有其他条件能满足你的需求时，可以使用它。例如，模板可以比较两个传感器，或者检查启动自动化的触发器的数据。

如果其他条件（例如[状态](/home-assistant/conditions/state/)或[数值状态](/home-assistant/conditions/numeric_state/)）能进行相同的检查，那么那些条件更容易设置，之后也更容易阅读。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Template**。
5. 在 **Value template** 中，输入一个在自动化应继续时渲染为 `true` 的模板。
   - 要先测试你的模板，可以使用[模板编辑器](/home-assistant/docs/tools/dev-tools/#template-editor-tab)。
6. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Value template:
  description: 要检查的模板。如果模板渲染为 `true`，则条件通过。
  required: true
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: template`。一个基本示例如下：

{% example %}
condition: |
  condition: template
  value_template: >
    {{ state_attr('climate.living_room', 'temperature') | float(0) > 20 }}
{% endexample %}

当客厅恒温器的目标温度高于 20 时，此条件通过。

### YAML 中的选项

YAML 中的选项与 UI 中的相同。

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，使用 `template`。
  required: true
  type: string
value_template:
  description: 要检查的模板。如果模板渲染为 `true`，则条件通过。
  required: true
  type: template
{% endoptions_yaml %}

### 简写表示法

在 YAML 中，你也可以只写模板本身来表示模板条件，而无需 `condition` 和 `value_template`。以下示例与基本示例的效果相同：

{% example %}
automation: |
  conditions:
    - "{{ state_attr('climate.living_room', 'temperature') | float(0) > 20 }}"
{% endexample %}

你可以在 Home Assistant 接受条件的任何地方使用简写。这包括：

- 自动化的 `conditions`，可以单独使用，也可以与其他条件一起放在列表中
- **And**、**Or** 和 **Not** 块的 `conditions`
- **Choose** 选项的 `conditions`，以及 **Repeat** 块的 `while` 和 `until`
- **If-then** 块的 `if`
- 动作之间的 **Condition** 步骤，写作 `condition: "{{ ... }}"`

以下示例将两个简写模板与一个 **State** 条件组合在一起。三个条件都必须满足：

{% example %}
automation: |
  conditions:
    - "{{ is_state('person.sam', 'home') }}"
    - condition: state
      entity_id: alarm_control_panel.home
      state: "disarmed"
    - "{{ now().hour < 22 }}"
{% endexample %}

## 了解更多

- 只有当模板渲染为 `true` 时，条件才会通过。大小写无关紧要，因此 `True` 也可以通过。其他值（例如 `1`、`yes` 或 `on`）则不会通过。
- 使用 `and` 或 `or` 组合值并不总是渲染为 `true` 或 `false`。例如，`{{ my_list is defined and my_list }}` 会渲染列表本身。此时条件不会通过，即使列表不为空。要得到 `true` 或 `false`，请使用比较，例如 `{{ my_list is defined and my_list | length > 0 }}`。
- 如果模板出错，条件会因错误而失败。错误会显示在追踪（trace）中。
- 如果模板中的实体不可用或未知，`float` 和 `int` 将无法转换其状态，模板会因错误而失败。请为它们提供默认值，例如 `float(0)`，或者先使用 `has_value()` 检查实体。
- 在自动化中，模板可以使用 `trigger` 变量，它描述了是什么启动了自动化。详情请参阅[可用的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。
- 此条件会立即检查模板。如果要在模板变为 true 时启动自动化，请使用[模板触发器](/home-assistant/triggers/template/)。
- 有关模板的更多信息，请参阅[自动化条件中的模板](/home-assistant/docs/templating/where-to-use/#automation-conditions)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当室外更凉爽时建议开窗

在 18:00，此自动化会发送通知，但仅当室外比室内更凉爽时。

- **触发器**：时间
  - **At time**：18:00:00
- **条件**：模板
  - **Value template**：`{{ has_value('sensor.outdoor_temperature') and has_value('sensor.indoor_temperature') and states('sensor.outdoor_temperature') | float < states('sensor.indoor_temperature') | float }}`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for suggesting to open the windows" %}

{% example %}
automation: |
  alias: "Suggest opening the windows"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: template
      value_template: >
        {{ has_value('sensor.outdoor_temperature')
           and has_value('sensor.indoor_temperature')
           and states('sensor.outdoor_temperature') | float
               < states('sensor.indoor_temperature') | float }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "It's cooler outside. Open the windows to cool down the house."
{% endexample %}

{% enddetails %}

### 自动化：仅在用电量大幅跳升时通知

当房屋的用电量发生变化时，此自动化会发送通知，但仅当用电量一次性上升超过 2000&nbsp;W 时。模板使用 `trigger` 变量来比较旧值和新值。

- **触发器**：状态改变
  - **实体**：House power（`sensor.house_power`）
- **条件**：模板
  - **Value template**：`{{ trigger.from_state.state | is_number and trigger.to_state.state | float(0) - trigger.from_state.state | float > 2000 }}`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a notification about a jump in power use" %}

{% example %}
automation: |
  alias: "Notify about a big jump in power use"
  triggers:
    - trigger: state
      entity_id: sensor.house_power
  conditions:
    - condition: template
      value_template: >
        {{ trigger.from_state.state | is_number
           and trigger.to_state.state | float(0)
               - trigger.from_state.state | float > 2000 }}
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The power use of the house just went up by more than 2000 W."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
