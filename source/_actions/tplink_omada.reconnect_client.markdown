---
title: "重新连接无线客户端"
action: tplink_omada.reconnect_client
domain: tplink_omada
description: "强制无线客户端重新连接到 Omada 网络。"
---

**TP-Link Omada: 重新连接无线客户端** 动作会强制 Wi-Fi 客户端重新连接到您的 Omada 网络。当客户端的连接出现问题需要重置时，此操作非常有用。

此动作不针对实体（entity）。相反，您需要选择要使用的 Omada 控制器，并提供要重新连接的客户端的 MAC 地址。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中重新连接无线客户端：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **TP-Link Omada: 重新连接无线客户端**。
6. 输入要重新连接的客户端的 **MAC 地址**。如果您有多个 Omada 控制器，还需选择要使用的 **Omada 控制器**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Omada controller:
  description: 无线客户端所连接的 Omada 集成（integration）。如果您只有一个控制器，可以将此项留空。
  required: false
MAC address:
  description: 要重新连接的无线客户端的 MAC 地址。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `tplink_omada.reconnect_client`。一个基本示例如下：

{% example %}
action: |
  action: tplink_omada.reconnect_client
  data:
    mac: "01:23:45:67:89:AB"
{% endexample %}

这会强制具有给定 MAC 地址的客户端重新连接到网络。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    无线客户端所连接的 Omada 集成。如果您
    只有一个控制器，可以省略此项。
  required: false
  type: string
mac:
  description: 要重新连接的无线客户端的 MAC 地址。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：设备不可用时重新连接

此自动化会在依赖某无线客户端的设备不可用几分钟后，强制该无线客户端重新连接到您的 Omada 网络，从而恢复卡住的 Wi-Fi 连接。

- **触发器**：状态改变
  - **实体**：车库传感器信号传感器
  - **到**：不可用
  - **至少持续**：`00:05:00`
- **动作**：TP-Link Omada: 重新连接无线客户端
  - **MAC 地址**：客户端的 MAC 地址

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Reconnect stuck Wi-Fi device"
  triggers:
    - trigger: state
      entity_id: sensor.garage_sensor_signal
      to: "unavailable"
      for:
        minutes: 5
  actions:
    - action: tplink_omada.reconnect_client
      data:
        mac: "01:23:45:67:89:AB"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
