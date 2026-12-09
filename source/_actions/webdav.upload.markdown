---
title: "上传文件"
action: webdav.upload
domain: webdav
response: optional
description: "将一个或多个文件上传到 WebDAV 服务器。"
---

使用此动作将一个或多个文件从 Home Assistant 上传到您的 WebDAV 服务器，例如保存摄像头快照的副本。

目标文件夹是相对于您为该集成（integration）配置的 URL 的路径，而不是相对于备份路径。如果该文件夹尚不存在，则会自动创建。目标位置已存在的文件将被覆盖。

Home Assistant 只能上传其可读取文件夹中的文件。默认情况下，这些文件夹包括您的媒体文件夹和配置文件夹中的 `www` 文件夹。`www` 文件夹中的文件可以被任何能够访问您的 Home Assistant 的人在未登录的情况下打开。请将私密文件（如摄像头快照）存储在媒体文件夹中。要从其他文件夹上传文件，请将其添加到 `configuration.yaml` 文件中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中上传文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **WebDAV: Upload files**。
6. 在 **Config entry ID** 中选择 WebDAV 服务器，输入要上传的 **Filenames** 以及 **Destination folder**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Config entry ID:
  description: 要将文件上传到的 WebDAV 服务器。
  required: true
Filenames:
  description: 要上传的文件的一个或多个路径。
  required: true
Destination folder:
  description: WebDAV 服务器上用于上传文件的目标文件夹，相对于已配置的 URL。如果该文件夹不存在，则会自动创建。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `webdav.upload`。一个基本示例如下：

{% example %}
action: |
  action: webdav.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /media/image.jpg
    destination_folder: Snapshots/2025
{% endexample %}

这会将单个文件上传到 WebDAV 服务器上的 `Snapshots/2025` 文件夹。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要将文件上传到的 WebDAV 服务器。
  required: true
  type: string
filename:
  description: >
    要上传的文件的一个或多个路径。每个文件必须位于 Home Assistant
    有权读取的文件夹中：配置文件夹中的 `www` 文件夹、媒体文件夹，或
    `allowlist_external_dirs` 中列出的文件夹。支持通配符（glob 模式），因此
    您可以一次上传多个文件。使用通配符时，第一个通配符之前的文件夹部分
    必须是允许的文件夹。
  required: true
  type: [string, list]
destination_folder:
  description: >
    WebDAV 服务器上用于上传文件的目标文件夹，相对于为该集成配置的
    URL。支持子文件夹，如果文件夹不存在则会自动创建。使用 `/` 可上传到根目录。
    路径中不能包含 `..`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

当您提供响应变量时，该动作会返回一个 `files` 列表。每个条目都包含一个 `path`，即上传文件在 WebDAV 服务器上的完整路径。

## 其他须知

- 只有管理员才能运行此动作。
- 每个文件在服务器上必须位于不同的路径。如果两个文件被上传到同一路径，例如来自不同文件夹但名称相同的两个文件，该动作将报错停止，且不会上传任何文件。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到移动时上传快照

当前门检测到移动时，拍摄快照并将其上传到您的 WebDAV 服务器，这样即使 Home Assistant 离线，您也有一份副本。快照每次使用相同的文件名，因此每次上传都会替换服务器上的上一个快照。

- **触发器**：状态改变
  - **实体**：前门移动传感器
  - **To**：Detected
- **动作**：Take camera snapshot
  - **目标**：前门摄像头
  - **Filename**：`/media/snapshots/front_door.jpg`
- **动作**：Upload files
  - **Config entry**：您的 WebDAV 服务器
  - **Filenames**：`/config/www/snapshots/front_door.jpg`
  - **Destination folder**：`Snapshots`

{% details "YAML example for uploading a snapshot on motion" %}

{% example %}
automation: |
  alias: "Upload a snapshot when motion is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  actions:
    - action: camera.snapshot
      target:
        entity_id: camera.front_door
      data:
        filename: /config/www/snapshots/front_door.jpg
    - action: webdav.upload
      data:
        config_entry_id: a1bee602deade2b09bc522749bbce48e
        filename: /config/www/snapshots/front_door.jpg
        destination_folder: Snapshots
{% endexample %}

{% enddetails %}

### 自动化：每晚上传所有快照

每晚将 `snapshots` 文件夹中的所有快照上传到您的 WebDAV 服务器。通配符会匹配文件夹中的每个 JPG 文件，因此您无需逐个列出文件。

- **触发器**：时间
  - **At time**：`23:00`
- **动作**：Upload files
  - **Config entry**：您的 WebDAV 服务器
  - **Filenames**：`/config/www/snapshots/*.jpg`
  - **Destination folder**：`Snapshots/Archive`

{% details "YAML example for uploading all snapshots every night" %}

{% example %}
automation: |
  alias: "Upload all snapshots every night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: webdav.upload
      data:
        config_entry_id: a1bee602deade2b09bc522749bbce48e
        filename: /config/www/snapshots/*.jpg
        destination_folder: Snapshots/Archive
{% endexample %}

{% enddetails %}

### 上传多个文件

您可以通过传入路径列表来一次上传多个文件。

{% details "Upload multiple files" %}

{% example %}
action: |
  action: webdav.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename:
      - /media/image_1.jpg
      - /media/image_2.jpg
    destination_folder: Snapshots/2025
{% endexample %}

{% enddetails %}

### 使用通配符上传文件

`filename` 选项支持通配符（glob 模式），因此您无需逐个列出文件即可上传多个文件：

- `*` 匹配单个文件夹层级内的任意数量字符。例如，`/media/snapshots/*.jpg` 会上传 `snapshots` 文件夹中的每个 JPG 文件。
- `**` 递归匹配文件夹。例如，`/media/snapshots/**/*.jpg` 会上传 `snapshots` 文件夹及其所有子文件夹中的每个 JPG 文件。
- `?` 匹配单个字符。
- `[` 开始一个字符范围，例如 `[0-9]`。

当通配符匹配到子文件夹中的文件时，这些子文件夹会在 WebDAV 服务器上的 `destination_folder` 中重新创建，并保留原始结构。

如果通配符模式未匹配到任何文件，该动作将失败并报错，列出没有匹配项的模式。字符 `*`、`?` 和 `[` 会被视为通配符，除非存在具有该确切名称的文件。在这种情况下，该文件将按原样上传。

{% details "Upload files using a wildcard" %}

{% example %}
action: |
  action: webdav.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /media/snapshots/**/*.jpg
    destination_folder: Snapshots/2025
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
