---
title: "获取下载队列"
action: radarr.get_queue
domain: radarr
response: required
description: "获取当前位于 Radarr 下载队列中的所有电影及其进度和详细信息。"
related_actions:
  - radarr.get_movies
---

使用此动作获取当前位于 Radarr 下载队列中的所有电影，包括它们的进度和详细信息。

例如，你可以使用结果在下载完成时通知自己。

{% include actions/ui_header.md %}

要从自动化或脚本中获取下载队列：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Radarr: 获取下载队列**。
6. 选择要从中获取队列的 **Radarr 条目**。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其下载队列的那一个。_可选_：设置 **最大条目数** 来限制返回的队列条目数量。
7. 在 **响应变量** 字段中，输入一个用于存储队列数据的名称，例如 `queue`。你将在后续步骤中使用此名称来读取队列。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Radarr entry:
  description: 要从中获取队列的 Radarr 配置条目。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其下载队列的那一个。
  required: true
Max items:
  description: 要返回的队列条目的最大数量。设置为 0 可返回所有条目。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `radarr.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: radarr.get_queue
  data:
    entry_id: 01234567890abcdef1234567890abcde
  response_variable: queue
{% endexample %}

这将获取你的 Radarr 下载队列中的所有电影。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: >
    要从中获取队列的 Radarr 配置条目。这是你在 Home Assistant 中设置的 Radarr 连接。如果你添加了多个 Radarr 服务器，请选择你想要其下载队列的那一个。
  required: true
  type: string
max_items:
  description: >
    要返回的队列条目的最大数量。设置为 0 可返回所有
    条目。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `movies` 映射，以下载标题为键。每个队列条目包含以下字段：

- `id`：队列条目的内部 ID。
- `movie_id`：Radarr 电影的内部 ID。
- `title`：电影标题。
- `download_title`：下载发布的名称。
- `progress`：下载进度百分比。
- `size`：总下载大小（字节）。
- `size_left`：剩余下载大小（字节）。
- `status`：下载状态，例如 `downloading` 或 `queued`。
- `tracked_download_status`：跟踪的下载状态。
- `tracked_download_state`：跟踪的下载状态（state）。
- `download_client`：下载客户端名称。
- `download_id`：下载客户端为此下载分配的 ID。
- `indexer`：索引器名称。
- `protocol`：下载协议，例如 `torrent` 或 `usenet`。
- `estimated_completion_time`：预计完成时间。
- `time_left`：剩余时间。
- `quality`：画质配置文件名称，例如 `Bluray-1080p`。
- `languages`：语言名称列表。
- `custom_format_score`：自定义格式评分。
- `images`：按类型（例如海报或同人图）分类的图片 URL 映射。

响应的简化示例如下：

```yaml
movies:
  The.Matrix.1999.1080p.BluRay.x264:
    id: 123456789
    movie_id: 1
    title: The Matrix
    download_title: The.Matrix.1999.1080p.BluRay.x264
    progress: "45.32%"
    size: 8589934592
    size_left: 4697620070
    status: downloading
    tracked_download_status: ok
    tracked_download_state: downloading
    quality: Bluray-1080p
    languages:
      - English
    download_client: qBittorrent
    indexer: My Indexer
    protocol: torrent
    estimated_completion_time: "2024-01-15T18:30:00Z"
    time_left: "01:23:45"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
