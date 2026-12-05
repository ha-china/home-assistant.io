---
title: "添加种子"
action: transmission.add_torrent
domain: transmission
description: "在 Transmission 中添加一个要下载的新种子。"
related_actions:
  - transmission.remove_torrent
  - transmission.start_torrent
  - transmission.get_torrents
---

使用此动作在 Transmission 中添加一个要下载的新种子。你可以通过 URL、磁力链接、Base64 编码的种子文件或本地文件来添加种子。

{% include actions/ui_header.md %}

要通过自动化或脚本添加种子：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Transmission: Add torrent**。
6. 选择你的 **Transmission 条目**，并输入要添加的 **种子**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，你通过 **Transmission 条目** 字段来选择 Transmission 集成，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Transmission entry:
  description: 要添加种子的 Transmission 集成条目。
  required: true
Torrent:
  description: 要添加的种子。可以是 HTTP、HTTPS 或 FTP URL、磁力链接、Base64 编码的种子文件，或本地文件的路径。本地文件路径必须位于 `allowlist_external_dirs` 列表中。
  required: true
Download path:
  description: 下载目录的绝对路径。如果留空，Transmission 将使用其默认下载目录。
  required: false
Labels:
  description: 要分配给该种子的标签列表，以逗号分隔。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `transmission.add_torrent`。一个基本示例如下：

{% example %}
action: |
  action: transmission.add_torrent
  data:
    entry_id: YOUR_TRANSMISSION_ENTRY_ID
    torrent: "http://releases.ubuntu.com/24.04/ubuntu-24.04-desktop-amd64.iso.torrent"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: >
    要添加种子的 Transmission 集成条目。要找到该值，请前往
    {% my tools_actions title="**设置** > **工具** > **动作**" %}，选择此动作，选择你的集成，然后切换到 YAML 模式读取 `entry_id`。
  required: true
  type: string
torrent:
  description: >
    要添加的种子。可以是 HTTP、HTTPS 或 FTP URL、磁力链接、
    Base64 编码的种子文件，或本地文件的路径。本地文件路径
    必须位于 `allowlist_external_dirs` 列表中。
  required: true
  type: string
download_path:
  description: >
    下载目录的绝对路径。如果留空，
    Transmission 将使用其默认下载目录。
  required: false
  type: string
labels:
  description: >
    要分配给该种子的标签列表，以逗号分隔。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：从订阅项下载种子

此脚本添加一个种子并为其打上标签，以便后续的自动化稍后对其进行处理，例如在下载完成后将其移除。

- **动作**：Transmission: Add torrent

{% details "添加带标签种子的 YAML 示例" %}

{% example %}
script: |
  alias: "Add labeled torrent"
  sequence:
    - action: transmission.add_torrent
      data:
        entry_id: YOUR_TRANSMISSION_ENTRY_ID
        torrent: "http://releases.ubuntu.com/24.04/ubuntu-24.04-desktop-amd64.iso.torrent"
        labels: "Notify,Remove"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
