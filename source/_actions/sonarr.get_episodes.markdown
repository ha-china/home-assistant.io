---
title: "获取剧集"
action: sonarr.get_episodes
domain: sonarr
response: required
description: "检索 Sonarr 库中特定剧集的所有分集。"
related_actions:
  - sonarr.get_series
  - sonarr.get_upcoming
  - sonarr.get_wanted
---

使用此动作（action）检索特定剧集的所有分集。它可用于显示分集详情、跟踪观看状态或构建分集列表。

{% include actions/ui_header.md %}

要在自动化或脚本中获取某个剧集的分集：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sonarr: Get episodes**。
6. 选择要查询的 **Sonarr 条目**，输入 **剧集 ID**，并可选择输入 **季编号** 进行筛选。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `episodes_data`。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Sonarr entry:
  description: 要查询的 Sonarr 配置条目。
  required: true
Series ID:
  description: Sonarr 内部剧集 ID，由 Get series 动作返回。
  required: true
Season number:
  description: 将结果限制为单个季。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sonarr.get_episodes`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonarr.get_episodes
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    series_id: 19
    season_number: 1
  response_variable: episodes_data
{% endexample %}

这将获取 ID 为 19 的剧集第 1 季的分集。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要查询的 Sonarr 配置条目。
  required: true
  type: string
series_id:
  description: Sonarr 内部剧集 ID，由 Get series 动作返回。
  required: true
  type: integer
season_number:
  description: 将结果限制为单个季。
  required: false
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `episodes` 键，其值为以分集标识符（例如 `S01E01`）为键的分集映射。每个分集包含以下字段：

- `id`：内部分集 ID。
- `series_id`：Sonarr 内部剧集 ID。
- `tvdb_id`：分集的 TheTVDB ID。
- `season_number`：季编号。
- `episode_number`：分集编号。
- `episode_identifier`：格式化的标识符，例如 `S01E01`。
- `title`：分集标题。
- `air_date`：本地时间的播出日期。
- `air_date_utc`：UTC 时间的播出日期。
- `overview`：分集概述或描述（如有）。
- `has_file`：分集文件是否存在。
- `monitored`：是否监控该分集。
- `runtime`：分集时长（分钟）。
- `episode_file_id`：分集文件的 ID，如果不存在文件则为 0。
- `finale_type`：结局类型（如适用），例如 `series` 或 `season`。

响应的简化示例如下：

```yaml
episodes:
  "S01E01":
    id: 1001
    series_id: 19
    tvdb_id: 8765432
    season_number: 1
    episode_number: 1
    episode_identifier: "S01E01"
    title: "1923"
    air_date: "2022-12-18 00:00:00"
    air_date_utc: "2022-12-18 05:00:00+00:00"
    overview: "The Dutton family's origin story begins in 1883..."
    has_file: true
    monitored: true
    runtime: 60
    episode_file_id: 5001
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
