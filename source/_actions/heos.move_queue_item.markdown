---
title: "移动队列项目"
action: heos.move_queue_item
domain: heos
description: "重新排列 HEOS 媒体播放器播放队列中的一个或多个项目。"
related_actions:
  - heos.get_queue
  - heos.remove_from_queue
---

使用此操作可重新排列 HEOS 媒体播放器的播放队列。你需要提供要移动的项目的队列 ID 以及要移动到的位置。可使用 [获取队列](/home-assistant/actions/heos.get_queue/) 操作查找队列 ID。

{% include actions/ui_header.md %}

要从自动化或脚本中移动队列内的项目：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你想要控制的 HEOS 媒体播放器。
6. 从该目标显示的动作中，在 **Denon HEOS** 下，选择 **移动队列项目**。
7. 输入要移动的 **队列 ID** 和 **目标位置**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Queue IDs:
  description: 队列中要移动的项目的 ID（位置）。你可以使用获取队列操作找到这些 ID。
Destination position:
  description: 要将项目移动到的队列位置，从 1 开始。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `heos.move_queue_item`。一个基本示例如下：

{% example %}
action: |
  action: heos.move_queue_item
  target:
    entity_id: media_player.family_room
  data:
    queue_ids:
      - 2
    destination_position: 1
{% endexample %}

这将把 `media_player.family_room` 队列中的第二个项目移动到顶部。

### YAML 中的选项

{% options_yaml %}
queue_ids:
  description: 队列中要移动的项目的 ID（位置）。你可以使用获取队列操作找到这些 ID。
  required: true
  type: list
destination_position:
  description: 要将项目移动到的队列位置，从 1 开始。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 须知

- 队列 ID 从 1 开始。请先使用 [获取队列](/home-assistant/actions/heos.get_queue/) 查找当前位置，因为项目移动时位置会发生变化。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
