---
title: "发送 Zigbee 组命令"
action: zha.issue_zigbee_group_command
domain: zha
description: "向一组设备上的 Zigbee 簇发送命令。"
related_actions:
  - zha.issue_zigbee_cluster_command
  - zha.set_zigbee_cluster_attribute
---

使用此动作可以一次性向整个 Zigbee 组上的 Zigbee 簇发送命令。这是一个底层工具，让你可以用一条命令控制组内的所有成员，而无需逐个寻址每台设备。你需要知道组的地址、簇以及要发送的命令。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中发送组命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Issue Zigbee group command**。
6. 填写组、簇、命令以及任何参数。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Group:
  description: 要向其发送命令的组的十六进制地址。
Cluster ID:
  description: 要向其发送命令的簇。
Cluster type:
  description: 该簇是输入（服务器）簇还是输出（客户端）簇。默认为输入。
  required: false
Command:
  description: 要发送的命令的 ID。
Args:
  description: 要传递给命令的参数，以列表形式。
  required: false
Manufacturer:
  description: 用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zha.issue_zigbee_group_command`。一个基本示例如下：

{% example %}
action: |
  action: zha.issue_zigbee_group_command
  data:
    group: "0x0222"
    cluster_id: 6
    command: 1
{% endexample %}

这会向组内的每台设备发送开/关簇的开命令。

### YAML 中的选项

{% options_yaml %}
group:
  description: 要向其发送命令的组的十六进制地址。
  required: true
  type: string
cluster_id:
  description: 要向其发送命令的簇。
  required: true
  type: integer
cluster_type:
  description: 该簇是输入（服务器）簇还是输出（客户端）簇，设置为 `in` 或 `out`。默认为 `in`。
  required: false
  type: string
command:
  description: 要发送的命令的 ID。
  required: true
  type: integer
args:
  description: 要传递给命令的参数，以列表形式。
  required: false
  type: list
manufacturer:
  description: 用于该命令的制造商代码。使用 -1 可强制不使用制造商代码。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 该组必须已经存在。你可以在 ZHA 配置页面上创建 Zigbee 组。
- 簇和命令的 ID 取决于组背后的设备类型。

{% include actions/stuck.md %}

{% include actions/related.md %}
