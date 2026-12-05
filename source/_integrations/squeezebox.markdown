---
description: 将 Squeezebox 播放器和 Lyrion Music Server（LMS）集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: squeezebox
---

**Squeezebox** {% term integration %} 允许您控制来自 [Lyrion Music Server](https://lyrion.org/)（LMS）生态系统的音乐播放器。Lyrion Music Server 之前名为 [Logitech Media Server](https://en.wikipedia.org/wiki/Squeezebox_%28network_music_player%29)。

此集成连接到现有的 <abbr title="Lyrion Music Server">LMS</abbr> 服务器，并提供媒体播放器和用于监控服务器状态的传感器。

可以通过此集成控制的 Squeezebox 音乐播放器生态系统包括来自 Logitech 的[硬件音频播放器](https://lms-community.github.io/players-and-controllers/hardware-comparison/)，例如 [Squeezebox 3rd Generation](https://lyrion.org/players-and-controllers/squeezebox-classic/)、[Squeezebox Boom](https://lyrion.org/players-and-controllers/squeezebox-boom/)、[Squeezebox Receiver](https://lyrion.org/players-and-controllers/squeezebox-receiver/)、[Transporter](https://lyrion.org/players-and-controllers/transporter/)、[Squeezebox2](https://lyrion.org/players-and-controllers/squeezebox2/)、[Squeezebox](https://lyrion.org/players-and-controllers/squeezebox1/) 和 [SLIMP3](https://lyrion.org/players-and-controllers/SLIMP3/)，以及许多软件模拟器，如 [Squeezelite](https://sourceforge.net/projects/lmsclients/files/squeezelite/)、[SqueezeSlave](https://sourceforge.net/projects/lmsclients/files/squeezeslave/)、[SoftSqueeze](https://sourceforge.net/projects/lmsclients/files/softsqueeze/) 和 [SqueezePlay](https://sourceforge.net/projects/lmsclients/files/squeezeplay/)。

## 支持的设备

此集成支持任何兼容 Squeezebox 的[硬件或软件播放器](https://lyrion.org/players-and-controllers/)，同时支持 Lyrion Music Server 和 Logitech Media Server。

## 前提条件

1. 一个或多个兼容 Squeezebox 的[硬件或软件播放器](https://lyrion.org/players-and-controllers/)。
2. 一个或多个 [Lyrion Music Server 或 Logitech Media Server（LMS）](https://lyrion.org/getting-started)，并且 Squeezebox 播放器已连接到这些服务器。

{% include integrations/config_flow.md %}

{% note %}
集成的一个配置条目会将连接到一台 LMS 的所有 Squeezebox 设备添加到 Home Assistant。
{% endnote %}

当无法发现 LMS 时，可以手动配置。

{% configuration_basic %}
Host:
  description: "您的 LMS 的主机名或 IP 地址（例如 \"192.168.1.2\"）。"
Port:
  description: "此集成使用 Lyrion Music Server（LMS）的 Web 界面来发送命令。Web 界面的默认端口是 9000。它与您通过 Web 浏览器访问 LMS 时使用的端口相同。"
Username:
  description: "如果您在 LMS 的高级安全设置中选择了 \"Password Protection\"，请在此处输入您的用户名。"
Password:
  description: "如果您在 LMS 的高级安全设置中选择了 \"Password Protection\"，请在此处输入您的密码。"
Connect over HTTPS:
  description: "此集成现在支持位于 HTTPS 反向代理后面的 Lyrion Music Server。请注意，Lyrion Music Server 原生仅支持 HTTP 流量。除非您已配置反向代理，否则请不要选择 \"Connect over HTTPS\" 选项。如果您已配置反向代理，请记得更新端口号。"
{% endconfiguration_basic %}


具有两个数字输入的 Logitech Transporter 可以通过脚本激活。以下示例将打开 Transporter 并激活 toslink 输入接口：

```yaml
# Turn on Transporter and activate toslink interface
transporter_toslink:
  sequence:
    - action: homeassistant.turn_on
      target:
        entity_id: media_player.transporter
    - action: media_player.play_media
      target:
        entity_id: media_player.transporter
      data:
        media_content_id: 'source:toslink'
        media_content_type: 'music'
```

{% include integrations/option_flow.md %}

{% configuration_basic %}  
Browse limit:  
 description: 浏览媒体或播放列表时要包含的最大条目数。
Volume step:  
 description: 调高或调低音量时的音量调整幅度。  
{% endconfiguration_basic %}

## Announce

Squeezebox 媒体播放器实体支持 `media_player.play_media` 动作中的 "announce" 参数。当以 announce:true 播放媒体时，媒体播放器的当前状态会被保存，然后播放该媒体，播放完成后恢复原始状态。例如，如果媒体播放器正在播放曲目，播报结束后，曲目将从被播报暂停的位置继续播放。如果媒体播放器原本处于关闭状态，播报播放完毕后会再次关闭。

### 额外键

以下额外键可用于修改播报行为：

| 数据属性           | 可选 | 描述                                                                                                                                                              |
| ------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `announce_volume`  | 是      | 指定播报播放时的音量。该值必须介于 0 和 1 之间，其中 0.1 表示播放器音量的 10%，0.2 表示 20%，依此类推。 |
| `announce_timeout` | 是      | 指定播报的最大时长（秒），超过该时长后将恢复原始媒体。                                                                |

这些额外键是可选的。如果未指定 announce_volume，播报将以播放器当前音量播放。如果未指定 announce_timeout，播报将播放至结束。

### 示例

播放本地文件作为播报：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.squeezebox
data:
  media_content_type: music
  media_content_id: media-source://media_source/local/doorbell.mp3
  announce: true
```

播放本地文件作为播报，音量为 20，超时为 60 秒：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.squeezebox
data:
  media_content_type: music
  media_content_id: media-source://media_source/local/doorbell.mp3
  announce: true
  extra:
    announce_volume: 0.2
    announce_timeout: 60
```

### 播报与文本转语音（TTS）

使用 "Text-to-speech (TTS): Speak" 动作时，Home Assistant 会自动将 announce 参数设置为 true，并使用播报功能，例如暂停当前播放。

但是，"Text-to-speech (TTS): Speak" 动作不支持上述额外键。如果您希望在 TTS 中使用 announce_volume 和/或 announce_timeout，需要使用 media-source://tts/(tts_provider) 来构造 media_content_id，如下所示。

#### 示例

使用文本转语音（TTS）动作播放播报

```yaml
action: tts.speak
data:
  media_player_entity_id: media_player.squeezebox
  message: There's someone at the door
  cache: false
target:
  entity_id: tts.google_translate_en_co_uk
```

使用 TTS media-source 播放播报，并带有 announce_volume 和 announce_timeout

```yaml
action: media_player.play_media
target:
  entity_id: media_player.squeezebox
data:
  media_content_type: music
  media_content_id: media-source://tts/tts.google_translate_en_co_uk?message="There's someone at the door"
  announce: true
  extra:
    announce_volume: 0.2
    announce_timeout: 60
```

## 支持的功能

此集成提供以下功能：

### 开关

- **Alarm**：启用预定的闹钟响铃。闹钟还必须在关联的播放器上启用才能响铃，可以使用 Alarms Enabled 开关，或直接在该播放器的 Lyrion Music Server 上启用。
- **Alarms Enabled**：允许播放器响铃闹钟。禁用后将阻止该播放器上的所有闹钟响铃，无论单个闹钟是否已启用。

### 二元传感器

- **Alarm active**
  - **描述**：Squeezebox 播放器上的某个闹钟当前正在响铃。 

- **Alarm snoozed**
  - **描述**：Squeezebox 播放器上的某个闹钟当前处于活动状态但已被贪睡。在这种情况下，"Alarm active" 二元传感器将处于 OFF 状态。
  
- **Alarm upcoming**
  - **描述**：Squeezebox 播放器在接下来的 24 小时内有预定的闹钟。

- **Library rescan**
  - **描述**：音乐库当前正在被 LMS 扫描（根据扫描类型，某些内容可能不可用）。

- **Needs restart**
  - **描述**：服务器服务需要重启（通常这是应用更新所必需的）。

### 按钮

- **Preset 1 ... Preset 6**
  - **描述**：播放 Squeezebox 上 Preset 1 至 Preset 6 中存储的媒体。

- **Brightness up, Brightness down**
  - **描述**：调节 Logitech Squeezebox 播放器的亮度
  - **适用于**：带内置屏幕的 Logitech 硬件播放器，例如 Radio 和 Boom。
  
- **Bass up, Bass down**
  - **描述**：调节 Logitech Squeezebox 播放器（如 Radio 和 Boom）的低音。
  - **适用于**：Logitech 硬件播放器，例如 Radio、Duet 和 Boom。

- **Treble up, Treble down**
  - **描述**：调节 Logitech Squeezebox 播放器（如 Radio 和 Boom）的高音。
  - **适用于**：Logitech 硬件播放器，例如 Radio、Duet 和 Boom。

### 传感器

- **Last scan**
  - **描述**：上次媒体库扫描的日期。

- **Next alarm**
  - **描述**：播放器下一个已启用闹钟的时间戳。

- **Player count**
  - **描述**：服务上的播放器数量。

- **Player count off service**
  - **描述**：不在此服务上的播放器数量。

- **Total albums**
  - **描述**：服务上当前可用的专辑总数。

- **Total artists**
  - **描述**：服务上当前可用的艺术家总数。

- **Total duration**
  - **描述**：服务中所有曲目的总时长（HHHH:MM:SS）。

- **Total genres**
  - **描述**：当前服务中使用的流派总数。

- **Total songs**
  - **描述**：服务中当前的音乐文件总数。

### 更新

当 LMS 上有 LMS 版本或已安装插件的更新可用时，此集成会通知您。

  - **Lyrion Music Server**：服务器软件有可用更新。
  - **Updated plugins**：插件有可用更新。可以通过选择 "Read release announcement" 链接查看更新列表。在 LMS 的 Manage Plugins 设置页面上，可以选择 "Update plugins automatically" 选项。如果选择了此选项，插件将由 LMS 自动下载，并在下次重启 LMS 时安装。对于某些 LMS 安装类型，可以通过选择 **Update** 按钮来重启 LMS。请留出足够的时间让 LMS 重启，因为它会短暂不可用。

{% include integrations/actions.md %}

## 数据更新

此集成使用 {% term polling %} 从 Lyrion Music Server（LMS）接收更新。它使用 LMS 的 Web 界面来发送命令。Web 界面的默认端口是 9000。它与您通过 Web 浏览器访问 LMS 时使用的端口相同。

## 已知限制

此集成使用的 LMS API 目前不提供覆盖或控制淡入和交叉淡入淡出设置的功能。这意味着如果您在播放器的音频设置中启用了 **Play or Resume fade-in duration**，此淡入效果将应用于播放的任何播报。这可能导致播报的开头在淡入时被错过。因此，如果您使用播报功能，应考虑设置较短的 **Play or Resume fade-in duration**，或者最好禁用此功能。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
