---
title: "调低媒体播放器音量"
action: media_player.volume_down
domain: media_player
description: "调低媒体播放器的音量。"
related_actions:
  - media_player.volume_up
  - media_player.volume_set
  - media_player.volume_mute
---

使用此动作将媒体播放器的音量调低一档。

{% include actions/ui_header.md %}

要从自动化或脚本中调低音量：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的媒体播放器。
6. 从该目标显示的动作中，选择 **Turn down media player volume**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.volume_down`。一个基本示例如下：

{% example %}
action: |
  action: media_player.volume_down
  target:
    entity_id: media_player.living_room
{% endexample %}

这会将 `media_player.living_room` 的音量调低一档。

### YAML 中的选项

除目标外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 每次调用会将音量调低一档。若要设置特定音量级别，请使用[设置媒体播放器音量](/home-assistant/actions/media_player.volume_set/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在深夜调低音量

在设定的时间调低音量，例如在夜间保持安静。

- **触发器**：时间：23:00
- **动作**：调低媒体播放器音量
  - **目标**：客厅音箱

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Lower the volume late in the evening"
    triggers:
      - trigger: time
        at: "23:00:00"
    actions:
      - action: media_player.volume_down
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
