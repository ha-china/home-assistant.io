---
description: Instructions on how to integrate Denon receivers via their RS-232 serial port into Home Assistant.
ha_release: 2026.5
ha_domain: denon_rs232
---
**Denon RS-232** {% term integration %} 让您可以通过连接 Denon 接收机的 RS-232 串行端口来控制这些接收机。由于 Home Assistant 直接与接收机通信，您可以获得本地控制以及基于推送的状态更新。

## 前提条件

{% include integrations/serial_connected.md %}

- 一台支持通过其 RS-232 串行端口进行控制的 Denon 接收机。

{% include integrations/config_flow.md %}

{% configuration_basic %}
接收机型号：
  description: "您的接收机型号。它决定了哪些功能可用。如果您的型号不在列表中，请选择**其他**。"
端口：
  description: "接收机所连接的串行端口。"
{% endconfiguration_basic %}

## 支持的功能

该集成会为您的接收机添加媒体播放器实体作为 {% term entity %}。

### 媒体播放器控制

对于受支持的接收机，您可以使用 Home Assistant 来：

- 打开和关闭接收机
- 调节音量
- 将主区域静音和取消静音
- 选择输入源
- 选择调谐器预设或 FM 频率

### 区域

如果您的接收机支持额外的区域，Home Assistant 会为这些区域添加单独的媒体播放器实体。

- 主区域
- 区域 2
- 区域 3

可用区域取决于您的接收机型号。

### 输入源选择

可用的输入源取决于您在设置过程中选择的接收机型号。

### 选择调谐器预设和频率

在主区域上，您可以将接收机调谐到已存储的调谐器预设，或直接调谐到某个 FM 频率。这可以通过列出调谐器预设的媒体浏览器来实现，也可以通过调用 `media_player.play_media` 动作并将 `media_content_type` 设置为 `channel` 来实现。

`media_content_id` 可以是从 `A1` 到 `G8` 的预设名称：
```yaml
action: media_player.play_media
target:
  entity_id: media_player.denon_avr
data:
  media_content_type: channel
  media_content_id: "A1"
```

也可以将其调谐到 `8750`（87.50 MHz）至 `10800`（108.00 MHz）之间的 FM 频率：
```yaml
action: media_player.play_media
target:
  entity_id: media_player.denon_avr
data:
  media_content_type: channel
  media_content_id: "9870"
```
