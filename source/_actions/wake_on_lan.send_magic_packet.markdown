---
title: "发送魔术封包"
action: wake_on_lan.send_magic_packet
domain: wake_on_lan
description: "发送魔术封包，以唤醒支持 Wake-on-LAN 功能的设备。"
---

使用此动作通过 [Wake-on-LAN](https://en.wikipedia.org/wiki/Wake-on-LAN) 发送_魔术封包_来唤醒设备，例如在自动化中打开一台计算机。

{% include actions/ui_header.md %}

要从自动化或脚本发送魔术封包：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Wake on LAN: Send magic packet**。
6. 输入要唤醒的设备的 **MAC 地址**，并根据需要填写其他选项。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。您需要通过 **MAC 地址** 选项输入设备的 MAC 地址。

### 用户界面中的选项

{% options_ui %}
MAC address:
  description: 要唤醒的设备的 MAC 地址。
SecureOn password:
  description: 要附加到魔术封包的 SecureOn 密码，采用 6 字节十六进制格式。例如，`00:aa:22:bb:33:cc`。
Broadcast address:
  description: 发送魔术封包的目标 IP 地址。默认为 `255.255.255.255`，通常无需更改。
Broadcast port:
  description: 发送魔术封包的目标端口。默认为 `9`，通常无需更改。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `wake_on_lan.send_magic_packet`。一个基本示例如下：

{% example %}
action: |
  action: wake_on_lan.send_magic_packet
  data:
    mac: "00:40:13:ed:f1:32"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
mac:
  description: 要唤醒的设备的 MAC 地址。
  required: true
  type: string
secureon_password:
  description: 要附加到魔术封包的 SecureOn 密码，采用 6 字节十六进制格式。例如，`00:aa:22:bb:33:cc`。
  required: false
  type: string
broadcast_address:
  description: 发送魔术封包的目标 IP 地址。通常无需更改。
  required: false
  type: string
  default: "255.255.255.255"
broadcast_port:
  description: 发送魔术封包的目标端口。通常无需更改。
  required: false
  type: integer
  default: 9
{% endoptions_yaml %}

## 值得了解

- 这通常只在目标设备连接到同一网络时才有效。将魔术封包路由到不同的子网需要在路由器上进行特殊配置，或者可能无法实现。实现此功能的路由器特性通常命名为 "IP Helper"，但并非所有路由器都支持它。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
