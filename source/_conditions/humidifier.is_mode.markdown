---
title: "加湿器处于某模式"
condition: humidifier.is_mode
domain: humidifier
description: "检查一个或多个加湿器是否设置为特定模式。"
related_conditions:
  - humidifier.is_on
  - humidifier.is_humidifying
  - humidifier.is_drying
---

当加湿器 {% term entity %} 设置为特定运行模式时，**加湿器处于某模式** 条件通过。模式因设备而异，通常包括 **Normal**、**Eco**、**Sleep**、**Auto** 或 **Baby** 等选项，但具体可用模式取决于你的设备。使用 **加湿器处于某模式** 可以让自动化仅在加湿器设置为特定模式时运行。例如，如果加湿器已经处于睡眠模式，则跳过场景切换。

当你指定多个加湿器时，条件的 **条件通过如果** 选项控制如何合并检查结果。你可以要求任一目标加湿器处于所选模式，或要求所有目标加湿器都处于所选模式。

{% include conditions/ui_header.md %}

要在自动化中使用 **加湿器处于某模式**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择加湿器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **加湿器处于某模式**。
6. 在 **模式** 下，选择一个或多个要检查的模式。仅显示目标设备上可用的模式。
7. 在 **条件通过如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**，以控制指定多个加湿器时检查的行为方式。
8. 在 **至少持续** 下，设置加湿器必须处于所选模式多长时间后条件才通过。保持为零则立即通过。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
模式:
  description: 要检查的一个或多个模式。仅显示目标设备上可用的模式。典型模式包括 **Normal**、**Eco**、**Not home**、**Boost**、**Comfort**、**Home**、**Sleep**、**Auto** 和 **Baby**，但具体模式取决于你的设备。
条件通过如果:
  description: 当指定多个加湿器时，控制如何合并结果。选择 **Any** 表示只要至少一个目标加湿器处于所选模式就通过，选择 **All** 表示仅当所有目标加湿器都处于所选模式时才通过。默认是 **Any**。
至少持续:
  description: 加湿器必须连续处于所选模式多长时间后条件才通过。默认是 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**加湿器处于某模式** 被称为 `humidifier.is_mode`。一个基本示例如下：

{% example %}
condition: |
  condition: humidifier.is_mode
  target:
    entity_id: humidifier.bedroom
  options:
    mode: "sleep"
{% endexample %}

当卧室加湿器当前设置为睡眠模式时，该条件通过。

要检查多个模式中的任意一个：

{% example %}
condition: |
  condition: humidifier.is_mode
  target:
    entity_id: humidifier.bedroom
  options:
    mode:
      - "sleep"
      - "eco"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    要检查的一个或多个模式。接受单个模式字符串或模式列表。典型模式包括 `normal`、`eco`、`away`、`boost`、`comfort`、`home`、`sleep`、`auto` 和 `baby`，但具体可用模式取决于你的设备。
  required: false
  type: [string, list]
behavior:
  description: >
    当指定多个加湿器时，控制如何合并结果。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    加湿器必须连续处于所选模式多长时间后条件才通过。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有接受的格式，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 目标加湿器必须支持模式。
- 可用模式完全取决于设备。请查看加湿器的文档或 Home Assistant 中实体的属性，以了解支持哪些模式。
- 此条件检查加湿器*当前设置*的模式，而不是它是否正在该模式下主动运行。
- 要改为检查一般的开/关状态，请使用[加湿器已开启](/home-assistant/conditions/humidifier.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果睡眠模式已激活，则跳过夜间场景

当你按下就寝按钮时，激活夜间 {% term scene %}。但如果卧室加湿器已经处于睡眠模式，则跳过该场景，因为房间显然已经为休息做好了准备。

- **触发器**：状态变化：就寝按钮被按下
- **条件**：非
  - **条件**：加湿器处于某模式
    - **目标**：卧室加湿器
    - **模式**：Sleep
    - **条件通过如果**：Any
- **动作**：激活场景
  - **目标**：卧室夜间场景

{% details "在睡眠模式下跳过夜间场景的 YAML 示例" %}

{% example %}
automation: |
  alias: "Activate night scene if not in sleep mode"
  triggers:
    - trigger: state
      entity_id: input_button.bedtime
  conditions:
    - condition: not
      conditions:
        - condition: humidifier.is_mode
          target:
            entity_id: humidifier.bedroom
          options:
            mode: "sleep"
            behavior: any
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.bedroom_night
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
