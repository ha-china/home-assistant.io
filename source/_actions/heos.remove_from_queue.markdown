---
title: "从队列中移除"
action: heos.remove_from_queue
domain: heos
description: "从 HEOS 媒体播放器的播放队列中移除一个或多个项目。"
related_actions:
  - heos.get_queue
  - heos.move_queue_item
---

使用此动作可从 HEOS 媒体播放器的播放队列中移除一个或多个项目。您可以通过项目的队列 ID 来指定要移除的项目，这些 ID 可以使用 [获取队列](/home-assistant/actions/heos.get_queue/) 动作查询。

{% include actions/ui_header.md %}

要从自动化或脚本中移除队列中的项目：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您要设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。它们在其它对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见 [目标](#targets)），选择您要控制的 HEOS 媒体播放器。
6. 从该目标显示的动作中，在 **Denon HEOS** 下选择 **Remove from queue**。
7. 输入您要移除的项目的 **Queue IDs**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Queue IDs:
  description: 要移除的队列中项目的 ID（位置）。您可以使用获取队列动作找到这些 ID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `heos.remove_from_queue`。一个基本示例如下：

{% example %}
action: |
  action: heos.remove_from_queue
  target:
    entity_id: media_player.family_room
  data:
    queue_ids:
      - 1
      - 3
{% endexample %}

这会从 `media_player.family_room` 的队列中移除第一个和第三个项目。

### YAML 中的选项

{% options_yaml %}
queue_ids:
  description: 要移除的队列中项目的 ID（位置）。您可以使用获取队列动作找到这些 ID。
  required: true
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 须知

- 队列 ID 从 1 开始。请先使用 [获取队列](/home-assistant/actions/heos.get_queue/) 查询当前位置，因为随着项目的添加或移除，这些位置会发生变化。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
