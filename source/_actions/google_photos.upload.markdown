---
title: "将媒体上传到 Google Photos"
action: google_photos.upload
domain: google_photos
response: optional
description: "将一个或多个照片或视频从 Home Assistant 上传到 Google Photos。"
---

使用此动作（action）将运行 Home Assistant 的机器上的照片或视频上传到您的 Google Photos 媒体库。您可以一次上传单个文件或多个文件，并将它们放入您选择的相册中。这对于自动备份摄像头快照或将媒体分享到 Google Photos 相册非常方便。

## 前提条件

在使用此动作之前，请确保您上传的文件路径已添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中。否则，Home Assistant 无法读取这些文件，动作将返回错误。

每个文件必须是图像或视频，并且有最大文件大小限制。如果文件过大、不是图像或视频，或者不存在，动作将返回错误。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）上传媒体：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Google Photos: 将媒体上传到 Google Photos**。
6. 选择要上传到的 **Google Photos 条目**。这是您在 Home Assistant 中设置的 Google Photos 账户。如果您添加了多个账户，请选择您想要的那个。
7. 输入要上传文件的 **文件名**，以及要上传到的 **相册**。
8. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `upload`。
9. 选择 **保存**。```

此动作不支持目标（target）。在 UI 中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签。

### UI 中的选项

{% options_ui %}
Google Photos entry:
  description: 要上传到的 Google Photos 账户。这是您在 Home Assistant 中设置的账户。如果您添加了多个账户，请选择您想要的那个。
  required: true
Filename:
  description: 要上传文件的完整路径。该路径必须在 `allowlist_external_dirs` 中被允许。您可以提供单个路径或路径列表，以一次上传多个文件。
  required: true
Album:
  description: 要将文件上传到的相册名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `google_photos.upload`。一个基本示例如下：

{% example %}
action: |
  action: google_photos.upload
  data:
    config_entry_id: a1bee602deade2b09bc522749bbce48e
    filename: /config/www/images/snapshot.jpg
    album: Home Assistant
  response_variable: upload
{% endexample %}

这会将单张图像上传到 **Home Assistant** 相册。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要上传到的 Google Photos 配置条目的 ID。这是您在
    Home Assistant 中设置的账户。
  required: true
  type: string
filename:
  description: >
    要上传文件的完整路径。该路径必须在
    `allowlist_external_dirs` 中被允许。您可以提供单个路径或路径
    列表，以一次上传多个文件。
  required: true
  type: [string, list]
album:
  description: 要将文件上传到的相册名称。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含已上传的媒体。

响应包含以下字段：

- `media_items`：已上传项目的列表，每项都有一个在 Google Photos 中标识它的 `media_item_id`。
- `album_id`：文件上传到的相册的 ID。

响应的简化示例如下：

```yaml
media_items:
  - media_item_id: AGj1epU-abc123
  - media_item_id: AGj1epU-def456
album_id: AHfP9hco-xyz789
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
