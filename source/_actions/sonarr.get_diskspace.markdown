---
title: "获取磁盘空间"
action: sonarr.get_diskspace
domain: sonarr
response: required
description: "检索 Sonarr 中配置的所有存储位置的磁盘空间信息。"
related_actions:
  - sonarr.get_series
  - sonarr.get_queue
---

使用此动作（action）检索 Sonarr 中配置的所有存储位置的磁盘空间信息。

例如，当可用空间不足时，你可以使用结果来提醒自己。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中获取磁盘空间信息：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sonarr: Get disk space**。
6. 选择要查询的 **Sonarr entry**，并可选择一个 **Space unit**。
7. 在 **Response variable** 字段中，输入一个名称来存储磁盘空间数据，例如 `disk_data`。
8. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

{% options_ui %}
Sonarr entry:
  description: 要查询的 Sonarr 配置条目。
  required: true
Space unit:
  description: 空间值的单位。对于基于 1024 的值，请使用二进制单位，如 KiB、MiB、GiB、TiB 或 PiB；对于基于 1000 的值，请使用十进制单位，如 KB、MB、GB、TB 或 PB。默认为字节（bytes）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `sonarr.get_diskspace`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: sonarr.get_diskspace
  data:
    entry_id: "01234567890abcdef1234567890abcde"
    space_unit: GB
  response_variable: disk_data
{% endexample %}

这会获取磁盘空间信息，其值以千兆字节（GB）表示。

### YAML 中的选项

{% options_yaml %}
entry_id:
  description: 要查询的 Sonarr 配置条目。
  required: true
  type: string
space_unit:
  description: >
    空间值的单位。接受的值为 bytes、KB、KiB、MB、
    MiB、GB、GiB、TB、TiB、PB 和 PiB。
  required: false
  default: bytes
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `disks` 键，其中是一个以路径为键的磁盘信息映射。每个磁盘包含以下字段：

- `path`：存储路径。
- `label`：磁盘标签（如果可用）。
- `free_space`：以所选单位表示的可用空间。
- `total_space`：以所选单位表示的总空间。
- `unit`：用于空间值的单位。
- `usage_percent`：磁盘空间使用百分比。

响应的简化示例如下：

```yaml
disks:
  "/mnt/media":
    path: "/mnt/media"
    label: "Media Storage"
    free_space: 1862.65
    total_space: 3725.29
    unit: "GB"
    usage_percent: 50.0
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
