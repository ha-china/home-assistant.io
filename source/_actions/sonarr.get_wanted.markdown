---
title: "获取缺失剧集"
action: sonarr.get_wanted
domain: sonarr
response: required
description: "获取 Sonarr 正在搜索的缺失剧集。"
related_actions:
  - sonarr.get_series
  - sonarr.get_episodes
  - sonarr.get_upcoming
---

使用此动作获取 Sonarr 正在搜索的缺失剧集。

例如，您可以使用结果来跟踪您的媒体库中还缺少多少剧集。

{% include actions/ui_header.md %}

要从自动化或脚本中获取缺失剧集：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sonarr: Get wanted**。
6. 选择要查询的 **Sonarr 条目**，并可选择设置 **最大条目数**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `wanted_data`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Sonarr entry:
  description: 要查询的 Sonarr 配置条目。
  required: true
Max items:
  description: 返回的缺失剧集的最大数量。使用 0 表示无限制。最大值为 500。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `sonarr.get_wanted`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonarr.get_wanted
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    max_items: 100
  response_variable: wanted_data
{% endexample %}

这将获取最多 100 个缺失剧集。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要查询的 Sonarr 配置条目。
  required: true
  type: string
max_items:
  description: 返回的缺失剧集的最大数量。使用 0 表示无限制。最大值为 500。
  required: false
  default: 0
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `episodes` 键，其中以剧集名称和剧集标识符为键的缺失剧集映射，例如 `Westworld S00E62`。每个剧集包含以下字段：

- `id`：内部剧集 ID。
- `series_id`：内部 Sonarr 剧集 ID。
- `season_number`：季编号。
- `episode_number`：集编号。
- `episode_identifier`：格式化的标识符，例如 `S01E01`。
- `title`：剧集标题。
- `air_date`：本地时间的播出日期。
- `air_date_utc`：UTC 时间的播出日期。
- `overview`：剧集概述或描述。
- `has_file`：剧集文件是否存在。
- `monitored`：该剧集是否被监控。
- `runtime`：剧集时长（分钟）。
- `tvdb_id`：剧集的 TheTVDB ID。
- `series_title`：剧集名称。
- `series_year`：剧集首播年份。
- `series_tvdb_id`：剧集的 TheTVDB ID。
- `series_imdb_id`：剧集的 IMDb ID。
- `series_status`：剧集状态。
- `network`：播出该剧集的电视网。
- `images`：按类型分类的剧集图片 URL 映射，包括海报、横幅、同人图和清晰标志。

响应的简化示例如下：

```yaml
episodes:
  "Westworld S00E62":
    id: 1346
    series_id: 3
    season_number: 0
    episode_number: 62
    episode_identifier: "S00E62"
    title: "Westworld: Original Movie"
    air_date: "1973-11-21 00:00:00"
    air_date_utc: "1973-11-22 02:00:00+00:00"
    overview: >-
      In the then-future year of 1983, a high-tech, highly realistic adult
      amusement park called Delos features three themed worlds.
    has_file: false
    monitored: true
    runtime: 88
    tvdb_id: 11348391
    series_title: "Westworld"
    series_year: 2016
    series_status: "ended"
    network: "HBO"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
