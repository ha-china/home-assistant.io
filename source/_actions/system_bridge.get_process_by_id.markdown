---
title: "按 ID 获取进程"
action: system_bridge.get_process_by_id
domain: system_bridge
response: required
description: "按进程 ID 从 System Bridge 服务器获取正在运行的进程。"
related_actions:
  - system_bridge.get_processes_by_name
---

**System Bridge: 按 ID 获取进程** 动作会按进程 ID (PID) 查找，从 System Bridge 服务器返回单个正在运行的进程。

{% include actions/ui_header.md %}

要从自动化或脚本中按 ID 获取进程：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create** 以开始创建新的自动化或脚本。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **System Bridge: 按 ID 获取进程**。
6. 选择 **Bridge** 服务器并输入进程 **ID**。
7. 选择 **Save**。

此动作不支持目标。在界面中，你通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Bridge:
  description: 要与之通信的 System Bridge 服务器。
  required: true
ID:
  description: 要获取的进程的 ID。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `system_bridge.get_process_by_id`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: system_bridge.get_process_by_id
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    id: 17752
  response_variable: process
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要与之通信的 System Bridge 服务器的设备 ID。
  required: true
  type: string
id:
  description: 要获取的进程的 ID。
  required: true
  type: integer
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应描述匹配的进程，并包含以下字段：

- `id`：进程 ID (PID)。
- `name`：进程的名称。
- `cpu_usage`：进程正在使用的 CPU 百分比。
- `memory_usage`：进程正在使用的内存百分比。
- `created`：进程创建的时间，以 Unix 时间戳表示。
- `path`：服务器上可执行文件的路径。
- `status`：进程的当前状态，例如 `running`。
- `username`：运行该进程的用户。
- `working_directory`：进程的工作目录（如果可用）。

响应示例如下：

```yaml
id: 17752
name: steam.exe
cpu_usage: 0.9
created: 1698951361.6117153
memory_usage: 0.23782578821487121
path: C:\Program Files (x86)\Steam\steam.exe
status: running
username: hostname\user
working_directory:
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
