---
description: 将 DLNA DMR 设备集成到 Home Assistant 的说明。
ha_release: 0.76
ha_domain: dlna_dmr
---

**DLNA Digital Media Renderer** {% term integration %} 集成允许您控制 [DLNA Digital Media Renderer](https://www.dlna.org/) 设备，例如支持 DLNA 的电视或收音机。

请注意，某些设备（如三星电视）对播放来源相当挑剔。TTS 动作在这些设备上可能无法使用。如果 play_media 动作无法工作，请尝试从 DLNA/DMS（如 [MiniDLNA](https://sourceforge.net/projects/minidlna/)）播放。

{% include integrations/config_flow.md %}

## 选项

DLNA DMR 设备的选项可以通过 **设置** > **设备与服务** > **DLNA Digital Media Renderer** > **配置** 进行设置。

{% configuration_basic %}
Event listener port:
  description: "用于监听 DLNA 设备发送的事件的本地端口。如果未设置，将随机分配一个端口。如果由于防火墙或 NAT 原因需要特定的传入端口，请使用此选项。"
Event listener callback URL:
  description: "DLNA 设备发送的事件的本地 URL 目标。其格式应为 `http://{host}:{port}/notify`，其中关键字 `{host}` 和 `{port}` 会自动填充，但也可以在此处显式设置，例如 `http://192.88.99.1:5555/notify`。如果由于网络地址转换（NAT）导致 Home Assistant 看到的本地 IP 地址或端口不是设备应连接的地址，请使用此选项。"
Poll for device availability:
  description: "定期尝试连接 DLNA 设备，即使其不可用。如果 Home Assistant 未收到设备发送的 SSDP 通告（例如当您网络上的 IP 多播出现故障时），请启用此选项。"
Show incompatible media when browsing:
  description: "浏览媒体时，显示所有媒体文件和链接，即使设备报告其与该媒体类型不兼容。"
{% endconfiguration_basic %}

## 动作

DLNA 设备可以支持一系列功能。根据设备本身，可能支持以下[媒体播放器](/home-assistant/integrations/media_player/#actions)动作：

- `media_player.volume_up`、`media_player.volume_down` 和 `media_player.volume_set`
- `media_player.volume_mute`
- `media_player.media_play`
- `media_player.media_pause` 和 `media_player.media_play_pause`
- `media_player.media_stop`
- `media_player.media_next_track`
- `media_player.media_previous_track`
- `media_player.play_media`
- `media_player.shuffle_set`
- `media_player.repeat_set`
- `media_player.select_sound_mode`

## 播放媒体

大多数 DLNA DMR 设备可以从本地 HTTP 服务器播放媒体。为获得最佳效果，请使用 HTTP 而非 HTTPS，并使用 IP 地址而非主机名来引用服务器，例如 `http://192.168.1.1:8080/song.mp3`。

要在自动化或脚本中在 DLNA DMR 设备上播放媒体，请使用[**播放指定媒体**](/home-assistant/actions/media_player.play_media/)动作，并选择 DLNA 媒体播放器作为目标。

### 媒体来源

DLNA Digital Media Renderer 集成可以浏览任何已配置的[媒体来源](/home-assistant/integrations/media_source/)。显示的媒体将根据 DLNA DMR 设备的能力进行过滤。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
