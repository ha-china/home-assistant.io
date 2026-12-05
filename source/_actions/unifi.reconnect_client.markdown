---
title: "重新连接无线客户端"
action: unifi.reconnect_client
domain: unifi
description: "尝试让无线客户端重新连接到 UniFi 网络。"
related_actions:
  - unifi.remove_clients
---

使用此操作可以让无线客户端重新连接到您的 UniFi 网络，例如提醒一台掉线或连接到较弱接入点的设备。

此操作仅适用于无线客户端。有线客户端将被跳过。

{% include actions/ui_header.md %}

要在自动化或脚本中重新连接无线客户端：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在操作列表中，搜索并选择 **UniFi Network: Reconnect wireless client**。
6. 选择您要重新连接的 UniFi 无线客户端设备。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Device:
  description: 应重新连接到网络的无线客户端设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `unifi.reconnect_client`。一个基本示例如下：

{% example %}
action: |
  action: unifi.reconnect_client
  data:
    device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 应重新连接到网络的无线客户端的设备 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此操作仅适用于无线客户端。有线客户端不会受到影响。
- 该设备必须是您的 UniFi Network 应用程序已知的客户端。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当不稳定的设备掉线时重新连接它

如果某个无线设备经常断开连接，您可以让它在不可用几分钟后自动重新连接。

- **触发器**：状态改变
  - **实体**：花园智能插座开关
  - **到**：不可用
  - **至少持续**：`00:05:00`
- **动作**：UniFi Network: Reconnect wireless client
  - **设备**：花园智能插座

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Reconnect the garden smart plug when it drops off"
  triggers:
    - trigger: state
      entity_id: switch.garden_smart_plug
      to: "unavailable"
      for:
        minutes: 5
  actions:
    - action: unifi.reconnect_client
      data:
        device_id: a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
