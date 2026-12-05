---
title: "选择媒体播放器声音模式"
action: media_player.select_sound_mode
domain: media_player
description: "选择媒体播放器的声音模式。"
related_actions:
  - media_player.select_source
  - media_player.volume_set
---

使用此动作选择媒体播放器的声音模式，例如将功放切换到电影或音乐预设。

{% include actions/ui_header.md %}

要在自动化或脚本中选择声音模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您要控制的媒体播放器。
6. 从该目标显示的动作中，选择 **选择媒体播放器声音模式**。
7. 设置您要切换到的 **声音模式**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Sound mode:
  description: 要切换到的声音模式的名称。可用模式取决于媒体播放器。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.select_sound_mode`。一个基本示例如下：

{% example %}
action: |
  action: media_player.select_sound_mode
  target:
    entity_id: media_player.living_room
  data:
    sound_mode: "Movie"
{% endexample %}

这会将 `media_player.living_room` 切换到 Movie 声音模式。

### YAML 中的选项

{% options_yaml %}
sound_mode:
  description: 要切换到的声音模式的名称。可用模式取决于媒体播放器。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 可用的声音模式取决于媒体播放器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：电影开始时切换到电影声音模式

在触发器触发时选择声音模式，例如将功放切换到电影预设。

- **触发器**：状态改变
  - **实体**：客厅电视媒体播放器
  - **到**：Playing
- **动作**：选择媒体播放器声音模式
  - **目标**：客厅功放
  - **声音模式**：Movie

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Switch to a movie sound mode when a film starts"
    triggers:
      - trigger: state
        entity_id: media_player.living_room_tv
        to: playing
    actions:
      - action: media_player.select_sound_mode
        target:
          entity_id: media_player.living_room_receiver
        data:
          sound_mode: "Movie"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
