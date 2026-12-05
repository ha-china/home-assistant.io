---
title: "切换媒体播放器"
action: media_player.toggle
domain: media_player
description: "打开或关闭媒体播放器。"
related_actions:
  - media_player.turn_on
  - media_player.turn_off
---

使用此动作切换媒体播放器：如果它处于关闭状态则打开，如果处于打开状态则关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中切换媒体播放器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要切换的媒体播放器。
6. 从该目标显示的动作中，选择 **Toggle media player**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.toggle`。一个基本示例如下：

{% example %}
action: |
  action: media_player.toggle
  target:
    entity_id: media_player.living_room
{% endexample %}

这会在打开和关闭之间切换 `media_player.living_room`。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持可被打开和关闭的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：用按钮切换音箱

每次按下按钮时切换媒体播放器。

- **触发器**：状态已更改
  - **实体**：Toggle speaker 辅助元素
- **动作**：切换媒体播放器
  - **目标**：客厅音箱

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the living room speaker with a button"
    triggers:
      - trigger: state
        entity_id: input_button.toggle_speaker
    actions:
      - action: media_player.toggle
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
