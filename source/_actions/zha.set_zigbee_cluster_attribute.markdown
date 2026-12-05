---
title: "设置 Zigbee 集群属性"
action: zha.set_zigbee_cluster_attribute
domain: zha
description: "向设备上的 Zigbee 集群属性写入一个值。"
related_actions:
  - zha.issue_zigbee_cluster_command
  - zha.issue_zigbee_group_command
---

使用此动作可以直接向设备上的 Zigbee 集群属性写入一个值。这是一个低级工具，用于微调设备行为或解决未通过常规实体（entity）暴露的设备怪癖。你需要知道设备的 IEEE 地址、端点（endpoint）、集群（cluster）以及要更改的属性（attribute）。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中设置集群属性：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Zigbee Home Automation: Set Zigbee cluster attribute**。
6. 填写设备、端点、集群、属性和值。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
IEEE:
  description: 设备的 IEEE 地址。
Endpoint ID:
  description: 设备上包含该集群的端点。
Cluster ID:
  description: 包含该属性的集群。
Cluster type:
  description: 该集群是输入（服务器）集群还是输出（客户端）集群。默认为输入。
  required: false
Attribute:
  description: 要写入的属性的 ID。
Value:
  description: 要写入该属性的值。
Manufacturer:
  description: 用于写入操作的制造商代码。使用 -1 可强制不使用制造商代码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zha.set_zigbee_cluster_attribute`。一个基本示例如下：

{% example %}
action: |
  action: zha.set_zigbee_cluster_attribute
  data:
    ieee: "00:0d:6f:00:05:7d:2d:34"
    endpoint_id: 1
    cluster_id: 8
    attribute: 17
    value: 50
{% endexample %}

### YAML 中的选项

{% options_yaml %}
ieee:
  description: 设备的 IEEE 地址。
  required: true
  type: string
endpoint_id:
  description: 设备上包含该集群的端点。
  required: true
  type: integer
cluster_id:
  description: 包含该属性的集群。
  required: true
  type: integer
cluster_type:
  description: 该集群是输入（服务器）集群还是输出（客户端）集群，设置为 `in` 或 `out`。默认为 `in`。
  required: false
  type: string
attribute:
  description: 要写入的属性的 ID。
  required: true
  type: integer
value:
  description: 要写入该属性的值。
  required: true
  type: integer
manufacturer:
  description: 用于写入操作的制造商代码。使用 -1 可强制不使用制造商代码。
  required: false
  type: integer
{% endoptions_yaml %}

## 注意事项

- 集群、属性和端点 ID 因设备而异。你可以在设备页面的 **管理集群** 下查找它们。
- 向属性写入错误的值可能导致设备行为异常。运行动作前请仔细核对数值。

{% include actions/stuck.md %}

{% include actions/related.md %}
