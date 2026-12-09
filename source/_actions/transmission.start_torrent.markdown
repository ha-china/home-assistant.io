---
title: "开始下载种子"
action: transmission.start_torrent
domain: transmission
description: "在 Transmission 中开始下载种子。"
related_actions:
  - transmission.stop_torrent
  - transmission.get_torrents
---

使用此动作在 Transmission 中开始下载或做种（seeding）种子。

{% include actions/ui_header.md %}

要从自动化或脚本中开始下载种子：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Transmission: Start torrent**。
6. 选择您的 **Transmission entry** 并输入种子的 **ID**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，您需要通过 **Transmission entry** 字段选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Transmission entry:
  description: 种子所属的 Transmission 集成条目。
  required: true
ID:
  description: 种子的 ID。您可以通过 [Get torrents](/home-assistant/actions/transmission.get_torrents/) 动作或 `*_torrents` 传感器的 `torrent_info` 属性找到它。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `transmission.start_torrent`。一个基本示例如下：

{% example %}
action: |
  action: transmission.start_torrent
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    id: 123
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: >
    种子所属的 Transmission 集成条目。
  required: true
  type: string
id:
  description: >
    种子的 ID。您可以通过
    [Get torrents](/home-assistant/actions/transmission.get_torrents/) 动作或
    `*_torrents` 传感器的 `torrent_info` 属性找到它。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
