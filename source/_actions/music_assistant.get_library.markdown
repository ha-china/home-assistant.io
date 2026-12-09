---
title: "获取媒体库项目"
action: music_assistant.get_library
domain: music_assistant
response: required
description: "从 Music Assistant 媒体库中检索项目。"
related_actions:
  - music_assistant.search
  - music_assistant.play_media
---

使用此动作从您的 Music Assistant 媒体库中检索项目。它让您能够以编程方式访问媒体库项目的简要信息，可用于构建待播放的曲目队列。

此动作不会更改播放器上的任何内容。

{% include actions/ui_header.md %}

要在自动化或脚本中获取媒体库项目：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Music Assistant: Get library items**。
6. 填写您想要使用的选项。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `library_items`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。您可以通过 **Music Assistant instance** 选项来选择 Music Assistant 实例。

### 用户界面中的选项

{% options_ui %}
Music Assistant instance:
  description: 要从中检索项目的 Music Assistant 实例。
Media type:
  description: 要请求项目的媒体类型。
Favorites only:
  description: 仅返回被标记为收藏的项目。
Search:
  description: 用于筛选媒体库项目的可选搜索字符串。
Limit:
  description: 返回项目的最大数量。
Offset:
  description: 列表中开始返回项目的位置。
Order by:
  description: 用于排序列表的字段。
Album type filter (albums library only):
  description: 当媒体类型为专辑时，将结果限制为这些专辑类型。
Enable album artists filter (only for artist library):
  description: 当媒体类型为艺术家时，仅返回专辑艺术家。
Username:
  description: 从此 Music Assistant 用户的媒体库中检索项目。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `music_assistant.get_library`。一个基本示例如下：

{% example %}
action: |
  action: music_assistant.get_library
  data:
    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
    media_type: track
  response_variable: library_items
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要从中检索项目的 Music Assistant 实例的 ID。在可视化编辑器的下拉菜单中选择该实例，然后切换到 YAML 读取该值。
  required: true
  type: string
media_type:
  description: "要请求项目的媒体类型。可选值之一：`artist`、`album`、`audiobook`、`playlist`、`podcast`、`track` 或 `radio`。"
  required: true
  type: string
favorite:
  description: 仅返回被标记为收藏的项目。
  required: false
  type: boolean
  default: false
search:
  description: 用于筛选媒体库项目的可选搜索字符串。
  required: false
  type: string
limit:
  description: 返回项目的最大数量。
  required: false
  type: integer
  default: 25
offset:
  description: 列表中开始返回项目的位置。
  required: false
  type: integer
  default: 0
order_by:
  description: 用于排序列表的字段，例如 `name`、`year` 或 `random`。
  required: false
  type: string
album_type:
  description: "当媒体类型为专辑时，将结果限制为这些专辑类型。可选一个或多个：`album`、`single`、`compilation`、`ep` 或 `unknown`。"
  required: false
  type: [string, list]
album_artists_only:
  description: 当媒体类型为艺术家时，仅返回专辑艺术家。
  required: false
  type: boolean
  default: false
username:
  description: 从此 Music Assistant 用户的媒体库中检索项目。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个包含匹配媒体库项目的 `items` 列表，以及您请求的 `limit`、`offset`、`order_by` 和 `media_type`。每个项目包含其名称和 URI 等详细信息，您可以将这些信息传递给[播放媒体](/home-assistant/actions/music_assistant.play_media/)动作。

此示例开始播放十首随机曲目：

{% example %}
script: |
  sequence:
    - action: music_assistant.get_library
      data:
        config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
        media_type: track
        limit: 10
        order_by: random
      response_variable: random_tracks
    - action: music_assistant.play_media
      target:
        entity_id: media_player.kitchen_speaker
      data:
        media_id: "{{ random_tracks['items'] | map(attribute='uri') | list }}"
        media_type: track
        enqueue: replace
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
