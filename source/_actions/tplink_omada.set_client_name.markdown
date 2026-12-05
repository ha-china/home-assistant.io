---
title: "设置客户端名称"
action: tplink_omada.set_client_name
domain: tplink_omada
description: "在 Omada 控制器上设置网络客户端的名称。"
---

**TP-Link Omada: 设置客户端名称** 动作会在你的 Omada 控制器上设置网络客户端的名称。该名称会显示在 Omada 客户端列表中。Home Assistant 在为该设备创建设备追踪器实体（entity）时会使用客户端名称，这对于仅通过 MAC 地址或通用主机名标识自己的客户端非常有用。

此动作不针对实体。相反，你需要选择客户端的 Omada 设备并输入新名称。客户端的 MAC 地址取自该设备注册的网络连接。

{% important %}
只有具有管理员权限的用户才能运行此动作。
{% endimportant %}

{% include actions/ui_header.md %}

要在自动化或脚本中设置网络客户端的名称：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **TP-Link Omada: Set client name**。
6. 选择要重命名的客户端的 **Device**，以及要使用的 **Omada controller**。
7. 输入客户端的新 **Name**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Omada controller:
  description: 客户端所连接的 Omada 集成（integration）。
  required: true
Device:
  description: 要重命名的网络客户端的设备。客户端的 MAC 地址取自该设备。
  required: true
Name:
  description: 客户端的新名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tplink_omada.set_client_name`。一个基本示例如下：

{% example %}
action: |
  action: tplink_omada.set_client_name
  data:
    config_entry_id: "01HXYZ..."
    device_id: "d5f2a4f9f0e54f8e9b1e2a3b4c5d6e7f"
    name: "Ting sensor"
{% endexample %}

这会在 Omada 控制器上将具有给定设备 ID 的客户端重命名为 "Ting sensor"。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 客户端所连接的 Omada 集成。
  required: true
  type: string
device_id:
  description: 要重命名的网络客户端的设备 ID。
  required: true
  type: string
name:
  description: 客户端的新名称。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：为新发现的客户端命名

此自动化会在客户端首次连接到你的网络时，将其重命名为一个友好的名称。

- **触发器**：状态改变
  - **实体**：My device
  - **到**：Home
- **动作**：TP-Link Omada: Set client name，并指定设备和新的名称

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Name newly connected Omada client"
  triggers:
    - trigger: state
      entity_id: device_tracker.my_device
      to: "home"
  actions:
    - action: tplink_omada.set_client_name
      data:
        config_entry_id: "01HXYZ..."
        device_id: "{{ device_id('device_tracker.my_device') }}"
        name: "Ting sensor"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
