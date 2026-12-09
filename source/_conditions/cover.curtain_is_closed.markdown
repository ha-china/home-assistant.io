---
title: "窗帘已关闭"
condition: cover.curtain_is_closed
domain: cover
description: "测试一个或多个窗帘是否已关闭。"
related_conditions:
  - cover.curtain_is_open
---

当目标窗帘中有一个或多个当前处于关闭状态时，**窗帘已关闭**条件通过。当自动化仅在自动化运行的那一刻窗帘仍处于关闭状态时才应继续时，请使用此条件。

此条件适用于提醒、照明检查以及依赖窗帘是否关闭的例行流程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **窗帘已关闭**。
5. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择窗帘所在的区域，例如客厅或卧室。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过，如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入在条件通过之前窗帘必须保持关闭的时长。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
条件通过，如果:
  description: 当目标为多个窗帘时，控制结果的组合方式。选择 **任意** 表示至少有一个目标窗帘关闭时即通过，选择 **全部** 表示仅当所有目标窗帘都关闭时才通过。默认为 **任意**。
  required: false
至少持续:
  description: 在条件通过之前窗帘必须保持关闭的时长。默认为 `0`（立即通过）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件引用为 `cover.curtain_is_closed`。一个基本示例如下：

{% example %}
condition: |
  condition: cover.curtain_is_closed
  target:
    entity_id: cover.living_room_curtain
{% endexample %}

当 `cover.living_room_curtain` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个窗帘时，控制结果的组合方式。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    在条件通过之前窗帘必须保持关闭的时长。接受诸如 `00:05:00` 的
    时长表示五分钟。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized curtain" example="cover.living_room_curtain" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有窗帘设备类别的 cover 实体。
{% include conditions/unavailable_targets.md entities="curtains" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：日出时如果窗帘仍处于关闭状态则打开它

在日出时，此自动化会检查窗帘是否仍处于关闭状态。如果是，Home Assistant 会打开它以引入日光。

- **触发器**：日出
- **条件**：窗帘已关闭
  - **目标**：客厅窗帘
- **动作**：打开窗帘

{% details "日出时打开窗帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open the curtain at sunrise"
  triggers:
    - trigger: sun.sunrise
  conditions:
    - condition: cover.curtain_is_closed
      target:
        entity_id: cover.living_room_curtain
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.living_room_curtain
{% endexample %}

{% enddetails %}

### 自动化：检测到移动时如果窗帘仍处于关闭状态则打开附近的灯

如果在检测到移动时窗帘仍处于关闭状态，此自动化会打开附近的灯，以便更容易看清该区域。

- **触发器**：状态改变
  - **实体**：走廊移动传感器
  - **变为**：检测到
- **条件**：窗帘已关闭
  - **目标**：客厅窗帘
- **动作**：打开灯
  - **目标**：客厅台灯

{% details "窗帘保持关闭时打开附近灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on a nearby light when the curtain is closed"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: cover.curtain_is_closed
      target:
        entity_id: cover.living_room_curtain
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
