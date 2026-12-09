---
title: "下拉菜单选项被选中"
condition: select.is_option_selected
domain: select
description: "测试一个或多个下拉菜单是否选中了特定选项。"
---

当某个下拉菜单{% term entity %}（实体）当前被设置为特定选项时，**下拉菜单选项被选中**条件即通过。使用它可以根据下拉菜单的当前选择来控制自动化，例如仅在**房屋模式**设置为 "Home" 或 "Guest" 时运行某个例程。此条件既适用于集成提供的**Select**实体，也适用于您自己创建的**下拉菜单辅助元素**（"input_select"）。

当您定位多个下拉菜单时，**条件通过条件**选项控制检查结果的组合方式。您可以要求任意一个目标下拉菜单处于所选选项，也可以要求所有下拉菜单都处于所选选项。

{% include conditions/ui_header.md %}

要在自动化中使用**下拉菜单选项被选中**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择要检查的下拉菜单实体。您也可以选择区域、设备或标签。
5. 从该目标显示的条件中，选择**下拉菜单选项被选中**。
6. 在**选项**下，选择一个或多个要检查的选项。仅显示目标下拉菜单上可用的选项。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制定位多个下拉菜单时检查的行为。
8. 在**至少持续**下，设置下拉菜单必须处于所选选项多长时间后条件才通过。保持为零则立即通过。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Option:
  description: 要检查的一个或多个选项。仅显示目标下拉菜单上可用的选项。当下拉菜单被设置为任一所选选项时，条件通过。
Condition passes if:
  description: 当定位多个下拉菜单时，控制结果的组合方式。选择**任意**表示至少有一个目标下拉菜单处于所选选项即通过，或选择**全部**表示仅当所有目标下拉菜单都处于所选选项时才通过。默认为**任意**。
For at least:
  description: 下拉菜单必须持续处于所选选项多长时间后条件才通过。默认为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `select.is_option_selected`。一个基本示例如下：

{% example %}
condition: |
  condition: select.is_option_selected
  target:
    entity_id: select.living_room_soundbar_sound_mode
  options:
    option: "Movie"
{% endexample %}

当回音壁的声音模式设置为 "Movie" 时，此条件通过。

要检查多个选项中的任意一个：

{% example %}
condition: |
  condition: select.is_option_selected
  target:
    entity_id: select.living_room_soundbar_sound_mode
  options:
    option:
      - "Movie"
      - "Night"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
option:
  description: |
    要检查的一个或多个选项。接受单个选项字符串或选项字符串列表。当下拉菜单被设置为所列选项中的任意一个时，条件通过。
  required: true
  type: [string, list]
behavior:
  description: |
    当定位多个下拉菜单时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: |
    下拉菜单必须持续处于所选选项多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="dropdown entity or dropdown helper" example="select.washing_machine_program" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是 select 实体或 input select 下拉菜单辅助元素。
- 选项字符串必须与下拉菜单的选项完全匹配，包括大小写。用户界面允许您从可用选项中选择，以避免拼写错误。
{% include conditions/unavailable_targets.md entities="dropdowns" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当回音壁切换到**Movie**模式时调暗灯光

一些媒体播放器将其声音模式作为 select 实体公开，例如 `select.living_room_soundbar_sound_mode`，其选项包括**Music**、**Movie**和**Night**。当有人开始看电影时，调暗灯光以营造影院氛围。

- **触发器**：下拉菜单选择已更改
  - **目标**：客厅回音壁声音模式
- **条件**：下拉菜单选项被选中
  - **目标**：客厅回音壁声音模式
  - **选项**：Movie
- **动作**：打开灯光

{% details "YAML example for dimming the lights in Movie mode" %}

{% example %}
automation: |
  alias: "Dim lights for Movie mode"
  triggers:
    - trigger: select.selection_changed
      target:
        entity_id: select.living_room_soundbar_sound_mode
  conditions:
    - condition: select.is_option_selected
      target:
        entity_id: select.living_room_soundbar_sound_mode
      options:
        option: "Movie"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness_pct: 20
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
