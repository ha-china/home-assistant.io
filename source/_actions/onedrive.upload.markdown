---
title: "上传文件"
action: onedrive.upload
domain: onedrive
response: optional
description: "将一个或多个文件上传到 OneDrive。"
related_actions:
  - onedrive.delete
---

使用此动作将 Home Assistant 中的一个或多个文件上传到您的 OneDrive，例如保存摄像头快照的副本。

文件会被上传到集成有权访问的应用程序文件夹（`Apps/Home Assistant`，有时显示为 `Apps/Graph`）。如果目标文件夹尚不存在，则会自动创建。

{% include actions/ui_header.md %}

要从自动化或脚本中上传文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **OneDrive: Upload files**。
6. 选择要上传到的 OneDrive **Config entry**，输入要上传的 **Filenames** 以及 **Destination folder**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry ID:
  description: 要将文件上传到的 OneDrive。
  required: true
Filenames:
  description: 要上传的文件的一个或多个路径。
  required: true
Destination folder:
  description: 应用程序文件夹内用于上传文件的目标文件夹。如果不存在则会创建。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `onedrive.upload`。一个基本示例如下：

{% example %}
action: |
  action: onedrive.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /media/image.jpg
    destination_folder: Snapshots/2025
{% endexample %}

这会将单个文件上传到 `Snapshots/2025` 文件夹。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要将文件上传到的 OneDrive。
  required: true
  type: string
filename:
  description: >
    要上传的文件的一个或多个路径。路径必须位于您 `homeassistant:` 配置的
    `allowlist_external_dirs` 中。支持通配符（glob 模式），因此您可以一次上传多个文件。
    使用通配符时，第一个通配符之前的文件夹部分必须位于 `allowlist_external_dirs` 中。
  required: true
  type: [string, list]
destination_folder:
  description: >
    应用程序文件夹内用于上传文件的目标文件夹。
    支持子文件夹，如果文件夹不存在则会创建。文件夹名称必须符合
    [OneDrive 命名限制](https://support.microsoft.com/en-us/office/restrictions-and-limitations-in-onedrive-and-sharepoint-64883a5d-228e-48f5-b3d2-eb39e07630fa)（例如，不能包含 `"`, `*`, `:`, `<`, `>`, `?`, `/`, `\` 或 `|`）。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

当您提供响应变量时，该动作会返回一个 `files` 列表。每个条目描述一个已上传的文件，包含 OneDrive 为其返回的元数据，例如其 ID、名称和大小。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 上传多个文件

您可以通过传入路径列表来一次上传多个文件。

{% details "Upload multiple files" %}

{% example %}
action: |
  action: onedrive.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename:
      - /media/image_1.jpg
      - /media/image_2.jpg
    destination_folder: Snapshots/2025
{% endexample %}

{% enddetails %}

### 使用通配符上传文件

`filename` 选项支持通配符（glob 模式），因此您无需逐一列出即可上传多个文件：

- `*` 匹配单个文件夹层级内的任意数量字符。例如，`/media/snapshots/*.jpg` 会上传 `snapshots` 文件夹中的所有 JPG 文件。
- `**` 递归匹配文件夹。例如，`/media/snapshots/**/*.jpg` 会上传 `snapshots` 文件夹及其所有子文件夹中的所有 JPG 文件。
- `?` 匹配单个字符。
- `[` 开始一个字符范围，例如 `[0-9]`。

当通配符匹配到子文件夹中的文件时，这些子文件夹会在 OneDrive 的 `destination_folder` 中重新创建，并保留原始结构。

如果通配符模式未匹配到任何文件，该动作将失败并报错，列出没有匹配项的模式。字符 `*`、`?` 和 `[` 始终被视为通配符。

{% details "Upload files using a wildcard" %}

{% example %}
action: |
  action: onedrive.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /media/snapshots/**/*.jpg
    destination_folder: Snapshots/2025
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
