---
description: 将 Sonos 设备集成到 Home Assistant 的说明。
featured: true
ha_release: 0.7.3
ha_domain: sonos
---

**Sonos** {% term integration %} 集成允许您从 Home Assistant 控制 [Sonos](https://www.sonos.com) 无线音箱。它也适用于 IKEA Symfonisk 音箱。

## 前提条件

要使此集成正常工作，必须在您的 Sonos 系统上启用 UPnP。在 Sonos 应用中，前往 **Account** > **Privacy and Security** > **UPnP** 并启用该设置。

{% include integrations/config_flow.md %}

## 功能控制和传感器

音箱级别的控制以 `number`、`select` 或 `switch` 实体（entity）的形式呈现。此外，还提供了各种 `sensor` 和 `binary_sensor` 实体。

### 可控制的功能

- **所有设备**：闹钟、低音、高音、响度补偿、淡入淡出、状态灯、触摸控制
- **家庭影院设备**：音频延迟（"唇音同步"）、夜间音效、语音增强、环绕声启用、环绕音乐全音量（"Full/Ambient"）、环绕声级别（"TV Level"）、音乐环绕声级别、电视自动播放、自动播放时取消分组
- **与低音炮配对时**：低音炮启用、低音炮增益、低音炮分频频率（仅限 Sonos Amp）

### 传感器

- **每个 Sonos 系统**：Sonos 收藏
- **带电池的设备**：电池电量、电源状态
- **家庭影院设备**：音频输入格式
- **支持语音的设备**：麦克风已启用

### Select

将创建以下 select 实体：

- **Dialog Level（对话级别）**  
  让您在 **Sonos Arc Ultra** 回音壁上设置对话模式。可以选择 None、Low、Medium、High 或 Max。

### TV Autoplay 和 Ungroup on Autoplay 支持说明

由于 Sonos UPnP 规范不会为这些功能发出事件，因此这两个实体都依赖轮询来获取外部更改的状态更新（例如，在 Sonos 应用中所做的更改）。这意味着这些实体在更新前总会有一些延迟，因此在 Home Assistant 之外所做的更改将在下一次设备轮询时才会反映出来，轮询默认为 30 秒。

### 电池支持说明

在 S2 固件上，`Sonos Roam` 和 `Sonos Move` 设备的电池传感器受到完全支持。仍在 S1 固件上的 `Sonos Move` 音箱也受支持，但可能更新不频繁。

对于每个带电池的音箱，会创建一个显示当前电池电量的 `sensor` 和一个显示音箱电源状态的 `binary_sensor`。`binary_sensor` 报告音箱当前是否由外部电源供电，其 `power_source` 属性显示当前由哪个具体电源供电。此电源属性可以是 `BATTERY`、使用无线充电时的 `SONOS_CHARGING_RING`，或通过 USB 线充电时的 `USB_POWER`。请注意，即使使用通用的 Qi 充电器，Roam 也会报告 `SONOS_CHARGING_RING`。

{% note %}
电池传感器依赖正常工作的变更事件，否则更新将会延迟。S1 电池传感器**需要**正常工作的事件才能报告任何数据。更多详情请参阅[高级用法](#advanced-use)。
{% endnote %}


### 闹钟支持说明

Sonos 集成为在 Sonos 应用中设置的每个闹钟添加一个 `switch`。闹钟开关会被自动检测、删除和分配，并带有多个属性，帮助您监控 Sonos 闹钟。

#### 关于更新多个闹钟的重要说明

在单个自动化或脚本中启用、禁用或更新多个 Sonos 闹钟时，您可能会注意到并非所有闹钟都按预期更新。这是 Sonos 在所有音箱之间同步闹钟列表方式的限制。如果快速发送多个闹钟更新（例如，同时切换多个闹钟开关），某些更改可能会在音箱之间完全同步之前丢失或被覆盖。

为确保可靠更新，请在自动化中的每个闹钟更新之间添加等待。1 秒的等待是一个很好的起点，但您可能需要根据您的设置增加等待时间。例如，在每个 `switch.turn_on`、`switch.turn_off` 或 `sonos.update_alarm` 动作调用之间添加一个 `delay` 动作。这给 Sonos 时间在下一次更改之前同步闹钟列表。

_自动化示例：_

```yaml
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.sonos_alarm_1
  - delay:
      seconds: 1
  - action: switch.turn_on
    target:
      entity_id: switch.sonos_alarm_2
  - delay:
      seconds: 1
  - action: switch.turn_on
    target:
      entity_id: switch.sonos_alarm_3
```

如果不添加延迟，您可能会看到不一致的闹钟状态，或者某些闹钟可能根本不会更新。在极少数情况下，快速更新闹钟可能导致音箱变得不可用。如果发生这种情况，请对音箱断电重启并重新加载集成。

### 麦克风支持说明

麦克风只能通过 Sonos 设备上的物理按钮启用/禁用，无法从 Home Assistant 控制。一个 `binary_sensor` 会报告其当前状态。

### Sonos 收藏支持说明

收藏传感器为在原生 Sonos 应用中保存到 My Sonos 的每个收藏提供名称和 `media_content_id` 值。此传感器面向需要在自定义模板中访问收藏的用户。对于大多数用户，建议使用媒体浏览器功能和"播放媒体"脚本/自动化动作来访问收藏。

调用 `media_player.play_media` 动作时，`media_content_type` 必须设置为 "favorite_item_id"，并且 `media_content_id` 必须仅设置为收藏项的键部分。

使用项目 ID 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos_speaker1
data:
  media_content_type: "favorite_item_id"
  media_content_id: "FV:2/31"
```

使用 Sonos 播放列表名称的示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos_speaker1
data:
  media_content_type: playlist
  media_content_id: stevie_wonder
```

模板示例：

```yaml
# Get all favorite names as a list (old behavior)
{{ state_attr("sensor.sonos_favorites", "items").values() | list }}

# Pick a specific favorite name by position
{{ (state_attr("sensor.sonos_favorites", "items").values() | list)[3] }}

# Pick a random item's `media_content_id`
{{ state_attr("sensor.sonos_favorites", "items") | list | random }}

# Loop through and grab name & media_content_id
{% for media_id, name in state_attr("sensor.sonos_favorites", "items").items() %}
  {{ name, media_id }}
{% endfor %}
```

{% tip %}
Sonos 收藏传感器（`sensor.sonos_favorites`）[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。可以在 {% my integrations %} 页面上与 Sonos 集成关联的实体中找到并启用它。
{% endtip %}

## 播放媒体

Sonos 在 `media_player.play_media` 动作中接受多种 `media_content_id` 格式，但最常见的是 URI。例如，Spotify 和 Tidal 的分享链接可以直接按原样提供。可以播放[托管在 Plex 服务器上的音乐](/home-assistant/integrations/plex#sonos-playback)。如果 Sonos 设备能够直接访问该 URI，也可以使用指向本地或远程媒体文件的 HTTP/HTTPS 直接链接，但对特定媒体编码的支持可能有所不同。

需要账户的音乐服务（如 Spotify）必须先使用 Sonos 应用进行配置。

通过将 `announce` 参数设置为 `true`，可以播放 TTS（文本转语音）或作为提醒的音频文件（例如门铃或闹钟）。使用 `announce` 会将提供的媒体 URL 作为叠加层播放，轻柔地降低当前音乐音量，并在完成后自动恢复到原始音量。还可以在 `extra` 字典中提供可选的 `volume` 参数，以特定音量级别播放提醒。请注意，较旧的 Sonos 硬件或旧版固件（"S1"）可能不完全支持这些功能。此外，在受限的网络环境中使用时，请参阅[网络要求](#network-requirements)。

可以为该动作添加可选的 `enqueue` 参数。如果为 `replace` 或未提供，则队列将被替换并播放该项目。如果为 `add`，该项目将被追加到队列中。如果为 `next`，该项目将被添加到队列中以便下一个播放。如果为 `play`，该项目将被添加到队列中并立即播放。

{% include integrations/actions.md %}

除了上面列出的动作之外，Sonos 音箱还支持[标准媒体播放器动作](/home-assistant/integrations/media_player/#actions)。

### 示例

下面是一个动作示例，它使用 `announce` 功能及其关联的（可选）`volume` 参数，从本地网络上的 Web 服务器（如 Home Assistant 内置 Web 服务器）播放音频文件：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  announce: true
  media_content_type: "music"
  media_content_id: "http://192.168.1.50:8123/local/sound_files/doorbell-front.mp3"
  extra:
    volume: 20
```

标准的 `tts.<source>_say` 动作不直接接受 `volume` 参数。要为 TTS 播报设置 `volume`，可以将 TTS 媒体源 URL 与标准的 `media_player.play_media` 动作一起使用：
```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  announce: true
  media_content_id: >
    media-source://tts/cloud?message="I am very loud"
  media_content_type: "music"
  extra:
    volume: 80
```

Sonos 还可以播放来自 Spotify 的音乐或播放列表。Spotify 的 URI 和 URL 都可以直接使用。可选的 `title` 参数可用于正确填充 media_playlist 属性。使用播放列表 URI 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  media_content_type: "playlist"
  media_content_id: "spotify:playlist:abcdefghij0123456789XY"
  enqueue: true
  extra:
    title: Example Playlist
```

使用 Spotify URL 的动作示例：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  media_content_type: "music"
  media_content_id: "https://open.spotify.com/album/abcdefghij0123456789YZ"
```

您在家中运行 [Plex Media Server](/home-assistant/integrations/plex#sonos-playback) 吗？Sonos 集成也可以与之配合使用。此示例直接从您的 Plex 服务器播放音乐：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  media_content_type: "music"
  media_content_id: >
    plex://{ "library_name": "Music", "artist_name": "M83", "album_name": "Hurry Up, We're Dreaming" }
```

#### Sonos 音乐库

如果您已配置 Sonos 音乐库，则可以从中播放音乐。

播放披头士乐队的所有专辑。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  media_content_type: album
  media_content_id: A:ALBUMARTIST/Beatles
```

播放特定专辑：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos
data:
  media_content_type: album
  media_content_id: A:ALBUM/The Wall
  enqueue: replace
```

或者将特定艺术家的特定专辑添加到队列中。当您有多张同名专辑时，这很有用。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.sonos      
data:
  media_content_type: album
  media_content_id: A:ALBUMARTIST/Neil Young/Greatest Hits
  enqueue: add
```

播放某位作曲家的所有专辑。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.porch
data:
  media_content_type: composer
  media_content_id: A:COMPOSER/Carlos Santana
  enqueue: play
```

播放某种流派的所有专辑。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.porch
data:
  media_content_type: genre
  media_content_id: "A:GENRE/Classic%20Rock/"
  enqueue: play
```

使用标题播放导入的播放列表。

```yaml
action: media_player.play_media
target:
  entity_id: media_player.porch
data:
  media_content_type: playlist
  media_content_id: S:/MyPlaylist
  enqueue: play
```

## 搜索音乐库

您可以使用 `media_player.search_media` 动作搜索本地 Sonos 音乐库。它会返回匹配项目的列表，然后您可以将其传递给 `media_player.play_media` 进行播放。它还为 Home Assistant 媒体选择器 UI 中的搜索框提供支持。

该动作需要一个 `search_query`，并接受可选的 `media_content_type` 以将结果缩小到特定类型的内容。如果省略类型，搜索默认为 `track`。

`media_content_type` 支持以下值：

- `track`（默认）
- `album`
- `artist`
- `contributing_artist`
- `composer`
- `genre`
- `playlist`

{% note %}
搜索仅限于您的本地 Sonos 音乐库。Spotify 或 Tidal 等流媒体服务不包含在搜索结果中。
{% endnote %}

由于该动作会返回数据，请使用 `response_variable` 捕获结果，然后在您的自动化或脚本中遍历或从中选取。

### 示例：搜索所有匹配的曲目并添加到队列

此示例搜索所有匹配 "love" 的曲目，清空队列，将它们添加到队列中，然后播放队列：

{% example %}
actions:
  - action: media_player.search_media
    data:
      search_query: "love"
      media_content_type: track
    response_variable: results
    target:
      entity_id: media_player.kitchen
  - action: media_player.clear_playlist
    target:
      entity_id: media_player.kitchen
  - variables:
      search_length: "{{ results['media_player.kitchen']['result']|count }}"
  - repeat:
      sequence:
        - action: media_player.play_media
          target:
            entity_id: media_player.kitchen
          data:
            enqueue: add
            media:
              media_content_id: >-
                {{ results['media_player.kitchen']['result'][repeat.index -
                1]['media_content_id'] }}
              media_content_type: >-
                {{ results['media_player.kitchen']['result'][repeat.index -
                1]['media_content_type'] }}
      until:
        - condition: template
          value_template: '{{search_length == repeat.index}}'                
  - action: sonos.play_queue
    target:
      entity_id: media_player.kitchen
{% endexample %}

### 示例：搜索专辑

{% example %}
actions:
  - action: media_player.search_media
    target:
      entity_id: media_player.living_room
    data:
      search_query: "Abbey Road"
      media_content_type: album
    response_variable: results
{% endexample %}



## 网络要求

为了获得最佳工作效果，Sonos 设备必须能够通过 TCP 端口 1400 连接回 Home Assistant 主机。这将使基于推送的更新能够正常工作。如果此端口被阻止或 Sonos 设备无法访问，集成将回退到轮询模式，这种模式更新较慢且效率低得多。如果检测到此问题，集成会提醒用户。

使用 `announce` 选项或 TTS 播放音频需要 Home Assistant 主机能够访问每台 Sonos 设备上的 TCP 端口 1443。

有关解决此问题可能需要的其他配置选项（适用于具有更复杂网络拓扑的设置），请参阅下方的[高级用法](#advanced-use)。

## 高级用法

对于高级用途，有一些手动配置选项可用。通常只有在您拥有复杂的网络设置（Home Assistant 和 Sonos 不在同一子网中）时才需要这些选项。

您可以通过指定 Sonos IP 地址来禁用自动发现：

```yaml
# Example configuration.yaml entry with manually specified Sonos IP addresses
sonos:
  media_player:
    hosts:
      - 192.0.2.25
      - 192.0.2.26
      - 192.0.2.27
```

如果您的 Home Assistant 实例有多个 IP 地址，您可以使用 [Network](/home-assistant/integrations/network/) 集成选择应用于 Sonos 自动发现的特定 IP 地址。只有当 Sonos 音箱位于默认接口无法访问的网络段时，才需要这样做。

Sonos 音箱会尝试连接回 Home Assistant 以传递变更事件。默认情况下，Home Assistant 会监听端口 1400，但如果该端口被占用，它会尝试 1400 以上的接下来 100 个端口。您可以更改 Home Assistant 向 Sonos 音箱通告的 IP 地址。这在 NAT 场景中会有所帮助，例如在_不_使用 Docker 选项 `--net=host` 时：

```yaml
# Example configuration.yaml entry modifying the advertised host address
sonos:
  media_player:
    advertise_addr: 192.0.2.1
```

## 移除集成

此集成遵循标准的集成移除流程；无需额外步骤。

{% include integrations/remove_device_service.md %}

## 故障排除

### 设置集成时出现 403 错误

#### 症状

设置集成时，您会看到以下错误：

```txt
requests.exceptions.HTTPError: 403 Client Error: Forbidden for url: http://192.168.1.1:1400/DeviceProperties/Control
```

#### 描述

此错误表示您的 Sonos 系统上未正确启用 UPnP。该集成需要 UPnP 才能与您的 Sonos 设备通信。

#### 解决方法

要解决此问题，请在您的 Sonos 系统上启用 UPnP：

1. 在手机或平板电脑上打开 Sonos 应用。
2. 前往 **Account** > **Privacy and Security** > **UPnP**。
3. 启用 **UPnP** 设置。
4. 再次尝试设置集成。
