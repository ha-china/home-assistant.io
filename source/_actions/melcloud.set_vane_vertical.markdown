---
title: "设置垂直导风板"
action: melcloud.set_vane_vertical
domain: melcloud
description: "设置 MELCloud 空调的垂直导风板位置。"
related_actions:
  - melcloud.set_vane_horizontal
  - climate.set_swing_mode
---

使用此动作设置 [MELCloud](/home-assistant/integrations/melcloud/) 空气对流机组的垂直导风板位置。导风板控制空气上下方向。例如，您可以让导风板摆动以将空气散布到房间各处，也可以将其固定在一个位置。

{% include actions/ui_header.md %}

要从自动化或脚本中设置垂直导风板位置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **MELCloud: Set vane vertical**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择空调。您也可以选择区域、设备或标签。
7. 在 **位置** 中输入位置，例如 `auto` 或 `swing`。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Position:
  description: 垂直导风板位置。您的设备支持的位置列在气候实体（climate entity）的 `vane_vertical_positions` 属性中，例如 `auto`、`split` 或 `swing`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `melcloud.set_vane_vertical`。一个基本示例如下：

{% example %}
action: |
  action: melcloud.set_vane_vertical
  target:
    entity_id: climate.living_room
  data:
    position: swing
{% endexample %}

这会让客厅空调的垂直导风板摆动。

### YAML 中的选项

{% options_yaml %}
position:
  description: 垂直导风板位置。您的设备支持的位置列在气候实体（climate entity）的 `vane_vertical_positions` 属性中。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- 如果您选择设备不支持的位置，该动作将失败，并显示列出可用位置的错误。
- 设置气候实体（climate entity）的摆动模式效果相同，参见[设置恒温器摆动模式](/home-assistant/actions/climate.set_swing_mode/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：制热时上下摆动空气

暖空气会上升。当空调开始制热时，让导风板上下摆动，使暖空气与房间内的空气更好地混合。

- **触发器**：状态改变
  - **实体**：客厅恒温器
  - **属性**：当前动作
  - **变为**：制热
- **动作**：MELCloud: Set vane vertical
  - **目标**：客厅空调（`climate.living_room`）
  - **位置**：`swing`

{% details "制热时摆动空气的 YAML 示例" %}

{% example %}
automation: |
  alias: "Swing the air up and down while heating"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: hvac_action
      to: "heating"
  actions:
    - action: melcloud.set_vane_vertical
      target:
        entity_id: climate.living_room
      data:
        position: swing
{% endexample %}

{% enddetails %}

### 自动化：夜间将垂直导风板恢复为自动

在夜间，于 22:00 将垂直导风板恢复为自动，让空调自行选择位置。

- **触发器**：时间
  - **在时间**：22:00
- **动作**：MELCloud: Set vane vertical
  - **目标**：客厅空调（`climate.living_room`）
  - **位置**：`auto`

{% details "夜间垂直导风板自动的 YAML 示例" %}

{% example %}
automation: |
  alias: "Set the vertical vanes to automatic at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: melcloud.set_vane_vertical
      target:
        entity_id: climate.living_room
      data:
        position: auto
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
