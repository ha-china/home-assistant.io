---
title: "获取电影"
action: radarr.get_movies
domain: radarr
response: required
description: "获取 Radarr 中的所有电影及其详细信息和状态。"
related_actions:
  - radarr.get_queue
---

使用此动作获取 Radarr 媒体库中的所有电影，包括它们的详细信息和状态。

例如，你可以使用结果构建一个通知，列出你正在监控的电影。

{% include actions/ui_header.md %}

要从自动化或脚本中获取电影：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Radarr: Get movies**。
6. 选择要从中获取电影的 **Radarr entry**。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其媒体库的那一个。
7. 在 **Response variable** 字段中，输入一个用于存储电影数据的名称，例如 `movies`。你将在后续步骤中使用此名称来读取电影。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Radarr entry:
  description: 要从中获取电影的 Radarr 配置条目。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其媒体库的那一个。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `radarr.get_movies`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: radarr.get_movies
  data:
    entry_id: 01234567890abcdef1234567890abcde
  response_variable: movies
{% endexample %}

这将获取 Radarr 媒体库中的所有电影。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: >
    要从中获取电影的 Radarr 配置条目。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其媒体库的那一个。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `movies` 映射，以电影标题为键。每部电影包含以下字段：

- `id`：Radarr 内部电影 ID。
- `title`：电影标题。
- `year`：发行年份。
- `tmdb_id`：The Movie Database（TMDB）ID。
- `imdb_id`：Internet Movie Database（IMDb）ID。
- `status`：电影状态，例如 `released` 或 `announced`。
- `monitored`：是否正在监控该电影。
- `has_file`：电影文件是否存在。
- `size_on_disk`：电影文件的大小（以字节为单位）。
- `path`：电影存储的路径。
- `movie_file_count`：电影文件的数量。
- `images`：按类型（例如海报或同人图）分类的图片 URL 映射。

响应的简短示例如下：

```yaml
movies:
  The Amateur:
    id: 3
    title: The Amateur
    year: 2025
    tmdb_id: 1087891
    imdb_id: tt0899043
    status: released
    monitored: true
    has_file: true
    size_on_disk: 0
    path: /data/media/movies/The Amateur (2025)
    movie_file_count: 0
    images:
      poster: https://www.example.com/poster.jpg
      fanart: https://www.example.com/fanart.jpg
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
