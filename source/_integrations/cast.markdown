---
description: 有关如何将 Google Cast 集成到 Home Assistant 的说明。
featured: true
ha_release: pre 0.7
ha_domain: cast
---

{% include integrations/config_flow.md %}

要在本地网络中实现自动发现，必须支持 mDNS 发现。请确保您的路由器已启用此功能。如果 mDNS 在您的网络中无法工作，可以按照下文所述，在配置中手动输入 Cast 设备的 IP 地址。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Known hosts:
  description: "以逗号分隔的 Cast 设备主机名或 IP 地址列表，在 mDNS 发现无法工作时使用"
Allowed UUIDs:
  description: 以逗号分隔的 Cast 设备 UUID 列表，用于添加到 Home Assistant。**仅当您不想添加所有可用设备时使用。** 设备在被 mDNS 发现或包含在已知主机列表中之前不会被添加。要查找设备的 UUID，请使用 mDNS 浏览器。或者，如果您熟悉 Python，可以使用以下 Python 命令（根据需要调整友好名称）- `python3 -c "import pychromecast; print(pychromecast.get_listed_chromecasts(friendly_names=['Living Room TV', 'Bedroom TV', 'Office Chromecast']))"`。
Ignore CEC:
  description: 以逗号分隔的 Chromecast 列表，这些设备在确定活动输入时应忽略 CEC 数据。[更多信息请参阅上游文档](https://github.com/home-assistant-libs/pychromecast#ignoring-cec-data)。
{% endconfiguration_basic %}

## Home Assistant Cast

Home Assistant 拥有自己的 Cast 应用，可以在任何 Chromecast 设备上显示 Home Assistant 界面。您可以通过在仪表盘中添加 [Cast 实体行](/home-assistant/dashboards/entities/#cast) 来使用它，或者通过调用 `cast.show_lovelace_view` 动作，在自动化或脚本中让 Cast 设备显示特定的仪表盘视图。

{% important %}
Home Assistant Cast 要求您的 Home Assistant 安装可以通过 `https://` 访问。如果您使用的是 Home Assistant Link，则无需进行任何操作。否则，您必须确保已在[配置](/home-assistant/integrations/homeassistant/#homeassistant-configuration-variables)中设置了 `external_url`。
{% endimportant %}

{% include integrations/actions.md %}

## 播放媒体

{% note %}

Chromecast 通常不通过 mDNS 解析主机，也会忽略来自 DHCP 的 DNS 服务器，而是使用 Google 的公共 DNS 服务器 8.8.8.8 和 8.8.4.4。

这意味着媒体 URL 必须直接指定服务器的 IP 地址，例如 `http://192.168.1.1:8123/movie.mp4`，或者可以被公开解析，例如 `http://homeassistant.internal.mydomain.com:8123/movie.mp4`，其中 `homeassistant.internal.mydomain.com` 可以通过 Google 的 DNS 服务器解析到 `192.168.1.1`。无法被公开解析的主机名，例如 `http://homeassistant.local:8123/movie.mp4`，将无法播放。

在投射 TTS 或本地媒体源时这一点尤为重要；cast 集成会从本地 Home Assistant URL 投射此类媒体，该 URL 可以通过导航到 **{% my network title="Settings > System > Network" %}** 或配置 [`internal_url`](/home-assistant/integrations/homeassistant/#editing-the-general-settings-in-yaml) 来设置。

{% endnote %}

### 使用内置媒体播放器应用（Default Media Receiver）

Chromecast 可以使用内置应用 Default Media Receiver 播放多种现代[媒体（图像/音频/视频）格式](https://developers.google.com/cast/docs/media)。根据经验，如果 Chrome 浏览器可以播放某个媒体文件，Chromecast 通常也能处理它。

媒体必须可以通过 HTTP(S) 访问。Chromecast 设备不支持 DLNA 等其他协议，也不支持从 SMB 文件共享播放。

您可以使用 `media_player.play_media` 动作播放来自本地网络的 MP3 流（如网络电台）、FLAC 文件或视频，只要媒体可以通过 HTTP(S) 访问即可。您需要将 `media_content_id` 设置为媒体 URL，并将 `media_content_type` 设置为匹配的内容类型。

```yaml
# Play a video file from the local network:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "video"
  media_content_id: "http://192.168.0.100/movies/sample-video.mkv"
```

```yaml
# Show a jpeg image:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "image/jpeg"
  media_content_id: "https://placehold.co/1024x600/0B6B94/FFFFFF/jpeg/?text=Hello,%20Home%20Assistant!"
```

额外的媒体元数据（例如标题、副标题、艺术家或专辑名称）可以传递给该动作，并会显示在 Chromecast 屏幕上。
有关可能的元数据类型和取值，请查看 [Google Cast 文档 > MediaInformation > metadata 字段](https://developers.google.com/cast/docs/media/messages#MediaInformation)。

```yaml
# Play a movie from the internet, with extra metadata provided:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "video/mp4"
  media_content_id: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  extra: 
    metadata: 
      metadataType: 1
      title: "Big Buck Bunny"
      subtitle: "By Blender Foundation, Licensed under the Creative Commons Attribution license"
      images:
        - url: "https://peach.blender.org/wp-content/uploads/watchtrailer.gif"
```

```yaml
# Play a netradio, with extra metadata provided:
action: media_player.play_media
target:
  entity_id: media_player.chromecast
data:
  media_content_type: "audio/mp3"
  media_content_id: "http://stream.tilos.hu:8000/tilos" 
  extra: 
    metadata: 
      metadataType: 3
      title: "Radio TILOS"
      artist: "LIVE"
      images:
        - url: "https://tilos.hu/images/kockalogo.png"
```

### 使用其他应用投射

可以使用默认媒体接收器以外的其他应用进行播放。
为此，`media_content_type` 应设置为 `cast`，`media_content_id` 应为包含应用参数（包括应用名称）的 JSON 字典。

### [BBC iPlayer](https://www.bbc.co.uk/iplayer)

此应用不会自行获取元数据，因此如果您希望 cast 界面或媒体播放器卡片显示标题和/或图片，则需要自行提供这些数据。请参见下面的示例。

注意：Media ID 不是 URL 中的 8 位字母数字组合，可以通过右键点击正在播放的视频找到。例如，[这一集](https://www.bbc.co.uk/iplayer/episode/b09w7fd9/bitz-bob-series-1-1-castle-makeover) 显示：

|          |                                 |
| -------- | ------------------------------- |
| 2908kbps | dash (mf_cloudfront_dash_https) |
| b09w70r2 | 960x540                         |

其中 b09w70r2 即为 `media_id`

#### 媒体参数

必填：

- `app_name`：`bbciplayer`
- `media_id`：条目 ID

可选：

- `is_live`：条目为直播流

#### 示例

投射[这一集](https://www.bbc.co.uk/iplayer/episode/b09w7fd9/bitz-bob-series-1-1-castle-makeover)的示例值

```yaml
  alias: "Cast BBC iPlayer to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "bbciplayer",
            "media_id": "b09w70r2"
          }'
        extra: 
          metadata: 
            metadataType: 0
            title: "Bitz & Bob"
            subtitle: "Castle Makeover"
            images:
              - url: "https://ichef.bbci.co.uk/images/ic/1280x720/p07j4m3r.jpg"
```

### [BBC Sounds](https://www.bbc.co.uk/sounds)

此应用不会自行获取元数据，因此如果您希望 cast 界面或媒体播放器卡片显示标题和/或图片，则需要自行提供这些数据。请参见下面的示例。

#### 媒体参数

必填：

- `app_name`：`bbcsounds`
- `media_id`：条目 ID

可选：

- `is_live`：条目为直播流

#### 示例

投射 [BBC Radio 1](https://www.bbc.co.uk/sounds/play/live:bbc_radio_one) 的示例值

```yaml
  alias: "Cast BBC Sounds to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "bbcsounds",
            "media_id": "bbc_radio_one",
            "is_live": true
          }'
        extra: 
          metadata: 
            metadataType: 0
            title: "Radio 1"
            images:
              - url: "https://sounds.files.bbci.co.uk/2.3.0/networks/bbc_radio_one/background_1280x720.png"
```

### BubbleUPNP

BubbleUPNP 应用的功能与内置的 Default Media Receiver 应用类似，可以在默认应用无法播放媒体时作为备用方案。

#### 媒体参数

必填：

- `app_name`：`bubbleupnp`
- `media_id`：要播放的 URL

可选：

- `media_type`：媒体类型，例如 `video/mp4`、`audio/mp3` 或 `image/jpeg`。默认为 `video/mp4`。

#### 示例

```yaml
'cast_bubbleupnp_to_my_chromecast':
  alias: "Cast a video to My Chromecast using BubbleUPNP"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "bubbleupnp",
            "media_id": "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            "media_type": "video/mp4"
          }'
```

### [NRK Radio](https://radio.nrk.no)

#### 查找媒体 ID

您可以在 URL 中找到媒体 ID。例如：
- 直播频道：<https://radio.nrk.no/direkte/p1>，媒体 ID 为 `p1`
- 播客：<https://radio.nrk.no/podkast/tazte_priv/l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314>，媒体 ID 为 `l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314`
- 点播节目：<https://radio.nrk.no/serie/radiodokumentaren/sesong/201011/MDUP01004510>，媒体 ID 为 `MDUP01004510`

#### 媒体参数

- `app_name`：`nrkradio`
- `media_id`：NRK Radio 媒体 ID

#### 示例

投射 <https://radio.nrk.no/podkast/tazte_priv/l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314> 上的条目的示例值

```yaml
'cast_nrkradio_to_chromecast':
  alias: "Cast NRK Radio to Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "nrkradio",
            "media_id": "l_8457deb0-4f2c-4ef3-97de-b04f2c6ef314"
          }'
```

### [NRK TV](https://tv.nrk.no)

#### 查找媒体 ID

 - 直播节目：媒体 ID 位于 URL 中。例如，<https://tv.nrk.no/direkte/nrk1> 的媒体 ID 为 `nrk1`
 - 点播节目：通过选择分享按钮查找媒体 ID。例如，<https://tv.nrk.no/serie/uti-vaar-hage/sesong/2/episode/2> 的分享链接为 `https://tv.nrk.no/se?v=OUHA43000207`，媒体 ID 为 `OUHA43000207`

#### 媒体参数

- `app_name`：`nrktv`
- `media_id`：NRK TV 媒体 ID

#### 示例

投射 <https://tv.nrk.no/serie/uti-vaar-hage/sesong/2/episode/2> 上的条目的示例值

```yaml
'cast_nrktv_to_chromecast':
  alias: "Cast NRK TV to Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "nrktv",
            "media_id": "OUHA43000207"
          }'
```

### Plex

要从已配置的 Plex 服务器直接投射媒体，请按照 [Plex 集成文档](/home-assistant/integrations/plex/#action-play-media)设置相应字段，并在 `media_content_id` 前加上 `plex://`：

```yaml
'cast_plex_to_chromecast':
  alias: "Cast Plex to Chromecast"
  sequence:
  - action: media_player.play_media
    target:
      entity_id: media_player.chromecast
    data:
      media_content_type: movie
      media_content_id: 'plex://{"library_name": "Movies", "title": "Groundhog Day"}'
```

### [Supla](https://www.supla.fi/)

[Supla](https://www.supla.fi/) 是一家芬兰音频流媒体服务。`media_id` 是 Supla URL 中的数字 ID。例如，`https://www.supla.fi/audio/3601824` 的 ID 为 `3601824`。

#### 媒体参数

必填：

- `app_name`：`supla`
- `media_id`：Supla 音频 URL 中的数字 ID

可选：

- `is_live`：如果条目为直播流，则设置为 `true`

#### 示例

投射 `https://www.supla.fi/audio/3601824` 上的条目的示例值：

```yaml
'cast_supla_to_my_chromecast':
  alias: "Cast supla to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "supla",
            "media_id": "3601824"
          }'
```

### YouTube

#### 媒体参数

必填：

- `app_name`：`youtube`
- `media_id`：YouTube 视频 ID

可选：

- `enqueue`：仅加入队列
- `playlist_id`：从此播放列表中播放带有 `media_id` 的视频。请注意，仅提供 `playlist_id` 而不提供 `media_id` 是无效的。

#### 示例

```yaml
'cast_youtube_to_my_chromecast':
  alias: "Cast YouTube to My Chromecast"
  sequence:
    - action: media_player.play_media
      target:
        entity_id: media_player.my_chromecast
      data:
        media_content_type: cast
        media_content_id: '
          {
            "app_name": "youtube",
            "media_id": "dQw4w9WgXcQ"
          }'
```

## 自动发现故障排除

mDNS 依赖 UDP 组播，可能因多种原因而失败。如果本节中的提示都无法解决问题，建议的解决方案是为所有 cast 设备分配静态 IP，并配置已知主机列表。

### Zeroconf 配置

Google Cast 集成依赖 [Zeroconf 集成](/home-assistant/integrations/zeroconf)进行 mDNS 发现。Zeroconf 集成有一些会影响 mDNS 路由的配置选项。

### Cast 设备与 Home Assistant 位于不同子网

只有当 Cast 设备与 Home Assistant 位于同一子网时才能被自动发现，因为 mDNS 数据包不会跨子网路由。
不推荐也不支持在 Cast 设备与 Home Assistant 位于不同子网的设置中进行自动发现。
如果无法避免，则需要在子网之间启用 mDNS 转发，或配置已知主机列表。

### Home Assistant Container

在 Docker 中运行 [Home Assistant Container](/home-assistant/installation/linux#install-home-assistant-container) 时，请确保其以主机网络模式运行。Home Assistant 项目不支持在没有主机网络模式的情况下运行，这会导致此集成无法发现您的 Cast 设备。
