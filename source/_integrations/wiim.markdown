---
description: 将 WiiM 设备集成到 Home Assistant 的说明。
ha_domain: wiim
ha_release: 2026.4
---

**WiiM** {% term integration %} 允许您从 Home Assistant 控制不同的 [WiiM](https://www.wiimhome.com) 设备。

## 使用场景

- 将 WiiM 播放器添加到 Home Assistant 媒体仪表盘中。
- 通过自动化启动收藏的预设。
- 使用标准媒体播放器分组动作同步多个 WiiM 播放器。
- 在自动化中使用播放、音量、静音和音源状态。

## 支持的设备

该集成支持通过 `_linkplay._tcp.local.` zeroconf 服务进行广播、并在本地网络上提供 WiiM UPnP/HTTP 控制接口的 WiiM 和 Audio Pro 音箱与流媒体播放器。

以下 WiiM 设备已知受支持：

- WiiM Mini
- WiiM Pro
- WiiM Pro Plus
- WiiM Amp
- WiiM Amp Pro
- WiiM Ultra
- WiiM Amp Ultra
- WiiM Sound
- WiiM Sound Lite
- WiiM Bar
- WiiM CI MOD S
- WiiM CI MOD A80

使用 LinkPlay/WiiM 固件的兼容 Audio Pro 设备，只要提供所需的 zeroconf 和本地控制接口，也可能正常工作。其他基于 LinkPlay 的产品不保证兼容。

## 前提条件

- WiiM 设备必须已通电，并与 Home Assistant 连接到同一本地网络。
- Home Assistant 必须配置了有效的内部 URL，以便设备能够发送本地 UPnP 事件回调。
- 本地网络发现必须允许 mDNS/zeroconf 流量。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: WiiM 设备的主机名或 IP 地址。您可以在 WiiM 应用或路由器中找到设备的 IP 地址。
{% endconfiguration_basic %}

## 支持的功能

### 媒体播放器

媒体播放器实体让您可以从 Home Assistant 完全控制 WiiM 设备。除了标准播放功能外，它还提供：

- **播放控制**：直接从 Home Assistant 界面或自动化中控制播放状态、跳过曲目、调节音量、跳转、选择输入音源，以及设置重复或随机播放模式。

- **多房间音频**：无缝将多个 WiiM 设备分组，实现同步的多房间播放。使用标准的 Home Assistant 服务：`media_player.join` 和 `media_player.unjoin`。

- **媒体浏览**：浏览预设、播放列表以及设备当前的播放队列，从而可以从 Home Assistant 界面动态选择媒体。

### 音频输出

支持 HTTP API 的设备会提供一个**音频输出**（Audio Output）选择实体。使用它可以在设备报告的输出之间切换，例如 Line Out 或 Optical Out。可用选项取决于设备及其连接的音频硬件。

当设备报告输出变化时（包括在 WiiM 应用中所做的更改），该选择实体也会更新。即使媒体播放器实体被禁用，它仍会继续接收更新。

当当前输出无法通过此实体选择时，其状态为**未知**（Unknown）。如果设备未报告任何可选输出，则该实体为**不可用**（Unavailable）。

## 示例

### 按计划播放预设

使用以下蓝图（blueprint）每天在配置的时间播放选定的 WiiM 预设：

{% blueprint_example blueprint="wiim/play_preset.yaml" %}

### 播放预设

使用 `media_player.play_media` 动作并指定数字预设 ID：

{% example %}
action: |
  action: media_player.play_media
  target:
    entity_id: media_player.living_room_wiim
  data:
    media_content_type: music
    media_content_id: "1"
{% endexample %}

### 将两个 WiiM 播放器分组

{% example %}
action: |
  action: media_player.join
  target:
    entity_id: media_player.living_room_wiim
  data:
    group_members:
      - media_player.kitchen_wiim
{% endexample %}

### 选择音频输出

使用 `select.select_option` 动作，并选择设备的音频输出实体列出的选项之一：

{% example %}
action: |
  action: select.select_option
  target:
    entity_id: select.living_room_wiim_audio_output
  data:
    option: "Optical Out"
{% endexample %}

## 数据更新

WiiM 的更新通过 UPnP 事件订阅在本地接收。Home Assistant 还会每 60 秒执行一次轻量级的可用性 {% term polling %}，以便在设备停止响应时将实体标记为不可用。

播放元数据、音量、静音状态、音源、分组状态和传输控制能力会从设备刷新，并反映在媒体播放器实体上。

## 已知限制

- 该集成仅支持在本地网络上可访问的设备。
- 某些播放音源提供的传输控制能力有限，因此下一曲、上一曲、重复或随机播放控件可能会根据当前音源出现或消失。
- 直接 URL 播放和 Home Assistant 媒体源浏览需要设备的 HTTP API 可用。
- 该集成不使用 WiiM 应用中的身份验证和云账户功能。

## 故障排除

### 未发现设备

请检查 WiiM 设备和 Home Assistant 是否在同一本地网络上，以及 mDNS/zeroconf 流量是否未被路由器、VLAN、防火墙或接入点阻止。

### 实体不可用

请确认设备已通电并且可以从 Home Assistant 访问。如果设备的 IP 地址发生了变化且发现功能未自动更新，请使用集成的重新配置流程，输入当前的主机名或 IP 地址。

### 播放控件缺失

可用的媒体播放器功能取决于当前音源以及设备报告的能力。请尝试更换音源或从 WiiM 应用开始播放，然后刷新 Home Assistant。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
