---
title: "发送 Zigbee 集群命令"
action: zha.issue_zigbee_cluster_command
domain: zha
description: "向设备上的 Zigbee 集群发送命令。"
related_actions:
  - zha.issue_zigbee_group_command
  - zha.set_zigbee_cluster_attribute
---

使用此操作可以直接向单个设备上的 Zigbee 集群发送命令。这是一个底层工具，用于触发未通过常规实体（entity）公开的设备功能。您需要知道设备的 IEEE 地址、端点、集群以及要发送的命令。

只有具有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中发出集群命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Zigbee Home Automation: Issue Zigbee cluster command**。
6. 填写设备、端点、集群、命令以及任何参数。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
IEEE:
  description: 设备的 IEEE 地址。
Endpoint ID:
  description: 设备上承载该集群的端点。
Cluster ID:
  description: 要将命令发送到的集群。
Cluster type:
  description: 该集群是输入（服务器）集群还是输出（客户端）集群。默认为输入。
  required: false
Command:
  description: 要发送的命令的 ID。
Command type:
  description: 该命令是客户端命令还是服务器命令。
Params:
  description: 要传递给命令的参数，以名称到值的映射形式表示。
  required: false
Manufacturer:
  description: 用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `zha.issue_zigbee_cluster_command`。一个基本示例如下：

{% example %}
action: |
  action: zha.issue_zigbee_cluster_command
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
    endpoint_id: 1
    cluster_id: 8
    command: 1
    command_type: server
    params:
      move_mode: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
ieee:
  description: 设备的 IEEE 地址。
  required: true
  type: string
endpoint_id:
  description: 设备上承载该集群的端点。
  required: true
  type: integer
cluster_id:
  description: 要将命令发送到的集群。
  required: true
  type: integer
cluster_type:
  description: 该集群是输入（服务器）集群还是输出（客户端）集群，设置为 `in` 或 `out`。默认为 `in`。
  required: false
  type: string
command:
  description: 要发送的命令的 ID。
  required: true
  type: integer
command_type:
  description: 该命令是 `client` 命令还是 `server` 命令。
  required: true
  type: string
params:
  description: 要传递给命令的参数，以名称到值的映射形式表示。
  required: false
  type: map
manufacturer:
  description: 用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 您必须通过 **Params** 字段提供命令参数。
- 集群、命令和端点 ID 因设备而异。您可以在设备页面的 **Manage clusters** 下查找它们。

{% include actions/stuck.md %}

{% include actions/related.md %}
