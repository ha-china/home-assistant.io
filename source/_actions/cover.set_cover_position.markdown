---
title: "设置卷帘位置"
action: cover.set_cover_position
domain: cover
description: "将卷帘移动到指定位置。"
related_actions:
  - cover.open_cover
  - cover.close_cover
  - cover.stop_cover
  - cover.toggle
---

使用此操作将卷帘（cover）移动到指定位置，例如将百叶窗打开一半。

{% include actions/ui_header.md %}

要在自动化或脚本中设置卷帘位置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要移动的卷帘。
6. 在该目标显示的动作中，选择 **设置卷帘位置**。
7. 设置您要应用的 **位置**。
8. _可选_：如果您的卷帘支持多种速度，请设置 **速度**。
9. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Position:
  description: 目标位置，以百分比表示，从 0（关闭）到 100（打开）。
Speed:
  description: 移动卷帘的速度。仅当您的卷帘支持此选项时才会显示，可用速度列在卷帘实体的 `supported_speeds` 属性中。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `cover.set_cover_position`。一个基本示例如下：

{% example %}
action: |
  action: cover.set_cover_position
  target:
    entity_id: cover.living_room_blind
  data:
    position: 50
{% endexample %}

这会将 `cover.living_room_blind` 移动到半开位置。

如果您的卷帘支持多种速度，可以在 `data` 部分设置速度：

{% example %}
action: |
  action: cover.set_cover_position
  target:
    entity_id: cover.living_room_blind
  data:
    position: 50
    speed: "fast"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
position:
  description: 目标位置，以百分比表示，从 0（关闭）到 100（打开）。
  required: true
  type: integer
speed:
  description: 移动卷帘的速度。使用卷帘实体 `supported_speeds` 属性中列出的值之一。仅当您的卷帘支持时才使用此选项。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于支持设置位置的卷帘实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨将百叶窗设置为半开

在设定的时间将卷帘移动到指定位置。

- **触发器**：时间：07:15
- **动作**：设置卷帘位置
  - **目标**：客厅百叶窗
  - **位置**：50

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Set the living room blind to half open in the morning"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: cover.set_cover_position
        target:
          entity_id: cover.living_room_blind
        data:
          position: 50
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
