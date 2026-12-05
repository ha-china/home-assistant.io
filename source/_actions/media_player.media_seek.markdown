---
title: "跳转媒体进度"
action: media_player.media_seek
domain: media_player
description: "跳转到当前正在播放的媒体中的其他位置。"
related_actions:
  - media_player.media_play
  - media_player.media_pause
---

使用此动作可以跳转到媒体播放器上当前正在播放的媒体中的其他位置。

{% include actions/ui_header.md %}

要从自动化或脚本中跳转到某个位置：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **跳转媒体进度**。
7. 设置您想要跳转到的 **位置**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Position:
  description: 当前正在播放的媒体中的目标位置。格式取决于平台，通常是从开始算起的秒数。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.media_seek`。一个基本示例如下：

{% example %}
action: |
  action: media_player.media_seek
  target:
    entity_id: media_player.living_room
  data:
    seek_position: 120
{% endexample %}

这会跳转到 `media_player.living_room` 上媒体的 120 秒处。

### YAML 中的选项

{% options_yaml %}
seek_position:
  description: 当前正在播放的媒体中的目标位置。格式取决于平台，通常是从开始算起的秒数。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持支持进度跳转的媒体播放器。位置值的确切含义取决于媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：用按钮跳过片头

按下按钮时跳转到固定位置，例如跳过片头。

- **触发器**：状态改变
  - **实体**：跳过片头辅助元素
- **动作**：跳转媒体进度
  - **目标**：客厅电视
  - **位置**：90

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Skip the intro with a button"
    triggers:
      - trigger: state
        entity_id: input_button.skip_intro
    actions:
      - action: media_player.media_seek
        target:
          entity_id: media_player.living_room
        data:
          seek_position: 90
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
