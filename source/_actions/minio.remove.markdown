---
title: "移除"
action: minio.remove
domain: minio
description: "从 MinIO 存储桶中删除文件。"
related_actions:
  - minio.get
  - minio.put
---

**Minio: 移除** 动作会从 MinIO 存储桶中删除一个对象。

这适合清理不再需要的文件，例如，在处理完旧快照后将其删除。

{% include actions/ui_header.md %}

要从自动化或脚本中删除文件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Minio: 移除**。
6. 输入要删除的对象的 **存储桶** 和 **键**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bucket:
  description: 要从中删除的存储桶的名称。
  required: true
Key:
  description: 要删除的文件的对象键。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `minio.remove`。一个基本示例如下：

{% example %}
action: |
  action: minio.remove
  data:
    bucket: "camera-files"
    key: "front_camera/snapshot.jpg"
{% endexample %}

这会从存储桶中删除具有指定键的对象。

### YAML 中的选项

{% options_yaml %}
bucket:
  description: >
    要从中删除的存储桶的名称。
  required: true
  type: string
key:
  description: >
    要删除的文件的对象键。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：一周后移除快照

每天删除一次存储桶中上周的快照，以保持存储整洁。

- **触发器**：时间
  - **在时间**：`03:00`
- **动作**：Minio: 移除

{% details "移除旧快照的 YAML 示例" %}

{% example %}
automation: |
  alias: "Clean up old MinIO snapshot"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: minio.remove
      data:
        bucket: "camera-files"
        key: "front_door/snapshot.jpg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
