---
title: "设备被请求打开"
trigger: samsungtv.turn_on
domain: samsungtv
description: "当 Samsung TV 设备被请求打开时触发。"
---

当 Home Assistant 请求打开一台 Samsung TV 时，**设备被请求打开**触发器会触发。这种情况发生在自动化、脚本或用户界面调用打开动作并针对 Samsung TV 实体时。

当 Samsung TV 集成内置的 Wake-on-LAN（WoL）支持无法满足你的设置时，可以使用此触发器。例如，当电视连接到智能插排时、当电视型号不支持 WoL 时，或者当你希望在打开序列的同时运行其他动作时，比如打开连接的 AV 功放或调节房间灯光。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择**按类型**标签页。在**通用**下，选择**设备**。
5. 在**设备**下拉列表中，选择你的 Samsung TV。
6. 在**触发器**下拉列表中，选择**设备被请求打开**。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: >
    需要监视打开请求的 Samsung TV 媒体播放器设备。只能选择 Samsung TV 设备。
  required: true
Trigger:
  description: >
    触发器**设备被请求打开**。
  required: true
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `samsungtv.turn_on`。一个基本示例如下：

{% example %}
triggers:
  - trigger: samsungtv.turn_on
    entity_id: media_player.samsung_smart_tv
{% endexample %}

每当 Home Assistant 要求 `media_player.samsung_smart_tv` 打开时，此触发器都会触发。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器 `samsungtv.turn_on`。
  required: true
  type: string
device_id:
  description: 要监视的一个或多个 Samsung TV 设备的设备 ID。`device_id` 和 `entity_id` 中至少必须设置一个。要使用多个设备 ID，请以列表形式输入。
  required: false
  type: string
entity_id:
  description: 要监视的一个或多个 Samsung TV 实体的实体 ID。`device_id` 和 `entity_id` 中至少必须设置一个。要使用多个实体 ID，请以列表形式输入。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 要通过此触发器打开电视，请添加一个能够为电视供电的动作，例如 Wake-on-LAN、HDMI-CEC，或打开连接的智能插头。
- 此触发器在调用针对电视实体的[打开媒体播放器](/home-assistant/actions/media_player.turn_on/)动作时触发，而不是在电视自行打开时（例如断电恢复后）触发。它表示来自 Home Assistant 的请求，而不是电视上的状态变化。
- 如果电视支持 Wake-on-LAN（WoL）并且已在集成中启用，Home Assistant 会自动尝试 WoL，无需此触发器。仅当你需要覆盖或补充该内置行为时才使用此触发器。
- 在使用此触发器手动发送 Wake-on-LAN 数据包之前，请先设置 [Wake-on-LAN 集成](/home-assistant/integrations/wake_on_lan/)。
- 此触发器不包含**至少持续**选项或**触发条件**选项，这意味着它会在每次打开请求时立即触发，并且只针对单个设备，而不是一组设备。
- 对于连接到智能插排的 Samsung TV，此触发器是推荐的处理方式，因为在这种情况下电视无法仅通过 WoL 唤醒，必须先打开插排。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在唤醒电视之前先打开智能插排，以避免待机能耗浪费

当电视被请求打开时，此自动化会先打开电视所连接的智能插排，然后发送 Wake-on-LAN 数据包。这样可以避免让插排一直处于打开状态（否则会让所有连接的设备处于待机耗电状态），同时仍能确保在发送 WoL 数据包之前电视已通电。

- **触发器**：设备被请求打开
  - **目标设备**：`my_samsungtv_device_id`
- **动作**：打开开关
  - **目标**：客厅 AV 插排
- **动作**：等待一段时间（延迟）
  - **时长**：`5` 秒
- **动作**：发送 magic packet
  - **MAC 地址**：`AA:BB:CC:DD:EE:FF`

{% details "YAML 示例：当电视被请求打开时打开智能插排并发送 WoL 数据包" %}

{% example %}
automation: |
  alias: "Turn on AV strip and wake TV on turn-on request"
  triggers:
    - trigger: samsungtv.turn_on
      device_id: my_samsungtv_device_id
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.living_room_av_strip
    - delay:
        seconds: 5
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "AA:BB:CC:DD:EE:FF"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
