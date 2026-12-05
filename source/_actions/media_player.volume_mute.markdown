---
title: "静音/取消静音媒体播放器"
action: media_player.volume_mute
domain: media_player
description: "将媒体播放器静音或取消静音。"
related_actions:
  - media_player.volume_set
  - media_player.volume_up
  - media_player.volume_down
---

使用此动作将媒体播放器静音或取消静音。

{% include actions/ui_header.md %}

要在自动化或脚本中将媒体播放器静音或取消静音：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要控制的媒体播放器。
6. 从该目标显示的动作中，选择 **Mute/unmute media player**。
7. 将 **Muted** 打开以静音，或关闭以取消静音。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Muted:
  description: 打开以将媒体播放器静音，或关闭以取消静音。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `media_player.volume_mute`。一个基本示例如下：

{% example %}
action: |
  action: media_player.volume_mute
  target:
    entity_id: media_player.living_room
  data:
    is_volume_muted: true
{% endexample %}

这会将 `media_player.living_room` 静音。

### YAML 中的选项

{% options_yaml %}
is_volume_muted:
  description: 设置为 true 以将媒体播放器静音，或设置为 false 以取消静音。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅支持支持静音功能的媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：来电时将电视静音

当有需要您注意的事情时（例如来电），将媒体播放器静音。

- **触发器**：状态改变
  - **实体**：电话响铃传感器
  - **To**：On
- **动作**：Mute/unmute media player
  - **目标**：客厅电视
  - **Muted**：on

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Mute the TV when the phone rings"
    triggers:
      - trigger: state
        entity_id: binary_sensor.phone_ringing
        to: "on"
    actions:
      - action: media_player.volume_mute
        target:
          entity_id: media_player.living_room
        data:
          is_volume_muted: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
