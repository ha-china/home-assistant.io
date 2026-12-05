---
title: "上一曲"
action: media_player.media_previous_track
domain: media_player
description: "选择媒体播放器上的上一曲。"
related_actions:
  - media_player.media_next_track
  - media_player.media_play
  - media_player.shuffle_set
---

使用此动作返回媒体播放器上的上一曲。

{% include actions/ui_header.md %}

要从自动化或脚本中跳转到上一曲：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要控制的媒体播放器。
6. 从该目标显示的动作中，选择 **上一曲**。
7. 选择 **保存**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.media_previous_track`。一个基本示例如下：

{% example %}
action: |
  action: media_player.media_previous_track
  target:
    entity_id: media_player.living_room
{% endexample %}

这会在 `media_player.living_room` 上返回上一曲。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持跳过曲目的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮跳转到上一曲

每次按下按钮时跳回上一曲。

- **触发器**：状态改变
  - **实体**：上一曲辅助元素
- **动作**：上一曲
  - **目标**：客厅音箱

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Go to the previous track with a button"
    triggers:
      - trigger: state
        entity_id: input_button.previous_track
    actions:
      - action: media_player.media_previous_track
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
