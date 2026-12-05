---
title: "获取种子"
action: qbittorrent.get_torrents
domain: qbittorrent
response: required
description: "从一个 qBittorrent 实例获取当前的种子。"
related_actions:
  - qbittorrent.get_all_torrents
---

使用此动作从你的某个 qBittorrent 实例获取当前的种子，例如在仪表盘上显示它们或在通知中发送摘要。你可以使用筛选器缩小结果范围，例如仅显示活动或已暂停的种子。

{% include actions/ui_header.md %}

要在自动化或脚本中获取种子：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **qBittorrent: Get torrents**。
6. 选择你想要的 qBittorrent **Device** 和 **Torrent filter**。
7. 选择 **Save**。

此动作不支持目标。请使用 **Device** 选项选择 qBittorrent 实例。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要从中获取种子的 qBittorrent 实例。
Torrent filter:
  description: 返回哪些种子，例如全部、活动、非活动、已暂停、做种、已开始或出错。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `qbittorrent.get_torrents`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: qbittorrent.get_torrents
  data:
    device_id: YOUR_DEVICE_ID
    torrent_filter: active
  response_variable: torrents
{% endexample %}

这将返回所选 qBittorrent 实例的活动种子。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要从中获取种子的 qBittorrent 实例。
  required: true
  type: string
torrent_filter:
  description: >
    返回哪些种子。可选值为 `all`、`active`、`inactive`、`paused`、
    `seeding`、`started` 或 `errored`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个包含符合筛选条件的种子的字典。每个种子以其名称作为键。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
