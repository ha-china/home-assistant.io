---
title: "快照"
action: monoprice.snapshot
domain: monoprice
description: "保存一个或多个 Monoprice 功放区域（zone）的当前状态，以便稍后恢复。"
related_actions:
  - monoprice.restore
---

快照会存储每个目标区域的电源状态、静音状态、音量级别和所选音源。先拍摄快照，随意更改这些区域，然后使用 [恢复](/home-assistant/actions/monoprice.restore/) 动作将一切恢复原状。

{% include actions/ui_header.md %}

要从自动化或脚本中拍摄快照：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您想要拍摄快照的区域。
6. 在该目标显示的动作中，在 **Monoprice 6-Zone Amplifier** 下，选择 **快照**。
7. 选择 **保存**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `monoprice.snapshot`。一个基本示例如下：

{% example %}
action: |
  action: monoprice.snapshot
  target:
    entity_id: media_player.living_room
{% endexample %}

这会保存 `media_player.living_room` 的当前状态。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 快照会存储每个目标区域的电源状态、静音状态、音量级别和音源。
- 每个区域仅保留最近一次快照。拍摄新快照会替换之前的快照。
- 在集成选项中编辑音源会删除您保存的所有快照。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：播放门铃声音并恢复播放

保存区域的状态，播放通知声音，然后恢复该区域。

- **触发器**：状态改变：门铃按钮被按下
- **动作**：Monoprice 6-Zone Amplifier：快照
  - **目标**：客厅
- **动作**：播放门铃声音
- **动作**：Monoprice 6-Zone Amplifier：恢复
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
