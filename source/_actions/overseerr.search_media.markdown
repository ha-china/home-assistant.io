---
title: "搜索媒体"
action: overseerr.search_media
domain: overseerr
response: required
description: "在 Seerr 中搜索媒体。"
---

**Seerr: 搜索媒体**动作会在 Seerr 中搜索电影和剧集。结果中包含媒体 ID，你可以使用它通过[请求媒体](/home-assistant/actions/overseerr.request_media/)动作创建媒体请求。

例如，你可以使用结果来请求第一个匹配项。

{% include actions/ui_header.md %}

要从自动化或脚本中搜索媒体：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Seerr: 搜索媒体**。
6. 选择 **Seerr 实例**，并输入要搜索的**查询**。
7. 在**响应变量**字段中，输入一个用于存储数据的名称，例如 `search_results`。
8. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Seerr instance:
  description: 要搜索的 Seerr 实例。
  required: true
Query:
  description: "搜索查询，例如电影或剧集名称。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `overseerr.search_media`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: overseerr.search_media
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    query: "The Matrix"
  response_variable: search_results
{% endexample %}

这会在 Seerr 中搜索与"The Matrix"匹配的媒体。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要搜索的 Seerr 实例。
  required: true
  type: string
query:
  description: "搜索查询，例如电影或剧集名称。"
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `results` 列表。每一项描述一个匹配的电影或剧集，包括其媒体类型以及可配合[请求媒体](/home-assistant/actions/overseerr.request_media/)动作使用的媒体 ID。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
