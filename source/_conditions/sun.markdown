---
title: "太阳"
condition: sun
domain: sun
description: "较早的条件，用于测试当前时间是在日出或日落之前还是之后。"
related_conditions:
  - sun.is_up
  - sun.is_set
  - sun.elevation
---

**太阳**条件检查当前时间是在日出或日落之前还是之后。您可以通过偏移量将这些时间提前或延后。例如，该条件可以在日落前一小时开始通过。

这是一个较早的条件。当您选择**添加条件**时，它已不在列表中，但使用它的自动化仍会继续工作。对于新的自动化，请使用**太阳**组中的条件，例如[太阳已升起](/home-assistant/conditions/sun.is_up/)或[太阳高度角](/home-assistant/conditions/sun.elevation/)。本页面帮助您阅读和修改已经使用**太阳**条件的自动化。

## 为新自动化选择太阳条件

对于新的自动化，请改用以下条件：

- 白天，从日出到日落：[太阳已升起](/home-assistant/conditions/sun.is_up/)
- 夜间，从日落到日出：[太阳已落下](/home-assistant/conditions/sun.is_set/)
- 日出或日落前后，代替偏移量：[太阳高度角](/home-assistant/conditions/sun.elevation/)
  - 角度比固定的时间偏移量更能随季节跟随室外的光线变化。
- 从日落到午夜：[太阳已落下](/home-assistant/conditions/sun.is_set/)，配合一个将**晚于**设置为 12:00 的[时间](/home-assistant/conditions/time/)条件
  - 这适用于太阳在 12:00 之前升起并在 12:00 之后落下的任何地方。
- 从午夜到日出：[太阳已落下](/home-assistant/conditions/sun.is_set/)，配合一个将**早于**设置为 12:00 的[时间](/home-assistant/conditions/time/)条件
  - 这适用于太阳在 12:00 之前升起并在 12:00 之后落下的任何地方。

## 在 UI 中编辑此条件

当您打开一个使用**太阳**条件的自动化时，编辑器会显示其选项：

{% options_ui %}
Condition type:
  description: 条件是检查事件之前的时间、事件之后的时间，还是两个事件之间的时间。
  required: true
After:
  description: 用于**晚于**和**介于之间**。条件从此事件开始通过。选择**日出**或**日落**。
  required: false
After offset:
  description: 调整**晚于**的时间。默认情况下没有偏移量。正的时长会使时间延后，负的时长会使时间提前。
  required: false
Before:
  description: 用于**早于**和**介于之间**。条件在此事件之前通过。选择**日出**或**日落**。
  required: false
Before offset:
  description: 调整**早于**的时间。默认情况下没有偏移量。正的时长会使时间延后，负的时长会使时间提前。
  required: false
{% endoptions_ui %}

要切换到较新的条件，请删除**太阳**条件，然后从**太阳**组中添加一个。

{% include conditions/yaml_header.md %}

在 YAML 中，该条件使用 `condition: sun`。一个基本示例如下：

{% example %}
condition: |
  condition: sun
  after: sunset
  after_offset: "-01:00:00"
{% endexample %}

这会在日落前一小时到午夜之间通过。

### YAML 中的选项

YAML 中的选项与 UI 中相同。您无需设置**条件类型**，而是设置 `before`、`after` 或两者。

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，请使用 `sun`。
  required: true
  type: string
after:
  description: 条件开始通过的事件。使用 `sunrise` 或 `sunset`。您必须设置 `after`、`before` 或两者。
  required: false
  type: string
after_offset:
  description: 调整 `after` 的时间。使用 `HH:MM:SS`、秒数，或包含 `days`、`hours`、`minutes` 和 `seconds` 的时长。负值会使时间提前，例如 `"-01:00:00"`。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
before:
  description: 条件通过到的事件。使用 `sunrise` 或 `sunset`。您必须设置 `after`、`before` 或两者。
  required: false
  type: string
before_offset:
  description: 调整 `before` 的时间。使用与 `after_offset` 相同的格式。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 该条件使用当天的日出和日落时间。一天从午夜开始，到午夜结束。
  - 如果只设置了**早于**，条件从午夜到该时间之间通过。
  - 如果只设置了**晚于**，条件从该时间到午夜之间通过。
- 将**晚于**设置为日出、**早于**设置为日落时，条件在白天通过。
- 将**晚于**设置为日落、**早于**设置为日出时，条件在夜间通过。在这种组合下，条件从日落到午夜，以及从午夜到日出之间通过。
- 下图显示了每种组合何时通过。在此示例中，日出时间为 06:00，日落时间为 18:00。绿色区域显示条件通过的时间。
  ![图表显示太阳条件何时通过，日出时间为 06:00，日落时间为 18:00](/home-assistant/images/docs/scripts/sun-conditions.svg)
- 在极地附近，有些日子没有日出或日落。在这些日子里，使用缺失事件的条件不会通过。[太阳已升起](/home-assistant/conditions/sun.is_up/)和[太阳高度角](/home-assistant/conditions/sun.elevation/)在这些日子里也能正常工作。

## 示例

这些示例展示了使用**太阳**条件的自动化，以及在新自动化中应改用什么。

### 自动化：夜间有移动时打开门廊灯

当门廊移动传感器检测到移动时，此自动化会打开门廊灯，但仅在日落和日出之间。

- **触发器**：状态改变
  - **实体**：门廊移动（`binary_sensor.porch_motion`）
  - **到**：已检测到
- **条件**：太阳
  - **条件类型**：介于之间
  - **晚于**：日落
  - **早于**：日出
- **动作**：打开灯
  - **目标**：门廊灯（`light.porch`）

在新的自动化中，请改用[太阳已落下](/home-assistant/conditions/sun.is_set/)。

{% details "YAML example for a porch light at night" %}

{% example %}
automation: |
  alias: "Porch light on motion at night"
  triggers:
    - trigger: state
      entity_id: binary_sensor.porch_motion
      to: "on"
  conditions:
    - condition: sun
      after: sunset
      before: sunrise
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：07:00 打开百叶窗，但仅在日出之后

在 07:00，此自动化会打开卧室百叶窗，但仅在太阳升起至少 30 分钟后。在冬季，当太阳升起较晚时，自动化不会打开百叶窗。

- **触发器**：时间
  - **在时间**：07:00:00
- **条件**：太阳
  - **条件类型**：晚于
  - **晚于**：日出
  - **晚于偏移量**：00:30:00
- **动作**：打开窗帘罩
  - **目标**：卧室百叶窗（`cover.bedroom_blinds`）

在新的自动化中，请改用[太阳高度角](/home-assistant/conditions/sun.elevation/)。选择一个与您想要的光线相匹配的角度，例如高于 5°。太阳到达该角度的时间会随季节变化。如果您需要精确的日出后 30 分钟，请在 YAML 中保留**太阳**条件。

{% details "YAML example for opening the blinds after sunrise" %}

{% example %}
automation: |
  alias: "Open the blinds after sunrise"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: sun
      after: sunrise
      after_offset: "00:30:00"
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.bedroom_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
