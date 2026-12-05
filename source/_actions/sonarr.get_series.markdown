---
title: "获取剧集"
action: sonarr.get_series
domain: sonarr
response: required
description: "检索 Sonarr 媒体库中的所有剧集及其详细信息和统计数据。"
related_actions:
  - sonarr.get_episodes
  - sonarr.get_upcoming
  - sonarr.get_wanted
---

使用此动作（action）检索 Sonarr 媒体库中所有剧集的列表，以及它们的详细信息和统计数据。

例如，你可以使用结果来构建你正在追的剧集列表。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取剧集列表：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sonarr: 获取剧集**。
6. 选择要查询的 **Sonarr 条目**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `series_data`。
8. 选择 **保存**。

此动作不支持目标（target）。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

{% options_ui %}
Sonarr entry:
  description: 要查询的 Sonarr 配置条目。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sonarr.get_series`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonarr.get_series
  data:
    entry_id: "01234567890abcdef1234567890abcde"
  response_variable: series_data
{% endexample %}

这会获取 Sonarr 媒体库中的所有剧集。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要查询的 Sonarr 配置条目。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `shows` 键，其中是以剧集标题为键的剧集映射。每个剧集包含以下字段：

- `id`: Sonarr 内部剧集 ID。
- `year`: 剧集首播年份。
- `tvdb_id`: TheTVDB ID。
- `imdb_id`: IMDb ID。
- `status`: 剧集状态，例如 `continuing` 或 `ended`。
- `monitored`: 该剧集是否被监控。
- `episode_file_count`: 已下载的剧集文件数量。
- `episode_count`: 剧集总数。
- `episodes_info`: 显示已下载和总剧集数的格式化字符串。
- `images`: 按类型分类的图片 URL 映射，包括海报（poster）、横幅（banner）、同人图（fanart）和清晰标志（clearlogo）。

响应的简短示例如下：

```yaml
shows:
  "1923":
    id: 19
    year: 2022
    tvdb_id: 416491
    imdb_id: "tt18335752"
    status: "ended"
    monitored: true
    episode_file_count: 7
    episode_count: 7
    episodes_info: "7/7 Episodes"
    images:
      banner: "https://artworks.thetvdb.com/banners/416491/banner.jpg"
      poster: "https://artworks.thetvdb.com/banners/416491/poster.jpg"
      fanart: "https://artworks.thetvdb.com/banners/416491/fanart.jpg"
      clearlogo: "https://artworks.thetvdb.com/banners/416491/clearlogo.png"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
