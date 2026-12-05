---
title: "刷新媒体库"
action: plex.refresh_library
domain: plex
description: "刷新 Plex 媒体库，扫描新增和更新的媒体。"
---

使用此动作（action）让 Plex 扫描其某个媒体库中的新增和更新的媒体。当您在 Plex 的常规扫描计划之外添加了文件，并希望它们立即显示时，这个动作非常实用。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中刷新 Plex 媒体库：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Plex Media Server: Refresh library**。
6. 输入您要刷新的 **媒体库名称**。
7. _可选_：如果您有多个 Plex 服务器，请输入 **服务器名称** 来选择使用哪一个。
8. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Library name:
  description: 要刷新的 Plex 媒体库的名称。
Server name:
  description: 要使用的 Plex 服务器的名称。仅在您配置了多个服务器时才需要。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `plex.refresh_library`。一个基本示例如下：

{% example %}
action: |
  action: plex.refresh_library
  data:
    library_name: "TV Shows"
{% endexample %}

这将扫描 `TV Shows` 媒体库中的新增和更新的媒体。

### YAML 中的选项

{% options_yaml %}
library_name:
  description: 要刷新的 Plex 媒体库的名称。
  required: true
  type: string
server_name:
  description: 要使用的 Plex 服务器的名称。仅在您配置了多个服务器时才需要。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- Plex 会按照自己的计划扫描您的媒体库。当您希望立即进行扫描时，请使用此动作，例如在新的下载内容保存到您的媒体驱动器之后。
- 媒体库名称必须与 Plex 服务器上某个媒体库的名称完全一致。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每晚刷新媒体库

通过每天在所有人都睡着时扫描一次，让您的 Plex 媒体库保持最新。

- **触发器**：时间，03:00
- **动作**：Plex Media Server: Refresh library
  - **媒体库名称**：`TV Shows`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Refresh the Plex TV library nightly"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: plex.refresh_library
      data:
        library_name: "TV Shows"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
