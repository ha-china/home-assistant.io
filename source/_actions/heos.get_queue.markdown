---
title: "获取播放队列"
action: heos.get_queue
domain: heos
response: required
description: "获取 HEOS 媒体播放器的播放队列。"
related_actions:
  - heos.move_queue_item
  - heos.remove_from_queue
---

使用此动作读取 HEOS 媒体播放器的播放队列。它会返回当前排队的项目，你可以用它来查看已排队的曲目，或找到 [移动队列项目](/home-assistant/actions/heos.move_queue_item/) 和 [从队列中移除](/home-assistant/actions/heos.remove_from_queue/) 动作所需的队列 ID。

{% include actions/ui_header.md %}

要从自动化或脚本中获取队列：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择你要读取的 HEOS 媒体播放器。
6. 在该目标显示的动作中，在 **Denon HEOS** 下，选择 **获取队列**。
7. 选择 **保存**。

### 界面中的选项

此动作在界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `heos.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: heos.get_queue
  target:
    entity_id: media_player.office
  response_variable: queue
{% endexample %}

这会将 `media_player.office` 的播放队列存储在 `queue` 中。

{% include actions/targets.md domain="media_player" %}

## 响应数据

{% include actions/response.md %}

响应以每个目标播放器的实体 ID 为键。对于每个播放器，`queue` 列表包含排队的项目，每个项目具有以下字段：

- `queue_id`：项目在队列中的位置，从 1 开始。
- `song`：曲目的标题。
- `album`：曲目所属的专辑。
- `artist`：曲目的艺术家。
- `image_url`：封面图片的链接。
- `media_id`：曲目的 HEOS 标识符。
- `album_id`：专辑的 HEOS 标识符。

```yaml
media_player.office:
  queue:
    - queue_id: 1
      song: Alone Again
      album: After Hours
      artist: The Weeknd
      image_url: >-
        http://resources.example.com/images/640x640.jpg
      media_id: "134788274"
      album_id: "134788273"
    - queue_id: 2
      song: Too Late
      album: After Hours
      artist: The Weeknd
      image_url: >-
        http://resources.example.com/images/640x640.jpg
      media_id: "134788275"
      album_id: "134788273"
```

## 温馨提示

- 先使用此动作找到 `queue_id` 值，然后将它们传递给 [移动队列项目](/home-assistant/actions/heos.move_queue_item/) 或 [从队列中移除](/home-assistant/actions/heos.remove_from_queue/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
