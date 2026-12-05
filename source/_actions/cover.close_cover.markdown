---
title: "关闭卷帘"
action: cover.close_cover
domain: cover
description: "关闭卷帘。"
related_actions:
  - cover.open_cover
  - cover.stop_cover
  - cover.toggle
  - cover.set_cover_position
---

使用此动作关闭卷帘（cover），例如卷帘窗、百叶窗、遮阳篷或车库门。

{% include actions/ui_header.md %}

要从自动化或脚本中关闭卷帘：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要关闭的卷帘。
6. 在该目标显示的动作中，选择 **关闭卷帘**。
7. _可选_：如果您的卷帘支持多种速度，请设置 **速度**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Speed:
  description: 关闭卷帘的速度。仅当您的卷帘支持此选项时才会显示，可用速度列在卷帘实体（entity）的 `supported_speeds` 属性中。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `cover.close_cover`。一个基本示例如下：

{% example %}
action: |
  action: cover.close_cover
  target:
    entity_id: cover.living_room_blind
{% endexample %}

这将关闭 `cover.living_room_blind`。

如果您的卷帘支持多种速度，可以在 `data` 部分设置速度：

{% example %}
action: |
  action: cover.close_cover
  target:
    entity_id: cover.living_room_blind
  data:
    speed: "fast"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
speed:
  description: 关闭卷帘的速度。使用卷帘实体的 `supported_speeds` 属性中列出的值之一。仅当您的卷帘支持时才使用此选项。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 值得了解

- 此动作仅适用于支持关闭的卷帘实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时关闭卷帘窗

在日落时关闭卷帘，例如为了在夜间保持室内温度。

- **触发器**：日落
- **动作**：关闭卷帘
  - **目标**：卧室卷帘窗

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Close the bedroom shutter at sunset"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: cover.close_cover
        target:
          entity_id: cover.bedroom_shutter
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
