---
title: "请求打开电视"
trigger: webostv.turn_on
domain: webostv
description: "当一台或多台 LG webOS 电视被请求打开时触发。"
related_triggers:
  - media_player.turned_on
---

**请求打开电视**触发器（trigger）会在 Home Assistant 请求 LG webOS 电视开机时触发。使用它来响应该请求并执行实际的开启步骤，例如发送 Wake-on-LAN 数据包或 HDMI-CEC 命令。

LG webOS 电视无法由集成（integration）本身直接开机。相反，当有内容（自动化、脚本或用户界面）调用电视的开启动作时，Home Assistant 会触发此触发器。然后，您可以使用自动化来运行电视所支持的任意开启方式。如果没有这样的自动化，电视在关闭状态下会显示为不可用。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 搜索 **请求打开电视** 并选择它。
5. 在 **设备**、**实体** 或两者中，选择您要监控的 LG webOS 电视。
6. 选择 **保存**。

### 用户界面中的选项

至少选择一个设备或实体。

{% options_ui %}
Devices:
  description: 要监控的 LG webOS 电视。必须至少设置 `device_id` 或 `entity_id` 之一。
Entities:
  description: 要监控的 LG webOS 电视媒体播放器。必须至少设置 `device_id` 或 `entity_id` 之一。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `webostv.turn_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: webostv.turn_on
  entity_id: media_player.lg_webos_tv
{% endexample %}

每当 Home Assistant 请求 `media_player.lg_webos_tv` 开机时，都会触发此触发器。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，请使用 `webostv.turn_on`。
  required: true
  type: string
device_id:
  description: 要监控的 LG webOS 电视的一个或多个设备 ID。必须至少设置 `device_id` 或 `entity_id` 之一。
  required: false
  type: [string, list]
entity_id:
  description: 要监控的 LG webOS 电视媒体播放器的一个或多个实体 ID。必须至少设置 `device_id` 或 `entity_id` 之一。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 此触发器在 Home Assistant _请求_ 电视开机时触发，而不是在电视报告已开机时触发。若要响应电视实际报告已开机，请改用 [媒体播放器已开启](/home-assistant/triggers/media_player.turned_on/)。
- 要从此触发器开启电视，请添加一个能够为其供电开机的动作，例如 [Wake-on-LAN](/home-assistant/integrations/wake_on_lan/) 或 [HDMI-CEC](/home-assistant/integrations/hdmi_cec/)。
- 对于 Wake-on-LAN，请在电视的 **网络** 设置中启用 **LG Connect Apps**，或在较旧型号的 **常规** 设置中启用 **Mobile App**。具体设置名称因型号和 webOS 版本而异。
- 当电视通过以太网连接到您的网络时，Wake-on-LAN 效果最佳，并且通常仅在 Home Assistant 与电视处于同一网络时才能工作。
- 在电视的设备页面上，此触发器显示为 **设备被请求开启**。其工作方式相同。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：使用 Wake-on-LAN 开启电视

当有内容请求 LG webOS 电视开机时，发送一个 Wake-on-LAN 魔术数据包以通过网络为其开机。使用此示例前，请先设置 [Wake-on-LAN 集成](/home-assistant/integrations/wake_on_lan/)。

- **触发器**：请求打开电视
  - **实体**：客厅 LG 电视（`media_player.lg_webos_tv`）
- **动作**：发送魔术数据包
  - **MAC 地址**：`AA:BB:CC:DD:EE:FF`

{% details "使用 Wake-on-LAN 开启电视的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on LG webOS TV with Wake-on-LAN"
  triggers:
    - trigger: webostv.turn_on
      entity_id: media_player.lg_webos_tv
  actions:
    - action: wake_on_lan.send_magic_packet
      data:
        mac: "AA:BB:CC:DD:EE:FF"
{% endexample %}

{% enddetails %}

### 自动化：当电视被请求开启时发送通知

当有内容请求 LG webOS 电视开机时，向您的手机发送通知。

- **触发器**：请求打开电视
  - **实体**：客厅 LG 电视（`media_player.lg_webos_tv`）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "当电视被请求开启时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when LG webOS TV is requested to turn on"
  triggers:
    - trigger: webostv.turn_on
      entity_id: media_player.lg_webos_tv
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
