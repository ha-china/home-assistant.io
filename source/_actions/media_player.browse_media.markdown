---
title: "浏览媒体"
action: media_player.browse_media
domain: media_player
response: required
description: "浏览媒体播放器上可用的媒体。"
related_actions:
  - media_player.search_media
  - media_player.play_media
---

使用此动作浏览媒体播放器提供的媒体树，类似于在媒体播放器界面中浏览媒体。它非常适合在自动化或脚本中先按特定类别查找媒体，然后再播放。

{% include actions/ui_header.md %}

要从自动化或脚本中浏览媒体：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要浏览的媒体播放器。
6. 从该目标显示的动作中，选择 **Browse media**。
7. 如果您想浏览树的特定部分，请设置内容选项。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Content type:
  description: 要浏览的内容类型，例如音乐、播放列表或视频。可用类型取决于媒体播放器。
  required: false
Content ID:
  description: 要浏览进入的内容。可用 ID 取决于媒体播放器。留空以返回浏览树的顶层。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `media_player.browse_media`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: media_player.browse_media
  target:
    entity_id: media_player.living_room
  response_variable: top_level
{% endexample %}

这将返回 `media_player.living_room` 浏览树的顶层。

### YAML 中的选项

{% options_yaml %}
media_content_type:
  description: 要浏览的内容类型，例如音乐、播放列表或视频。可用类型取决于媒体播放器。
  required: false
  type: string
media_content_id:
  description: 要浏览进入的内容。可用 ID 取决于媒体播放器。留空以返回浏览树的顶层。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 响应数据

{% include actions/response.md %}

此动作返回一个媒体树对象，您可以将其存储在响应变量中。响应包含以下字段：

- `title`：当前层级的显示名称。
- `media_class`：当前项目的类型，例如目录、音乐或视频。
- `media_content_type`：内容类型标识符。
- `media_content_id`：内容 ID，特定于媒体播放器。
- `children_media_class`：children 数组中项目的类型。
- `children`：子项目列表，每个项目具有类似的属性。

结构和内容类型因媒体播放器而异。内容 ID 通常是 URL 编码的。

以下示例浏览 Sonos 设备上的特定艺术家。`media_content_id` 的格式（`A:ALBUMARTIST/artist_name`）是 Sonos 特有的：

{% example %}
action: |
  action: media_player.browse_media
  target:
    entity_id: media_player.living_room
  data:
    media_content_id: A:ALBUMARTIST/Beatles
    media_content_type: album
  response_variable: albums
{% endexample %}

响应的简化示例如下：

```yaml
media_player.living_room:
  title: Beatles
  media_class: album
  media_content_type: album
  media_content_id: A:ALBUMARTIST/Beatles
  children_media_class: directory
  children:
    - title: A Hard Day's Night
      media_class: album
      media_content_type: album
      media_content_id: A:ALBUMARTIST/Beatles/A%20Hard%20Day's%20Night
    - title: Abbey Road
      media_class: album
      media_content_type: album
      media_content_id: A:ALBUMARTIST/Beatles/Abbey%20Road
```

## 了解更多

- 此动作仅适用于支持浏览媒体的媒体播放器。响应的结构取决于媒体播放器。

{% include actions/stuck.md %}

{% include actions/related.md %}
