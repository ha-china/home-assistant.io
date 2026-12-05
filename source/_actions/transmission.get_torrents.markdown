---
title: "获取种子"
action: transmission.get_torrents
domain: transmission
response: required
description: "返回 Transmission 中当前的种子。"
related_actions:
  - transmission.add_torrent
  - transmission.start_torrent
  - transmission.stop_torrent
---

使用此动作获取 Transmission 中当前的种子。你可以按种子状态筛选结果，该动作会将匹配的种子作为响应数据返回，供你在模板中使用。

{% include actions/ui_header.md %}

要从自动化或脚本中获取种子：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Transmission: Get torrents**。
6. 选择你的 **Transmission entry** 并选择一个 **Torrent filter**。
7. 在 **Response variable** 字段中，输入一个用于存储数据的名称，例如 `torrents`。
8. 选择 **Save**。```

此动作不支持目标。在用户界面中，你通过 **Transmission entry** 字段选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Transmission entry:
  description: 要从中读取种子的 Transmission 集成条目。
  required: true
Torrent filter:
  description: "返回哪些种子：全部（all）、活动（active）、已开始（started）、已暂停（paused）或已完成（completed）。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `transmission.get_torrents`。一个基本示例如下：

{% example %}
action: |
  action: transmission.get_torrents
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    torrent_filter: all
  response_variable: torrents
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: >
    要从中读取种子的 Transmission 集成条目。
  required: true
  type: string
torrent_filter:
  description: >
    返回哪些种子：`all`、`active`、`started`、`paused` 或
    `completed`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

该动作返回一个以每个种子名称为键的映射。

- `id`：种子的 ID。
- `name`：种子的名称。
- `status`：种子的当前状态。
- `percent_done`：种子已完成的百分比。
- `ratio`：种子的分享率。
- `eta`：预计剩余时间，不可用时为空。
- `added_date`：种子添加的时间，采用 ISO 8601 格式。
- `done_date`：种子完成的时间，采用 ISO 8601 格式，未完成时为空。
- `download_dir`：种子的下载目录。
- `labels`：分配给种子的标签列表。

{% include actions/stuck.md %}

{% include actions/related.md %}
