---
title: "快照"
action: snapcast.snapshot
domain: snapcast
description: "对一个或多个 Snapcast 扬声器当前正在播放的内容进行快照。"
related_actions:
  - snapcast.restore
  - snapcast.set_latency
---

**Snapcast: Snapshot**（快照）动作会保存一个或多个 Snapcast 扬声器当前的播放状态，以便你之后可以通过 [Restore](/home-assistant/actions/snapcast.restore/)（恢复）返回到该状态。

当你想因为门铃或通知声音而中断播放，然后从上次中断的地方继续播放时，这一对动作非常实用。

{% include actions/ui_header.md %}

要在自动化或脚本中创建快照：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当……时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你想要创建快照的 Snapcast 扬声器。
6. 在该目标显示的动作中，在 **Snapcast** 下，选择 **Snapshot**（快照）。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `snapcast.snapshot`。一个基本示例如下：

{% example %}
action: |
  action: snapcast.snapshot
  target:
    entity_id: media_player.snapcast_living_room
{% endexample %}

这会保存所选扬声器当前的播放状态。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门铃响时暂停并在之后恢复播放

当门铃响起时，对扬声器创建快照、播放提示音，然后恢复播放。

- **触发器**：状态改变
  - **实体**：门铃传感器
  - **到**：On
- **动作**：Snapcast: Snapshot，播放提示音，然后 Snapcast: Restore

{% details "门铃提示音前后创建快照和恢复的 YAML 示例" %}

{% example %}
automation: |
  alias: "Doorbell chime with resume"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  actions:
    - action: snapcast.snapshot
      target:
        entity_id: media_player.snapcast_living_room
    - action: media_player.play_media
      target:
        entity_id: media_player.snapcast_living_room
      data:
        media_content_id: "media-source://media_source/local/doorbell.mp3"
        media_content_type: music
    - delay: "00:00:10"
    - action: snapcast.restore
      target:
        entity_id: media_player.snapcast_living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
