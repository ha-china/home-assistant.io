---
title: "遮阳篷已关闭"
condition: cover.awning_is_closed
domain: cover
description: "检查一个或多个遮阳篷是否已关闭。"
related_conditions:
  - cover.awning_is_open
---

当目标中的一个或多个遮阳篷当前处于关闭状态时，**遮阳篷已关闭**条件通过。当自动化只有在遮阳篷于自动化运行时仍保持关闭的情况下才应继续时，请使用此条件。

此条件适用于提醒、灯光检查以及依赖遮阳篷是否关闭的例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **遮阳篷已关闭**。
5. 选择要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择遮阳篷所在的区域，例如露台或客厅。也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过方式** 下（参见 [多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入遮阳篷在条件通过前必须保持关闭的时长。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个遮阳篷时，控制结果的组合方式。选择 **任意** 时，只要至少一个目标遮阳篷已关闭即可通过；选择 **全部** 时，仅当所有目标遮阳篷都已关闭才通过。默认为 **任意**。
  required: false
For at least:
  description: 遮阳篷在条件通过前必须保持关闭的时长。默认值为 `0`（立即通过）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，请将此条件称为 `cover.awning_is_closed`。一个基本示例如下：

{% example %}
condition: |
  condition: cover.awning_is_closed
  target:
    entity_id: cover.patio_awning
{% endexample %}

当 `cover.patio_awning` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个遮阳篷时，控制结果的组合方式。接受
    `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    遮阳篷在条件通过前必须保持关闭的时长。接受
    如 `00:05:00` 表示五分钟的时长。有关所有接受的格式列表，请参阅 [自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized awning" example="cover.patio_awning" %}

{% include conditions/behavior.md %}

## 须知

- 目标必须是具有遮阳篷设备类别的 cover 实体。
{% include conditions/unavailable_targets.md entities="awnings" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：日出时如果遮阳篷仍关闭则打开它

在日出时，此自动化会检查遮阳篷是否仍处于关闭状态。如果仍关闭，Home Assistant 会打开它，让日光进入。

- **触发器**：日出
- **条件**：遮阳篷已关闭
  - **目标**：露台遮阳篷
- **动作**：打开 cover

{% details "日出时打开遮阳篷的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open the awning at sunrise"
  triggers:
    - trigger: sun.sunrise
  conditions:
    - condition: cover.awning_is_closed
      target:
        entity_id: cover.patio_awning
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.patio_awning
{% endexample %}

{% enddetails %}

### 自动化：检测到运动时如果遮阳篷仍关闭则打开附近的灯

如果在检测到运动时遮阳篷仍处于关闭状态，此自动化会打开附近的灯，使该区域更容易看清。

- **触发器**：状态变化
  - **实体**：走廊运动传感器
  - **变为**：检测到
- **条件**：遮阳篷已关闭
  - **目标**：露台遮阳篷
- **动作**：打开灯
  - **目标**：露台灯

{% details "遮阳篷保持关闭时打开附近灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on a nearby light when the awning is closed"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  conditions:
    - condition: cover.awning_is_closed
      target:
        entity_id: cover.patio_awning
  actions:
    - action: light.turn_on
      target:
        entity_id: light.patio_lights
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
