---
title: "从队列中移除"
action: sonos.remove_from_queue
domain: sonos
description: "从 Sonos 扬声器的队列中移除一个项目。"
related_actions:
  - sonos.get_queue
  - sonos.play_queue
---

使用此动作可以按位置从 Sonos 扬声器的队列中移除一个项目。这对于清除不再想听的曲目非常方便，例如在歌曲播放完毕后立即将其移除。

{% include actions/ui_header.md %}

要从自动化或脚本中从 Sonos 队列移除一个项目：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要从中移除项目的 Sonos 扬声器。您也可以选择一个区域、设备或标签。
6. 在该目标显示的动作中，在 **Sonos** 下，选择 **Remove from queue**。
7. 设置要移除的 **Queue position**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Queue position:
  description: 队列中要移除的位置。第一个项目为 0。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sonos.remove_from_queue`。一个基本示例如下：

{% example %}
action: |
  action: sonos.remove_from_queue
  target:
    entity_id: media_player.living_room
  data:
    queue_position: 3
{% endexample %}

### YAML 中的选项

{% options_yaml %}
queue_position:
  description: 队列中要移除的位置。第一个项目为 0。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 当目标是分组时，请使用协调器（coordinator）扬声器。

{% include actions/more_examples.md %}

### 自动化：歌曲播放完毕后立即从队列中移除

此自动化会在每首歌曲播放完毕后立即将其从队列中移除，这样队列会随着您的收听逐渐清空：

```yaml
alias: "Remove last played song from queue"
triggers:
  - trigger: state
    entity_id: media_player.kitchen
  - trigger: state
    entity_id: media_player.bathroom
  - trigger: state
    entity_id: media_player.move
conditions:
  # Only act on the coordinator speaker
  - "{{ state_attr(trigger.entity_id, 'group_members')[0] == trigger.entity_id }}"
  # Only when moving from one queue position to another
  - >-
    {{
      'queue_position' in trigger.from_state.attributes
      and 'queue_position' in trigger.to_state.attributes
    }}
  # Only when moving forward in the queue
  - >-
    {{
      trigger.from_state.attributes.queue_position
      < trigger.to_state.attributes.queue_position
    }}
actions:
  - action: sonos.remove_from_queue
    target:
      entity_id: "{{ trigger.entity_id }}"
    data:
      queue_position: "{{ trigger.from_state.attributes.queue_position }}"
```

{% include actions/stuck.md %}

{% include actions/related.md %}
