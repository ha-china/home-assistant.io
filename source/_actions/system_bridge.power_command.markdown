---
title: "电源命令"
action: system_bridge.power_command
domain: system_bridge
response: optional
description: "向 System Bridge 服务器发送电源命令。"
related_actions:
  - system_bridge.send_keypress
  - system_bridge.send_text
---

**System Bridge：电源命令** 动作会向 System Bridge 服务器发送电源命令，例如使其休眠、锁定或关机。

{% include actions/ui_header.md %}

要从自动化或脚本发送电源命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **System Bridge：电源命令**。
6. 选择 **Bridge** 服务器以及要发送的 **命令**。
7. 选择 **保存**。

此动作不支持目标。在界面中，您通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Bridge:
  description: 要通信的 System Bridge 服务器。
  required: true
Command:
  description: 要发送的电源命令。为 hibernate、lock、logout、restart、shutdown 或 sleep 之一。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `system_bridge.power_command`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: system_bridge.power_command
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    command: sleep
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要通信的 System Bridge 服务器的设备 ID。
  required: true
  type: string
command:
  description: >
    要发送的电源命令。为 `hibernate`、`lock`、`logout`、
    `restart`、`shutdown` 或 `sleep` 之一。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应会确认已发送的命令，并包含以下字段：

- `id`：请求的 ID。
- `type`：结果类型，例如 `POWER_SLEEPING`。
- `data`：随结果返回的任何附加数据。
- `message`：人类可读的结果消息。

响应示例大致如下：

```yaml
id: abc123
type: POWER_SLEEPING
data:
message: Sleeping
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
