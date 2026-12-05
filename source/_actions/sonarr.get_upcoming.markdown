---
title: "获取即将播出的剧集"
action: sonarr.get_upcoming
domain: sonarr
response: required
description: "从 Sonarr 日历中检索即将播出的剧集。"
related_actions:
  - sonarr.get_series
  - sonarr.get_episodes
  - sonarr.get_wanted
---

使用此动作从日历中检索即将播出的剧集。当剧集的播出日期介于今天和今天加上您指定的天数之间时，这些剧集就会被返回。

例如，您可以使用结果给自己发送一份每周即将播出内容的概览。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中获取即将播出的剧集：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sonarr: Get upcoming**。
6. 选择要查询的 **Sonarr entry**，并可选择设置向前查看的 **Days** 天数。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `upcoming_data`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Sonarr entry:
  description: 要查询的 Sonarr 配置条目。
  required: true
Days:
  description: 向前查看即将播出剧集的天数。有效范围为 1 到 30。默认值为 1。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `sonarr.get_upcoming`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonarr.get_upcoming
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    days: 7
  response_variable: upcoming_data
{% endexample %}

这将获取未来 7 天内播出的剧集。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要查询的 Sonarr 配置条目。
  required: true
  type: string
days:
  description: 向前查看即将播出剧集的天数。有效范围为 1 到 30。
  required: false
  default: 1
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `episodes` 键，其中以剧集名称和剧集标识符为键的即将播出剧集的映射，例如 `Breaking Bad S01E01`。每个剧集包含以下字段：

- `id`：内部剧集 ID。
- `series_id`：内部 Sonarr 剧集 ID。
- `season_number`：季数。
- `episode_number`：集数。
- `episode_identifier`：格式化的标识符，例如 `S01E01`。
- `title`：剧集标题。
- `air_date`：本地时间的播出日期。
- `air_date_utc`：UTC 时间的播出日期。
- `overview`：剧集概要或描述。
- `has_file`：剧集文件是否存在。
- `monitored`：该剧集是否被监控。
- `runtime`：剧集时长（分钟）。
- `finale_type`：结局类型（如适用），例如 `series` 或 `season`。
- `series_title`：剧集名称。
- `series_year`：剧集首播年份。
- `series_tvdb_id`：剧集的 TheTVDB ID。
- `series_imdb_id`：剧集的 IMDb ID。
- `series_status`：剧集状态。
- `network`：播出该剧集的电视网。
- `images`：按类型分类的剧集图片 URL 映射，包括海报（poster）、横幅（banner）、同人图（fanart）和清晰标志（clearlogo）。

响应的简短示例如下：

```yaml
episodes:
  "The Rookie S08E03":
    id: 2008
    series_id: 50
    season_number: 8
    episode_number: 3
    episode_identifier: "S08E03"
    title: "The Red Place"
    air_date: "2026-01-20 00:00:00"
    air_date_utc: "2026-01-21 03:00:00+00:00"
    overview: >-
      Nolan makes a quiet arrest, and Lucy and Celina race to rescue a
      kidnapping victim.
    has_file: false
    monitored: true
    runtime: 0
    series_title: "The Rookie"
    series_year: 2018
    series_status: "continuing"
    network: "ABC (US)"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
