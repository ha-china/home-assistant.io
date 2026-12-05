---
title: LibreSync
description: 如何将基于 Libre Wireless LibreSync 平台构建的音频中心（例如 Platin Stereo Hub）集成到 Home Assistant。
ha_categories:
  - media_entertainment.speakers_audio
ha_domain: libresync
ha_ssdp: true
ha_integration_type: device
ha_release: '2026.11'
ha_codeowners:
  - '@drsound'
ha_config_flow: true
ha_platforms:
  - media_player
ha_iot_class: Local Push
ha_quality_scale: bronze
---

**LibreSync** {% term integration %} 集成让您可以通过本地网络控制基于 Libre Wireless LibreSync 平台构建的音频中心，例如 Platin Stereo Hub。它无需云账户，厂商的应用程序仅在中心的初始设置时才需要使用。

## 使用场景

- 在仪表盘上显示中心正在播放的内容及其来源。
- 通过自动化在晚上降低音量。
- 来电时暂停播放。

## 支持的设备

该集成已在以下设备上测试过：

- Platin Stereo Hub，固件 1.52

相同的硬件和软件也以其他品牌销售，预计可以正常工作，但尚未经过测试：System Audio Stereo Hub、Buchardt Audio Stereo Hub、Econik Stereo Hub 和 Triangle Compact Stereo Hub。

基于 Libre LS10 模块构建的较新中心，例如 Platin Stereo Hub HT（新一代，型号 PTX3）和 Platin Surround Hub，目前不受支持，集成会拒绝添加它们。在这些中心上，承载音量和播放控制的 7777 端口不接受集成的连接。

## 前提条件

- 中心必须与 Home Assistant 连接到同一网络，并已在厂商的应用程序中完成设置。
- Home Assistant 必须能够通过 TCP 端口 50006 和 7777（用于控制中心）以及 TCP 端口 38400（添加时中心在此端口上描述自身）访问中心。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 中心的主机名或 IP 地址，例如 `192.168.1.50`。您可以在路由器的已连接设备列表中找到它。
{% endconfiguration_basic %}

## 支持的功能

### 媒体播放器

中心由一个媒体播放器实体表示，该实体提供：

- 播放状态，包括声音是否来自物理输入。
- 来源选择，可从中心报告的输入列表中选择。
- 音量控制。
- 播放、暂停、停止、下一曲和上一曲，适用于流式传输到中心的内容。
- 当前曲目的标题、艺术家、专辑、封面、时长和进度。

## LibreSync 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：晚上降低音量

- **触发器**：时间：22:00
- **动作**：媒体播放器：将中心的音量设置为 20%

{% details "晚上降低音量的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower the hub volume in the evening"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.stereo_hub
      data:
        volume_level: 0.2
{% endexample %}

{% enddetails %}

### 自动化：来电时暂停播放

此示例使用适用于 Android 的 Home Assistant Companion 应用的电话状态传感器。暂停功能对流式传输到中心的内容有效，对物理输入无效。

- **触发器**：状态：电话开始响铃
- **动作**：媒体播放器：暂停中心

{% details "来电时暂停播放的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause the hub on an incoming call"
  triggers:
    - trigger: state
      entity_id: sensor.phone_phone_state
      to: "ringing"
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.stereo_hub
{% endexample %}

{% enddetails %}

## 数据更新

中心会在音量、来源、播放状态和曲目信息发生变化时主动推送，因此 Home Assistant 通常会在一秒内反映这些变化。集成还会每 30 秒联系一次中心，以此检测已断电的中心。

## 已知限制

- **无开/关控制。** 中心的电源按钮并不是通常意义上的关机。它只是停止播放，一旦有内容开始播放，中心就会自动重新开启。因此媒体播放器没有开/关控制。
- **无静音控制。** 中心没有可通过网络使用的静音命令。如果通过遥控器或厂商的应用程序将中心静音，Home Assistant 会将其显示为已静音。
- 不支持进度跳转、媒体浏览、扬声器分组和多房间功能。
- 不支持 EQ、房间校正和 EQ 预设。

## 故障排除

### 无法添加中心

如果设置时报告中心无法识别自身，请检查 Home Assistant 与中心之间是否有东西阻止了 TCP 端口 38400。如果端口是开放的，请将中心从电源上拔下，重新插上，等待一分钟，然后重试。中心通过该端口上的 UPnP 服务识别自身，该服务可能会在中心其余部分仍正常工作时停止响应；重启中心即可恢复。

### 中心不可用

检查中心是否已通电并连接到网络，以及 Home Assistant 与中心之间是否有东西阻止了 TCP 端口 50006 和 7777。当中心恢复后，集成会自动重新连接。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
