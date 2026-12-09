---
title: "设置水平导风板"
action: melcloud.set_vane_horizontal
domain: melcloud
description: "设置 MELCloud 空调的水平导风板位置。"
related_actions:
  - melcloud.set_vane_vertical
  - climate.set_swing_horizontal_mode
---

使用此动作设置 [MELCloud](/home-assistant/integrations/melcloud/) 空气对空气机组（air-to-air unit）的水平导风板位置。导风板控制空气左右方向上的流向。例如，您可以让导风板摆动以将空气散布到整个房间，也可以将其固定在某个位置。

{% include actions/ui_header.md %}

要在自动化或脚本中设置水平导风板位置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **MELCloud: Set vane horizontal**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择空调。您也可以选择区域、设备或标签。
7. 在 **位置** 中输入位置，例如 `auto` 或 `swing`。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Position:
  description: 水平导风板位置。您的设备支持的位置列在气候实体（climate entity）的 `vane_horizontal_positions` 属性中，例如 `auto`、`split` 或 `swing`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `melcloud.set_vane_horizontal`。一个基本示例如下：

{% example %}
action: |
  action: melcloud.set_vane_horizontal
  target:
    entity_id: climate.living_room
  data:
    position: swing
{% endexample %}

这会让客厅空调的水平导风板摆动。

### YAML 中的选项

{% options_yaml %}
position:
  description: 水平导风板位置。您的设备支持的位置列在气候实体的 `vane_horizontal_positions` 属性中。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 温馨提示

- 如果您选择设备不支持的位置，该动作将失败，并报错列出可用的位置。
- 设置气候实体的水平摆动模式也能达到同样效果，参见[设置恒温器水平摆动模式](/home-assistant/actions/climate.set_swing_horizontal_mode/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：制冷时让空气左右摆动

当空调开始制冷时，让导风板左右摆动，使冷气散布到整个房间。

- **触发器**：状态改变
  - **实体**：客厅恒温器
  - **属性**：当前动作
  - **变为**：制冷中
- **动作**：MELCloud: Set vane horizontal
  - **目标**：客厅空调（`climate.living_room`）
  - **位置**：`swing`

{% details "制冷时让空气摆动的 YAML 示例" %}

{% example %}
automation: |
  alias: "Swing the air from side to side while cooling"
  triggers:
    - trigger: state
      entity_id: climate.living_room
      attribute: hvac_action
      to: "cooling"
  actions:
    - action: melcloud.set_vane_horizontal
      target:
        entity_id: climate.living_room
      data:
        position: swing
{% endexample %}

{% enddetails %}

### 自动化：夜间将水平导风板恢复为自动

在夜间，您不希望空气持续在房间内扫动。此自动化会在 22:00 将水平导风板恢复为自动。

- **触发器**：时间
  - **在时间**：22:00
- **动作**：MELCloud: Set vane horizontal
  - **目标**：客厅空调（`climate.living_room`）
  - **位置**：`auto`

{% details "夜间水平导风板自动模式的 YAML 示例" %}

{% example %}
automation: |
  alias: "Set the horizontal vanes to automatic at night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: melcloud.set_vane_horizontal
      target:
        entity_id: climate.living_room
      data:
        position: auto
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
