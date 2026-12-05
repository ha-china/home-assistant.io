---
title: "打开路径"
action: system_bridge.open_path
domain: system_bridge
response: optional
description: "使用默认应用程序打开 System Bridge 服务器上的文件。"
related_actions:
  - system_bridge.open_url
---

**System Bridge: Open path** 动作会使用该文件类型的默认应用程序，打开 System Bridge 服务器上的文件。

{% include actions/ui_header.md %}

要在自动化或脚本中打开一个路径：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **System Bridge: Open path**。
6. 选择 **Bridge** 服务器，并输入要打开的 **路径**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，您通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bridge:
  description: 要与之通信的 System Bridge 服务器。
  required: true
Path:
  description: 要打开的路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `system_bridge.open_path`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: system_bridge.open_path
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    path: "C:\\image.jpg"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要与之通信的 System Bridge 服务器的设备 ID。
  required: true
  type: string
path:
  description: 要打开的路径。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应会确认已打开的路径，并包含以下字段：

- `id`：请求的 ID。
- `type`：结果类型，例如 `OPENED`。
- `data`：发送的数据，例如已打开的 `path`。
- `message`：人类可读的结果消息。

响应示例如下：

```yaml
id: abc123
type: OPENED
data:
  path: C:\image.jpg
message: Path opened
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
