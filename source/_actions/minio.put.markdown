---
title: "上传"
action: minio.put
domain: minio
description: "将本地文件系统中的文件上传到 MinIO 存储桶。"
related_actions:
  - minio.get
  - minio.remove
---

**Minio: 上传** 动作会将本地文件系统中的文件上传到 MinIO 存储桶。

当你想要将文件存储到 MinIO 时，这会很有用，例如将摄像头快照或生成的报告保存在对象存储中。

{% include actions/ui_header.md %}

### 前提条件

- 文件路径必须添加到 {% term "`configuration.yaml`" %} 中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

要从自动化或脚本上传文件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Minio: 上传**。
6. 输入 **存储桶**、用于存储对象的 **键**，以及本地文件的 **文件路径**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bucket:
  description: 要上传到的存储桶的名称。
  required: true
Key:
  description: 用于在存储桶中存储该文件的对象键。
  required: true
File path:
  description: 要上传的本地文件系统中的文件路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `minio.put`。一个基本示例如下：

{% example %}
action: |
  action: minio.put
  data:
    bucket: "camera-files"
    key: "front_camera/snapshot.jpg"
    file_path: "/data/camera_files/snapshot.jpg"
{% endexample %}

这会将本地文件以给定的键上传到存储桶。

### YAML 中的选项

{% options_yaml %}
bucket:
  description: >
    要上传到的存储桶的名称。
  required: true
  type: string
key:
  description: >
    用于在存储桶中存储该文件的对象键。
  required: true
  type: string
file_path:
  description: >
    要上传的本地文件系统中的文件路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：将摄像头快照上传到 MinIO

当检测到运动时，拍摄快照并将其上传到 MinIO 存储桶进行存储。

- **触发器**：状态改变
  - **实体**：前门运动传感器
  - **变为**：检测到
- **动作**：摄像头：拍摄快照，随后执行 Minio: 上传

{% details "上传快照的 YAML 示例" %}

{% example %}
automation: |
  alias: "Store snapshot in MinIO"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door_motion
      to: "on"
  actions:
    - action: camera.snapshot
      target:
        entity_id: camera.front_door
      data:
        filename: "/data/camera_files/snapshot.jpg"
    - action: minio.put
      data:
        bucket: "camera-files"
        key: "front_door/snapshot.jpg"
        file_path: "/data/camera_files/snapshot.jpg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
