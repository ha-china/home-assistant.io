---
title: "设备被请求打开"
trigger: lg_netcast.turn_on
domain: lg_netcast
description: "当有请求要求 LG Netcast 电视打开时触发。"
related_triggers:
  - media_player.turned_on
---

当 Home Assistant 请求 LG Netcast 电视开机时，**设备被请求打开**触发器会触发。使用它来响应该请求并执行实际的打开动作，例如发送 Wake-on-LAN 数据包或 HDMI-CEC 命令。

LG Netcast 电视无法由 Home Assistant 直接打开。相反，当有东西（自动化、脚本或用户界面）调用该设备的打开动作时，Home Assistant 会触发此触发器。然后，你可以使用自动化来执行电视所支持的任何打开方式，例如 Wake-on-LAN。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 选择**按类型**标签页。在**通用**下，选择**设备**。
5. 在**设备**下拉列表中，选择你的 LG Netcast 电视。
6. 在**触发器**下拉列表中，选择**设备被请求打开**。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要监视打开请求的 LG Netcast 设备。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `lg_netcast.turn_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: lg_netcast.turn_on
  entity_id: media_player.lg_netcast_tv
{% endexample %}

当有请求要求 LG Netcast 电视打开时，此触发器会触发。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `lg_netcast.turn_on`。
  required: true
  type: string
device_id:
  description: 要监视的一个或多个 LG Netcast 设备的设备 ID。`device_id` 和 `entity_id` 至少需要设置一个。
  required: false
  type: [string, list]
entity_id:
  description: 要监视的一个或多个 LG Netcast 实体的实体 ID。`device_id` 和 `entity_id` 至少需要设置一个。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 要从此触发器打开电视，请添加一个能够为电视开机的动作，例如 Wake-on-LAN 或 HDMI-CEC。
- 此触发器在 Home Assistant _请求_电视打开时触发，而不是在电视报告已打开时触发。
- 同一 LG Netcast 设备的媒体播放器实体和遥控器实体共享相同的打开触发器。
- 如果你希望在电视实际报告已打开时作出响应，请改用[媒体播放器已打开](/home-assistant/triggers/media_player.turned_on/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：使用 Wake-on-LAN 打开电视

当有请求要求 LG Netcast 电视打开时，发送一个 Wake-on-LAN 魔术数据包，通过网络为其开机。

- **触发器**：设备被请求打开
  - **设备**：客厅 LG 电视（`media_player.lg_netcast_tv`）
- **动作**：发送魔术数据包
  - **MAC 地址**：`AA:BB:CC:DD:EE:FF`

{% details "使用 Wake-on-LAN 打开电视的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on LG Netcast TV with Wake-on-LAN"
  triggers:
    - trigger: lg_netcast.turn_on
      entity_id: media_player.lg_netcast_tv
  actions:
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "AA:BB:CC:DD:EE:FF"
{% endexample %}

{% enddetails %}

### 自动化：当电视被请求打开时发送通知

当有请求要求 LG Netcast 电视打开时，向你的手机发送通知。

- **触发器**：设备被请求打开
  - **设备**：客厅 LG 电视（`media_player.lg_netcast_tv`）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "当电视被请求打开时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when LG Netcast TV is requested to turn on"
  triggers:
    - trigger: lg_netcast.turn_on
      entity_id: media_player.lg_netcast_tv
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The living room TV was requested to turn on."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
