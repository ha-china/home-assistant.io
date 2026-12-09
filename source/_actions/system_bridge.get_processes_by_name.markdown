---
title: "按名称获取进程"
action: system_bridge.get_processes_by_name
domain: system_bridge
response: required
description: "从 System Bridge 服务器获取名称匹配的运行进程。"
related_actions:
  - system_bridge.get_process_by_id
---

**System Bridge: 按名称获取进程** 动作会返回 System Bridge 服务器上名称与您提供的名称相匹配的运行进程的数量和列表。

{% include actions/ui_header.md %}

要从自动化或脚本中按名称获取进程：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 以开始创建一个新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **System Bridge: 按名称获取进程**。
6. 选择 **Bridge** 服务器并输入进程 **Name**。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，您通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bridge:
  description: 要与之通信的 System Bridge 服务器。
  required: true
Name:
  description: 要获取的进程名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `system_bridge.get_processes_by_name`。将结果存储在响应变量中，以便您可以在后续步骤中使用它：

{% example %}
action: |
  action: system_bridge.get_processes_by_name
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    name: "discord"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要与之通信的 System Bridge 服务器的设备 ID。
  required: true
  type: string
name:
  description: 要获取的进程名称。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含以下字段：

- `count`：匹配的进程数量。
- `processes`：匹配进程的列表。每个进程包含与 [按 ID 获取进程](/home-assistant/actions/system_bridge.get_process_by_id/) 响应相同的字段。

响应示例如下所示：

```yaml
count: 1
processes:
  - id: 11196
    name: Discord.exe
    cpu_usage: 0.3
    created: 1698951365.770648
    memory_usage: 0.07285296297215042
    path: C:\Users\user\AppData\Local\Discord\app\Discord.exe
    status: running
    username: hostname\user
    working_directory:
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
