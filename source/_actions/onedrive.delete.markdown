---
title: "删除文件"
action: onedrive.delete
domain: onedrive
description: "从 OneDrive 删除一个或多个文件。"
related_actions:
  - onedrive.upload
---

使用此操作可从集成（integration）有权访问的应用程序文件夹（`Apps/Home Assistant`，有时显示为 `Apps/Graph`）中删除一个或多个文件。

被删除的文件是移入回收站还是被永久删除，取决于集成设置中的**永久删除文件**选项。此操作仅删除文件，不会删除上传过程中创建的文件夹。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中删除文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **OneDrive: Delete files**。
6. 选择要从中删除文件的 OneDrive **配置条目**，并输入要删除文件的**目标路径**。
7. 选择**保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Config entry ID:
  description: 要从中删除文件的 OneDrive。
  required: true
Destination paths:
  description: 应用程序文件夹内要删除文件的一个或多个路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `onedrive.delete`。一个基本示例如下：

{% example %}
action: |
  action: onedrive.delete
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    destination_path: Snapshots/2025/image.jpg
{% endexample %}

这将从 `Snapshots/2025` 文件夹中删除单个文件。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要从中删除文件的 OneDrive。
  required: true
  type: string
destination_path:
  description: >
    应用程序文件夹内要删除文件的一个或多个路径。支持子文件夹。
  required: true
  type: [string, list]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 删除多个文件

您可以通过传入路径列表来一次删除多个文件。

{% details "Delete multiple files" %}

{% example %}
action: |
  action: onedrive.delete
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    destination_path:
      - Snapshots/2025/image.jpg
      - Snapshots/2025/image2.jpg
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
