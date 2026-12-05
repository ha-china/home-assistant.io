---
title: "下载文件"
action: downloader.download_file
domain: downloader
description: "将文件下载到已配置的下载位置。"
---

使用此动作将文件下载到为 Downloader 集成配置的位置。

下载目录必须存在，并且 Home Assistant 对其具有写入权限。

{% include actions/ui_header.md %}

要从自动化或脚本中下载文件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择 **Downloader: Download file**。
6. 输入要下载的 URL。
7. 根据需要设置其他选项。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
URL:
  description: 要下载的文件的 URL。
Subdirectory:
  description: 已配置下载位置内的子目录。
  required: false
Filename:
  description: 用于下载文件的文件名。
  required: false
Overwrite:
  description: 是否覆盖已存在的文件。
  required: false
  default: false
Headers:
  description: 要添加到请求中的自定义 HTTP 头。
  required: false
  default: {}
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `downloader.download_file`。一个基本示例如下：

{% example %}
action: |
  action: downloader.download_file
  data:
    url: "https://example.com/file.txt"
{% endexample %}

这会将 `file.txt` 下载到已配置的下载位置。

### YAML 中的选项

{% options_yaml %}
url:
  description: 要下载的文件的 URL。
  required: true
  type: string
subdir:
  description: 已配置下载位置内的子目录。
  required: false
  type: string
filename:
  description: 用于下载文件的文件名。
  required: false
  type: string
overwrite:
  description: 是否覆盖已存在的文件。
  required: false
  type: boolean
  default: false
headers:
  description: 要添加到请求中的自定义 HTTP 头。
  required: false
  type: map
  default: {}
{% endoptions_yaml %}

此动作不支持目标（target）。

## 相关知识

- 如果配置的路径不是绝对路径，Home Assistant 会将其视为相对于配置目录的路径。
- 当下载完成时，Home Assistant 会在事件总线上发出 `downloader_download_completed` 或 `downloader_download_failed` 事件。

{% include actions/stuck.md %}

{% include actions/related.md %}
