---
title: "调高媒体播放器音量"
action: media_player.volume_up
domain: media_player
description: "调高媒体播放器的音量。"
related_actions:
  - media_player.volume_down
  - media_player.volume_set
  - media_player.volume_mute
---

使用此动作将媒体播放器的音量调高一档。

{% include actions/ui_header.md %}

要从自动化或脚本中调高音量：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要控制的媒体播放器。
6. 在该目标显示的动作中，选择 **Turn up media player volume**。
7. 选择 **Save**。

### 用户界面中的选项

此动作除目标外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.volume_up`。一个基本示例如下：

{% example %}
action: |
  action: media_player.volume_up
  target:
    entity_id: media_player.living_room
{% endexample %}

这会将 `media_player.living_room` 的音量调高一档。

### YAML 中的选项

此动作除目标外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 每次调用会将音量调高一档。若要设置特定音量级别，请使用[设置媒体播放器音量](/home-assistant/actions/media_player.volume_set/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮调高音量

每次按下按钮时调高音量。

- **触发器**：状态已更改
  - **实体**：Volume up helper
- **动作**：Turn up media player volume
  - **目标**：客厅音箱

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn up the volume with a button"
    triggers:
      - trigger: state
        entity_id: input_button.volume_up
    actions:
      - action: media_player.volume_up
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
