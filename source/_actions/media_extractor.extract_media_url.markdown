---
title: "获取媒体 URL"
action: media_extractor.extract_media_url
domain: media_extractor
response: required
description: "提取媒体 URL 并在动作响应中返回它。"
---

使用此动作从受支持的媒体页面中提取可播放的流媒体 URL，并在后续的自动化或脚本步骤中使用该 URL。

{% include actions/ui_header.md %}

要从自动化或脚本中提取媒体 URL：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分中添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Media extractor: Get media URL**。
6. 输入要提取的 URL。
7. 在 **响应变量** 字段中，输入用于存储结果的名称，例如 `extracted_media`。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Media URL:
  description: 要提取的媒体的 URL。
  required: true
Format query:
  description: 用于选择正确媒体格式的查询。
  required: false
Response variable:
  description: 响应将保存到的变量名称。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `media_extractor.extract_media_url`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: media_extractor.extract_media_url
  data:
    url: "https://example.com/video"
    format_query: best
  response_variable: extracted_media
{% endexample %}

这会提取一个媒体 URL，并将响应存储在 `extracted_media` 中。

### YAML 中的选项

{% options_yaml %}
url:
  description: 要提取的媒体的 URL。
  required: true
  type: string
format_query:
  description: 用于选择正确媒体格式的查询。
  required: false
  type: string
{% endoptions_yaml %}

此动作不支持目标。

## 响应数据

{% include actions/response.md %}

该动作在动作响应中返回提取的媒体 URL。

## 了解更多

- 常用的格式查询包括 `bestvideo`、`best`、`bestaudio[ext=m4a]` 和 `worst`。
- 更多详情，请参阅 [youtube-dl 格式选择文档](https://github.com/ytdl-org/youtube-dl#format-selection)。

{% include actions/stuck.md %}

{% include actions/related.md %}
