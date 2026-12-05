---
title: "搜索媒体"
action: media_player.search_media
domain: media_player
response: required
description: "搜索媒体播放器上可用的媒体。"
related_actions:
  - media_player.browse_media
  - media_player.play_media
---

使用此动作搜索媒体播放器上可用的媒体，例如在播放之前按名称查找歌曲或专辑。

{% include actions/ui_header.md %}

要从自动化或脚本中搜索媒体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要搜索的媒体播放器。
6. 从该目标显示的动作中，选择 **Search media**。
7. 设置 **Search query** 以及任何其他想要用来缩小搜索范围的选项。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Search query:
  description: 要搜索的词条。
Content type:
  description: 要搜索的内容类型，例如音乐、播放列表或视频。可用类型取决于媒体播放器。
  required: false
Content ID:
  description: 要在其中搜索的内容。可用 ID 取决于媒体播放器。
  required: false
Media class filter:
  description: 用于过滤搜索结果的媒体类别列表，例如专辑或艺术家。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `media_player.search_media`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: media_player.search_media
  target:
    entity_id: media_player.living_room
  data:
    search_query: Beatles
  response_variable: results
{% endexample %}

这会在 `media_player.living_room` 中搜索词条 Beatles。

### YAML 中的选项

{% options_yaml %}
search_query:
  description: 要搜索的词条。
  required: true
  type: string
media_content_type:
  description: 要搜索的内容类型，例如音乐、播放列表或视频。可用类型取决于媒体播放器。
  required: false
  type: string
media_content_id:
  description: 要在其中搜索的内容。可用 ID 取决于媒体播放器。
  required: false
  type: string
media_filter_classes:
  description: 用于过滤搜索结果的媒体类别列表，例如专辑或艺术家。
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md %}

## 响应数据

{% include actions/response.md %}

此动作在媒体树对象中返回搜索结果，您可以将其存储在响应变量中。响应包含以下字段：

- `title`：结果的显示名称。
- `media_class`：项目的类型，例如音乐或专辑。
- `media_content_type`：内容类型标识符。
- `media_content_id`：内容 ID，特定于该媒体播放器。
- `children_media_class`：children 数组中项目的类型。
- `children`：匹配项目的列表，每个项目具有类似的属性。

结构和内容类型因媒体播放器而异。

## 相关信息

- 此动作仅适用于支持搜索媒体的媒体播放器。响应的结构取决于媒体播放器。

{% include actions/stuck.md %}

{% include actions/related.md %}
