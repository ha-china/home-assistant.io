---
title: "恢复"
action: monoprice.restore
domain: monoprice
description: "将一个或多个 Monoprice 功放区域恢复到之前保存的状态。"
related_actions:
  - monoprice.snapshot
---
使用此动作将 Monoprice 6 区域功放上的一个或多个区域恢复到您之前通过[快照（Snapshot）](/home-assistant/actions/monoprice.snapshot/)动作保存的状态。它在播放门铃或通知声音后最为有用，这样每个区域都能回到之前正在做的事情。

恢复操作会还原每个目标区域的电源状态、静音状态、音量级别以及所选音源。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复快照：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要恢复的区域。
6. 在该目标显示的动作中，在 **Monoprice 6-Zone Amplifier** 下，选择 **Restore**。
7. 选择 **Save**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `monoprice.restore`。一个基本示例如下：

{% example %}
action: |
  action: monoprice.restore
  target:
    entity_id: media_player.living_room
{% endexample %}

这会将 `media_player.living_room` 恢复到其保存的状态。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md domain="media_player" %}

- 此动作仅适用于已通过[快照（Snapshot）](/home-assistant/actions/monoprice.snapshot/)动作保存了快照的区域。
- 恢复操作会还原每个目标区域的电源状态、静音状态、音量级别以及音源。
- 从集成选项中编辑音源会删除您保存的所有快照，因此将没有任何内容可供恢复。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：播放门铃声音并恢复播放

保存某个区域的状态，播放通知声音，然后恢复该区域。

- **触发器**：状态改变：门铃按钮被按下
- **动作**：Monoprice 6-Zone Amplifier: Snapshot
  - **目标**：客厅
- **动作**：播放门铃声音
- **动作**：Monoprice 6-Zone Amplifier: Restore
  - **目标**：客厅

{% details "YAML example for doorbell announcement on the living room speakers" %}

{% example %}
automation: |
    alias: "Doorbell announcement on the living room speakers"
    triggers:
      - trigger: state
        entity_id: binary_sensor.doorbell
        to: "on"
    actions:
      - action: monoprice.snapshot
        target:
          entity_id: media_player.living_room
      - action: media_player.play_media
        target:
          entity_id: media_player.living_room
        data:
          media_content_id: "/local/doorbell.mp3"
          media_content_type: music
      - delay: "00:00:10"
      - action: monoprice.restore
        target:
          entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
