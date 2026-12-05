---
title: 写入线圈
action: modbus.write_coil
domain: modbus
description: "将一个状态写入一个或多个 Modbus 线圈。"
related_actions:
  - modbus.write_register
  - modbus.stop
  - modbus.reload
---

**Modbus：写入线圈** 动作会将开启或关闭状态写入已连接设备上的一个或多个 Modbus 线圈。可使用它直接在硬件上切换输出、继电器或其他二进制控制。

你可以写入单个状态或状态列表。单个状态使用 Modbus 功能码 `0x05`（写入单个线圈），而列表使用功能码 `0x0F`（写入多个线圈）。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Modbus：写入线圈**。
6. 填写地址、要写入的状态，以及可选的设备地址和集线器。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。相反，你按名称选择 Modbus 集线器。

### UI 中的选项

{% options_ui %}
Address:
  description: 要写入的线圈的地址。
State:
  description: 要写入的单个状态或状态列表。
Slave:
  description: Modbus 网络上的设备（从站）地址。默认为 1。
  required: false
Hub:
  description: 要使用的 Modbus 集线器的名称。默认为 `modbus_hub`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `modbus.write_coil`。一个基本示例如下所示：

{% example %}
action: |
  action: modbus.write_coil
  data:
    address: 17
    state: true
{% endexample %}

这会使用默认集线器开启地址 `17` 处的线圈。

### YAML 中的选项

{% options_yaml %}
address:
  description: 要写入的线圈的地址。
  required: true
  type: integer
state:
  description: 单个状态或状态列表。单个状态调用 Modbus 功能码 `0x05`，列表调用功能码 `0x0F`。
  required: true
  type: any
slave:
  description: Modbus 网络上的设备（从站）地址，介于 0 和 255 之间。默认为 1。
  required: false
  type: integer
hub:
  description: 要使用的 Modbus 集线器的名称。
  required: false
  type: string
  default: modbus_hub
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
