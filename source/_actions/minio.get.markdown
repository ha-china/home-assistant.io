---
title: "获取"
action: minio.get
domain: minio
description: "从 MinIO 存储桶下载文件到本地文件系统。"
related_actions:
  - minio.put
  - minio.remove
---

**Minio: Get** 动作从 MinIO 存储桶下载一个对象，并将其保存到本地文件系统上的文件中。

当你的设置中的其他部分需要 MinIO 中存储的文件时，这很有用，例如获取之前上传的摄像头快照或备份。

{% include actions/ui_header.md %}

### 前提条件

- 文件路径必须添加到 {% term "`configuration.yaml`" %} 中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

要从自动化或脚本中下载文件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Minio: Get**。
6. 输入 **存储桶**、对象的 **键** 以及保存到的 **文件路径**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bucket:
  description: 要从中下载的存储桶名称。
  required: true
Key:
  description: 存储桶中文件的对象键。
  required: true
File path:
  description: 本地文件系统上用于保存文件的路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `minio.get`。一个基本示例如下所示：

{% example %}
action: |
  action: minio.get
  data:
    bucket: "camera-files"
    key: "front_camera/snapshot.jpg"
    file_path: "/data/camera_files/snapshot.jpg"
{% endexample %}

这会将对象下载到本地文件系统上的给定路径。

### YAML 中的选项

{% options_yaml %}
bucket:
  description: >
    要从中下载的存储桶名称。
  required: true
  type: string
key:
  description: >
    存储桶中文件的对象键。
  required: true
  type: string
file_path:
  description: >
    本地文件系统上用于保存文件的路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在文件添加到存储桶时下载它

当 MinIO 报告某个对象已创建时，将其下载到本地文件系统。

- **触发器**：收到手动事件
  - **事件类型**：`minio`
- **动作**：Minio: Get

{% details "下载新添加对象的 YAML 示例" %}

{% example %}
automation: |
  alias: "Download new MinIO object"
  triggers:
    - trigger: event
      event_type: minio
  actions:
    - action: minio.get
      data:
        bucket: "{{ trigger.event.data.bucket }}"
        key: "{{ trigger.event.data.key }}"
        file_path: "/tmp/{{ trigger.event.data.key | basename }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
