---
title: "搜索 Music Assistant"
action: music_assistant.search
domain: music_assistant
response: required
description: "在 Music Assistant 资料库及所有提供方上执行全局搜索。"
related_actions:
  - music_assistant.get_library
  - music_assistant.play_media
---

使用此动作可同时搜索 Music Assistant 资料库及所有已连接的提供方。这使你可以通过编程方式访问音乐提供方的完整目录，从而构建一个可以查找并播放任意曲目的仪表盘。

此动作不会对播放器进行任何更改。

{% include actions/ui_header.md %}

要从自动化或脚本中进行搜索：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Music Assistant: Search Music Assistant**。
6. 填写你要使用的选项。
7. 在 **响应变量** 字段中，输入一个用于存储影片数据的名称，例如 `search_results`。
8. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。你可以改为通过 **Music Assistant 实例** 选项来选择 Music Assistant 实例。

### UI 中的选项

{% options_ui %}
Music Assistant instance:
  description: 要执行搜索的 Music Assistant 实例。
Search name:
  description: 要搜索的名称或标题。
Media type(s):
  description: "要搜索的内容类型，例如艺术家、专辑、曲目、电台或播放列表。省略时为所有类型。"
Artist name:
  description: 在搜索名称字段中指定曲目或专辑名称时，可以选择按此艺术家名称限制结果。
Album name:
  description: 在搜索名称字段中指定曲目名称时，可以选择按此专辑名称限制结果。
Limit:
  description: 每种媒体类型返回的最大条目数。
Only library items:
  description: 仅包含资料库中的结果。
Username:
  description: 在此 Music Assistant 用户的资料库中搜索。如果指定用户配置了提供方过滤，结果将相应地进行过滤。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `music_assistant.search`。一个基本示例如下：

{% example %}
action: |
  action: music_assistant.search
  data:
    config_entry_id: 01JEXNDHT21V0BHJXM7A5SZANV
    name: "We Are The Champions"
  response_variable: search_results
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要执行搜索的 Music Assistant 实例的 ID。在可视化编辑器的下拉菜单中选择实例，然后切换到 YAML 读取该值。
  required: true
  type: string
name:
  description: 要搜索的名称或标题。
  required: true
  type: string
media_type:
  description: "要搜索的内容类型。以下一项或多项：`artist`、`album`、`audiobook`、`playlist`、`podcast`、`track` 或 `radio`。省略时为所有类型。"
  required: false
  type: [string, list]
artist:
  description: 在 `name` 字段中指定曲目或专辑名称时，可以选择按此艺术家名称限制结果。
  required: false
  type: string
album:
  description: 在 `name` 字段中指定曲目名称时，可以选择按此专辑名称限制结果。
  required: false
  type: string
limit:
  description: 每种媒体类型返回的最大条目数。
  required: false
  type: integer
  default: 5
library_only:
  description: 仅包含资料库中的结果。
  required: false
  type: boolean
  default: false
username:
  description: 在此 Music Assistant 用户的资料库中搜索。如果指定用户配置了提供方过滤，结果将相应地进行过滤。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回按媒体类型分组的匹配条目列表：`artists`、`albums`、`tracks`、`playlists`、`radio`、`audiobooks` 和 `podcasts`。每个条目包含其名称和 URI 等详细信息，你可以将其传递给[播放媒体](/home-assistant/actions/music_assistant.play_media/)动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
