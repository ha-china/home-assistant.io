---
title: "更新设置"
action: vizio.update_setting
domain: vizio
description: "更新 VIZIO SmartCast 设备上某个设置的值。"
---

使用此动作更新 VIZIO SmartCast 设备上的设置。您需要知道要更改的设置的类型和名称。

您可以在 SmartCast 应用中、您设备的设备设置下找到这些信息。设置类型是您选择的第一个菜单项的小写形式，例如 `display`、`audio` 或 `system`。设置名称是您在应用中看到的名称，转为小写并将空格替换为下划线，因此 "AV delay" 变为 `av_delay`。

{% include actions/ui_header.md %}

要从自动化或脚本中更新设置：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **VIZIO SmartCast: Update setting**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 VIZIO 媒体播放器实体。
7. 输入 **设置类型**、**设置名称** 和 **新值**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Setting type:
  description: "要更改的设置类型，例如 audio、display 或 system。"
  required: true
Setting name:
  description: "要更改的设置名称，例如 eq。"
  required: true
New value:
  description: 设置的新值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `vizio.update_setting`。一个基本示例如下：

{% example %}
action: |
  action: vizio.update_setting
  target:
    entity_id: media_player.vizio_smartcast
  data:
    setting_type: audio
    setting_name: eq
    new_value: Music
{% endexample %}

这会将音频均衡器预设设置为 "Music"。

### YAML 中的选项

{% options_yaml %}
setting_type:
  description: >
    要更改的设置类型，例如 `audio`、`display` 或 `system`。
  required: true
  type: string
setting_name:
  description: >
    要更改的设置名称，例如 `eq`。
  required: true
  type: string
new_value:
  description: 设置的新值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：电影开始时切换均衡器

此自动化在 VIZIO 媒体播放器开始播放时，将电视的音频均衡器切换到 "Movie" 预设，为电影带来更好的音效。

- **触发器**：状态改变
  - **实体**：Vizio smartcast media player
  - **到**：Playing
- **动作**：VIZIO SmartCast: Update setting

{% details "YAML example for switching the equalizer on playback" %}

{% example %}
automation: |
  alias: "VIZIO movie equalizer"
  triggers:
    - trigger: state
      entity_id: media_player.vizio_smartcast
      to: "playing"
  actions:
    - action: vizio.update_setting
      target:
        entity_id: media_player.vizio_smartcast
      data:
        setting_type: audio
        setting_name: eq
        new_value: Movie
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
