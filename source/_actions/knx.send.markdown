---
title: "发送到 KNX 总线"
action: knx.send
domain: knx
description: "将任意数据直接发送到 KNX 总线。"
related_actions:
  - knx.read
  - knx.event_register
  - knx.exposure_register
---

**KNX: 发送到 KNX 总线**动作将数据直接写入一个或多个 KNX 组地址。您可以发送原始负载（payload），也可以让 Home Assistant 使用 KNX 数据点类型（DPT）对值进行编码。

当您想从自动化或脚本中控制 KNX 设备或更新总线上的值，而无需将该设备建模为 Home Assistant 中的单独{% term entity %}时，此操作非常有用。

{% include actions/ui_header.md %}

要从自动化或脚本向 KNX 总线发送数据：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **KNX: 发送到 KNX 总线**。
6. 输入要发送的**组地址**和**负载**。可选地，设置**值类型**以将负载编码为 DPT。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Group address:
  description: 要写入的组地址。提供列表可依次发送到多个组地址。
  required: true
Payload:
  description: 要发送到总线的负载。未设置值类型时，负载将作为原始字节发送。此时整数会被视为 DPT 1、2 或 3 的负载。对于大于 6 位的 DPT，请发送一个列表，其中每个值代表一个字节（0-255），并用 `0` 填充列表以匹配 DPT 的字节长度。
  required: true
Value type:
  description: 如果设置，负载将编码为给定的 DPT，而不是作为原始字节发送。KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)部分中的类型列表。
  required: false
Send as response:
  description: 如果开启，报文将作为 `GroupValueResponse` 而不是 `GroupValueWrite` 发送。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `knx.send`。一个基本示例如下：

{% example %}
action: |
  action: knx.send
  data:
    address: "1/1/1"
    type: percent
    payload: 50
{% endexample %}

这会将值 `50` 发送到组地址 `1/1/1`，并编码为百分比。

### YAML 中的选项

{% options_yaml %}
address:
  description: >
    要写入的组地址。列表会依次发送到多个组地址。
  required: true
  type: [string, list]
payload:
  description: >
    要发送到总线的负载。未设置 `type` 时，将发送原始字节。
    此时整数会被视为 DPT 1、2 或 3 的负载。对于大于 6 位的 DPT，
    请发送一个列表，其中每个值代表一个字节（0-255），
    并用 `0` 填充列表以匹配 DPT 的字节长度。
  required: true
  type: [integer, list]
type:
  description: >
    如果设置，负载将编码为给定的 DPT，而不是作为原始字节发送。
    KNX 传感器类型是有效值。请参阅 [KNX 传感器](/home-assistant/integrations/knx/#sensor)
    部分中的类型列表。
  required: false
  type: [string, integer, float]
response:
  description: >
    如果设置为 `true`，报文将作为 `GroupValueResponse` 而不是
    `GroupValueWrite` 发送。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：发送固定值和实体状态

此脚本以三种不同方式向总线发送值：编码为 DPT、作为原始字节值，以及从 Home Assistant 实体状态获取。

{% details "向 KNX 总线发送值的 YAML 示例" %}

{% example %}
script: |
  alias: "Send values to KNX"
  sequence:
    - action: knx.send
      data:
        address: "1/1/1"
        type: percent
        payload: 50
    - action: knx.send
      data:
        # 50% as a 1-byte raw value
        address: "1/1/1"
        payload: [128]
    - action: knx.send
      data:
        address: "3/3/3"
        type: temperature
        payload: "{{ states('sensor.dew_point') }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
