---
title: "请求媒体"
action: overseerr.request_media
domain: overseerr
response: required
description: "在 Seerr 中创建媒体请求。"
---

**Seerr: 请求媒体**动作会在 Seerr 中创建一个新的媒体请求，例如直接从自动化或脚本中请求一部电影或剧集。你可以通过[搜索媒体](/home-assistant/actions/overseerr.search_media/)动作或媒体在 Seerr 中的 URL 找到电影或剧集的媒体 ID。

例如，你可以使用结果来通知自己已创建的请求。

{% include actions/ui_header.md %}

要从自动化或脚本中请求媒体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Seerr: 请求媒体**。
6. 选择 **Seerr 实例**、**媒体类型**，并输入 **媒体 ID**。对于剧集，你可以选择输入要请求的 **季**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `request`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Seerr instance:
  description: 要在其上创建请求的 Seerr 实例。
  required: true
Media type:
  description: "要请求的媒体类型。**Movie** 或 **TV** 之一。"
  required: true
Media ID:
  description: "要请求的媒体的 TMDB ID 或 TVDB ID。你可以通过[搜索媒体](/home-assistant/actions/overseerr.search_media/)动作找到它。"
  required: true
Seasons:
  description: "对于剧集请求：要请求的季，例如 `[1, 2, 4]`。如果省略，则请求所有季。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `overseerr.request_media`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: overseerr.request_media
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    media_type: tv
    media_id: 1396
    seasons:
      - 1
      - 2
  response_variable: request
{% endexample %}

这将请求 TMDB ID 为 `1396` 的剧集的前两季。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要在其上创建请求的 Seerr 实例。
  required: true
  type: string
media_type:
  description: "要请求的媒体类型。`movie` 或 `tv` 之一。"
  required: true
  type: string
media_id:
  description: "要请求的媒体的 TMDB ID 或 TVDB ID。你可以通过[搜索媒体](/home-assistant/actions/overseerr.search_media/)动作找到它。"
  required: true
  type: integer
seasons:
  description: "对于剧集请求：要请求的季，以整数列表表示（例如 `[1, 2, 4]`）。如果省略，则请求所有季。"
  required: false
  type: list
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `request` 对象，描述已创建的媒体请求，包括其 ID 和状态。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
