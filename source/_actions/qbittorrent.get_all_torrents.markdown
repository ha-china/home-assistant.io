---
title: "获取所有种子"
action: qbittorrent.get_all_torrents
domain: qbittorrent
response: required
description: "从所有 qBittorrent 实例获取当前的种子。"
related_actions:
  - qbittorrent.get_torrents
---

使用此动作可一次性从所有 qBittorrent 实例获取当前的种子，例如在仪表盘上显示一个汇总概览。你可以使用筛选器缩小结果范围，例如仅显示活动或已暂停的种子。

{% include actions/ui_header.md %}

要在自动化或脚本中从所有实例获取种子：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **qBittorrent: Get all torrents**。
6. 选择你想要的 **Torrent filter**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Torrent filter:
  description: 返回哪些种子，例如全部（all）、活动（active）、非活动（inactive）、已暂停（paused）、做种（seeding）、已开始（started）或出错（errored）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `qbittorrent.get_all_torrents`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: qbittorrent.get_all_torrents
  data:
    torrent_filter: active
  response_variable: all_torrents
{% endexample %}

这将返回每个已配置的 qBittorrent 实例中的活动种子。

### YAML 中的选项

{% options_yaml %}
torrent_filter:
  description: >
    返回哪些种子。可以是 `all`、`active`、`inactive`、`paused`、
    `seeding`、`started` 或 `errored` 之一。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个以每个 qBittorrent 实例为键的字典，每个实例包含一个以种子名称为键的匹配种子字典。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
