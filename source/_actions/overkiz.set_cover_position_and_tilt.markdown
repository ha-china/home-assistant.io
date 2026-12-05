---
title: "设置窗帘位置和倾斜角度"
action: overkiz.set_cover_position_and_tilt
domain: overkiz
description: "将窗帘移动到目标位置并同时调整倾斜角度，让电机在整个移动过程中平稳运行。"
since: "2026.6"
---

**Overkiz: 设置窗帘位置和倾斜角度**动作通过单条命令将窗帘移动到目标位置并调整倾斜角度。由于两个值是同时发送的，电机在整个移动过程中保持平稳运行，而不是在两次调整之间停顿。

这对于百叶帘和卷帘等可倾斜的窗帘非常有用，例如 Somfy 百叶帘，如果分别设置位置和倾斜角度，电机会暂停后再次启动。

此动作仅适用于同时支持位置和倾斜角度设置、并且接受组合命令的窗帘。如果您的窗帘不支持，该动作将返回错误。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在创建自动化，请在**当**部分添加触发器。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择要控制的对象。在**按目标**下（参见[目标](#targets)），选择要控制的窗帘。您也可以选择区域、楼层、设备或标签。
6. 在该目标显示的动作中，在 **Overkiz** 下，选择**设置窗帘位置和倾斜角度**。
7. 在**位置**和**倾斜位置**下，设置您想要的值。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Position:
  description: 目标垂直位置，范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
Tilt position:
  description: 目标倾斜位置，范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `overkiz.set_cover_position_and_tilt`。一个基本示例如下：

{% example %}
action: |
  action: overkiz.set_cover_position_and_tilt
  target:
    entity_id: cover.living_room_blind
  data:
    position: 50
    tilt_position: 20
{% endexample %}

这会将 `cover.living_room_blind` 在一次连续移动中打开到 50%，并将叶片倾斜到 20%。

### YAML 中的选项

{% options_yaml %}
position:
  description: 目标垂直位置，范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
  type: integer
tilt_position:
  description: 目标倾斜位置，范围为 0 到 100 百分比。0 表示关闭，100 表示完全打开。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="cover" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在午后阳光下倾斜百叶帘

当午后阳光开始照进来时，您可以将百叶帘放下一部分并倾斜叶片以阻挡眩光，同时保留一些光线，所有这些都在一次平稳的移动中完成。

- **触发器**：数值状态越过阈值
  - **实体**：太阳
  - **属性**：仰角
  - **低于**：25
- **动作**：Overkiz: 设置窗帘位置和倾斜角度
  - **目标**：客厅百叶帘
  - **位置**：`60`%
  - **倾斜位置**：`30`%

{% details "在午后阳光下倾斜百叶帘的 YAML 示例" %}

{% example %}
automation: |
  alias: "Tilt the living room blinds in the afternoon"
  triggers:
    - trigger: numeric_state
      entity_id: sun.sun
      attribute: elevation
      below: 25
  actions:
    - action: overkiz.set_cover_position_and_tilt
      target:
        entity_id: cover.living_room_blind
      data:
        position: 60
        tilt_position: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
