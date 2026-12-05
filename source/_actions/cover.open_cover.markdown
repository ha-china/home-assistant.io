---
title: "打开卷帘"
action: cover.open_cover
domain: cover
description: "打开一个卷帘。"
related_actions:
  - cover.close_cover
  - cover.stop_cover
  - cover.toggle
  - cover.set_cover_position
---

使用此动作打开卷帘（cover），例如卷帘窗、百叶窗、遮阳篷或车库门。

{% include actions/ui_header.md %}

要从自动化或脚本中打开卷帘：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要打开的卷帘。
6. 在该目标显示的动作中，选择 **打开卷帘**。
7. _可选_：如果您的卷帘支持多种速度，请设置 **速度**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Speed:
  description: 打开卷帘的速度。仅当您的卷帘支持速度选择时才会显示此选项，可用速度列在卷帘实体（entity）的 `supported_speeds` 属性中。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `cover.open_cover`。一个基本示例如下：

{% example %}
action: |
  action: cover.open_cover
  target:
    entity_id: cover.living_room_blind
{% endexample %}

这将打开 `cover.living_room_blind`。

如果您的卷帘支持多种速度，可以在 `data` 部分设置速度：

{% example %}
action: |
  action: cover.open_cover
  target:
    entity_id: cover.living_room_blind
  data:
    speed: "fast"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
speed:
  description: 打开卷帘的速度。使用卷帘实体的 `supported_speeds` 属性中列出的值之一。仅当您的卷帘支持此功能时才使用。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 需要了解的信息

- 此动作仅适用于支持打开操作的卷帘实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨打开百叶窗

在设定的时间打开卷帘，例如每天早晨让阳光照进来。

- **触发器**：时间：07:15
- **动作**：打开卷帘
  - **目标**：客厅百叶窗

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Open the living room blind in the morning"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: cover.open_cover
        target:
          entity_id: cover.living_room_blind
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
