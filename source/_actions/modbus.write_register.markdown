---
title: 写入寄存器
action: modbus.write_register
domain: modbus
description: "将一个值写入一个或多个 Modbus 保持寄存器。"
related_actions:
  - modbus.write_coil
  - modbus.stop
  - modbus.reload
---

**Modbus：写入寄存器** 动作会将一个值写入已连接设备上的一个或多个 Modbus 保持寄存器。用于将设定值、命令或其他数值直接发送到您的硬件。

您可以写入单个值或值列表。单个值使用 Modbus 功能码 `0x06`（写入单个寄存器），而列表使用功能码 `0x10`（写入多个寄存器）。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建** 以开始新建一个。
3. 如果要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Modbus：写入寄存器**。
6. 填写地址、要写入的值，并可选择填写设备地址和集线器。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示您选择区域、设备、实体或标签。您需要按名称选择 Modbus 集线器。

### 界面中的选项

{% options_ui %}
地址:
  description: 要写入的寄存器地址。
值:
  description: "单个值或 16 位值列表。要设置像 `0x0004` 这样的值，您可能需要反转字节顺序，例如 `[4, 0]`，具体取决于设备的字节顺序。"
从站:
  description: Modbus 网络上的设备（从站）地址。默认为 1。
  required: false
集线器:
  description: 要使用的 Modbus 集线器名称。默认为 `modbus_hub`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `modbus.write_register`。基本示例如下：

{% example %}
action: |
  action: modbus.write_register
  data:
    address: 138
    value: 42
{% endexample %}

这会将值 `42` 写入默认集线器上的寄存器 `138`。

### YAML 中的选项

{% options_yaml %}
address:
  description: 要写入的寄存器地址。
  required: true
  type: integer
value:
  description: "单个值或 16 位值列表。单个值调用 Modbus 功能码 `0x06`，列表调用功能码 `0x10`。要设置像 `0x0004` 这样的值，您可能需要反转字节顺序，例如 `[4, 0]`，具体取决于设备的字节顺序。"
  required: true
  type: any
slave:
  description: Modbus 网络上的设备（从站）地址，介于 0 和 255 之间。默认为 1。
  required: false
  type: integer
hub:
  description: 要使用的 Modbus 集线器名称。
  required: false
  type: string
  default: modbus_hub
{% endoptions_yaml %}

## 须知

- 是否需要反转字节顺序或字顺序取决于设备以及您 CPU 的字节顺序。

{% include actions/more_examples.md %}

### 写入 float32 值

要写入 `float32` 值，请使用网络格式。例如，`10.0` 按网络顺序的十六进制表示为 `0x41200000`，将其写为两个 16 位寄存器。

{% example %}
action: |
  action: modbus.write_register
  data:
    address: 138
    slave: 1
    hub: modbus_hub
    value:
      - 0x4120
      - 0x0000
{% endexample %}

{% include actions/stuck.md %}

{% include actions/related.md %}
