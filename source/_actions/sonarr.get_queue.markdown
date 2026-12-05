---
title: "获取队列"
action: sonarr.get_queue
domain: sonarr
response: required
description: "获取当前在 Sonarr 下载队列中的剧集及其进度和详细信息。"
related_actions:
  - sonarr.get_series
  - sonarr.get_wanted
---

使用此动作（action）可以获取当前下载队列中的所有剧集，以及它们的进度和详细信息。

例如，您可以使用结果在下载仍在进行时通知自己。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取下载队列：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sonarr: Get queue**。
6. 选择要查询的 **Sonarr entry**，并可选择设置 **Max items**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `queue_data`。
8. 选择 **Save**。

此动作不支持目标（target）。在 UI 中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### UI 中的选项

{% options_ui %}
Sonarr entry:
  description: 要查询的 Sonarr 配置条目。
  required: true
Max items:
  description: 要返回的队列条目的最大数量。使用 0 表示无限制。最大值为 500。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `sonarr.get_queue`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonarr.get_queue
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    max_items: 50
  response_variable: queue_data
{% endexample %}

这将从下载队列中获取最多 50 个条目。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要查询的 Sonarr 配置条目。
  required: true
  type: string
max_items:
  description: 要返回的队列条目的最大数量。使用 0 表示无限制。最大值为 500。
  required: false
  default: 0
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `shows` 键，其中是一个以下载标题为键的队列条目映射。每个队列条目包含以下字段：

- `id`: 内部队列条目 ID。
- `series_id`: 内部 Sonarr 剧集 ID。
- `episode_id`: 内部剧集 ID。
- `title`: 剧集标题。
- `download_title`: 下载发布名称。
- `season_number`: 季数。
- `episode_number`: 集数。
- `episode_title`: 剧集标题。
- `episode_identifier`: 格式化的标识符，例如 `S01E01`。
- `progress`: 下载进度百分比。
- `size`: 总下载大小（字节）。
- `size_left`: 剩余下载大小（字节）。
- `status`: 下载状态，例如 `downloading` 或 `paused`。
- `tracked_download_status`: 跟踪下载状态，例如 `ok` 或 `warning`。
- `tracked_download_state`: 跟踪下载状态，例如 `downloading`。
- `quality`: 画质配置文件名称，例如 `Bluray-1080p`。
- `languages`: 语言名称列表。
- `download_client`: 下载客户端名称。
- `download_id`: 下载客户端为此下载分配的 ID。
- `indexer`: 索引器名称。
- `protocol`: 下载协议，例如 `ProtocolType.TORRENT` 或 `ProtocolType.USENET`。
- `episode_has_file`: 该剧集是否已有文件。
- `estimated_completion_time`: 预计完成时间戳，未知时为空。
- `time_left`: 剩余时间，未知时为空。
- `images`: 按类型分类的剧集图片 URL 映射，包括海报、横幅、同人图和清晰标志。

响应的简化示例如下：

```yaml
shows:
  "Homeland.S02.Bluray.EAC3.5.1.1080p.x265-iVy":
    id: 785716933
    series_id: 65
    episode_id: 2497
    title: "Homeland"
    download_title: "Homeland.S02.Bluray.EAC3.5.1.1080p.x265-iVy"
    season_number: 2
    episode_number: 12
    episode_title: "The Choice"
    episode_identifier: "S02E12"
    progress: "3.80%"
    size: 13525611258
    size_left: 13011284730
    status: "paused"
    quality: "Bluray-1080p"
    languages:
      - "English"
    download_client: "qBittorrent"
    protocol: "ProtocolType.TORRENT"
    episode_has_file: false
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
