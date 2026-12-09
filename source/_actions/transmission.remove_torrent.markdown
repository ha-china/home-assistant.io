---
title: "移除种子"
action: transmission.remove_torrent
domain: transmission
description: "从 Transmission 中移除一个种子。"
related_actions:
  - transmission.add_torrent
  - transmission.get_torrents
---

使用此动作从 Transmission 中移除一个种子。您可以选择在移除种子的同时删除已下载的数据。

{% include actions/ui_header.md %}

要在自动化或脚本中移除种子：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当（When）** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行（Then do）** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Transmission: Remove torrent**。
6. 选择您的 **Transmission 条目**，并输入种子的 **ID**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，您通过 **Transmission 条目** 字段选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Transmission entry:
  description: 该种子所属的 Transmission 集成条目。
  required: true
ID:
  description: 种子的 ID。您可以通过 [Get torrents](/home-assistant/actions/transmission.get_torrents/) 动作或 `*_torrents` 传感器的 `torrent_info` 属性找到它。
  required: true
Delete data:
  description: 是否同时删除已下载的数据。关闭时，仅移除种子，数据仍保留在磁盘上。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `transmission.remove_torrent`。一个基本示例如下：

{% example %}
action: |
  action: transmission.remove_torrent
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    id: 123
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: >
    该种子所属的 Transmission 集成条目。
  required: true
  type: string
id:
  description: >
    种子的 ID。您可以通过
    [Get torrents](/home-assistant/actions/transmission.get_torrents/) 动作或
    `*_torrents` 传感器的 `torrent_info` 属性找到它。
  required: true
  type: integer
delete_data:
  description: >
    是否同时删除已下载的数据。关闭时，仅移除种子，
    数据仍保留在磁盘上。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：移除带有待移除标签的已完成种子

此自动化监听 Transmission 下载完成事件，当种子带有 `Remove` 标签时移除该种子，但保留已下载的数据。

- **触发器**：收到手动事件
  - **事件类型**：`transmission_downloaded_torrent`
- **动作**：Transmission: Remove torrent

{% details "YAML example for removing labeled torrents on completion" %}

{% example %}
automation: |
  alias: "Remove labeled torrent on completion"
  triggers:
    - trigger: event
      event_type: transmission_downloaded_torrent
  conditions: "{{ 'Remove' in trigger.event.data.labels }}"
    - action: transmission.remove_torrent
      data:
        entry_id: YOUR_TRANSMISSION_ENTRY_ID
        id: "{{ trigger.event.data.id }}"
        delete_data: false
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
