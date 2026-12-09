---
description: 有关如何在 Home Assistant 中设置文本转语音（TTS）的说明。
ha_release: 0.35
ha_domain: tts
related:
  - url: https://www.home-assistant.io/integrations/#text-to-speech
    title: 使用 TTS 集成的集成列表
  - url: https://www.nabucasa.com/config/tts/
    title: TTS with Home Assistant Link
  - url: https://www.home-assistant.io/integrations/google_translate/
    title: Google Translate TTS
  - url: https://www.home-assistant.io/integrations/microsoft/
    title: Microsoft TTS
  - url: https://www.home-assistant.io/voice_control/
    title: Home Assistant Assist
---

文本转语音（TTS）使 Home Assistant 能够对您说话。

{% include integrations/building_block_integration.md %}

查看所有使用此构建模块的 [TTS 集成](/home-assistant/integrations/#text-to-speech)，了解在自动化中使用它的方法。如果您正在使用 Home Assistant 语音助手 [Assist](/home-assistant/voice_control/)，它在回复您时会使用 TTS。另一种使用 TTS 的方式是使用 [TTS with Home Assistant Link](https://www.nabucasa.com/config/tts/)。

## 文本转语音状态

文本转语音{% term entity %}的{% term state %}是一个时间戳，显示上次使用文本转语音的日期和时间。Home Assistant 以 UTC 格式存储该时间戳，例如 `2026-01-01T12:00:00.123456+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可能具有以下状态。每一项显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/actions.md %}

## 缓存

集成缓存可以通过 `speak` 或 `say` 动作中的 `cache` 选项进行控制，将其设置为 `True` 以启用（默认），或设置为 `False` 以禁用。长期缓存将位于文件系统上。用于快速响应媒体播放器的内存缓存会在短时间后自动清理。

## 首选音频设置

每个 TTS 平台生成的音频采样格式各不相同，并不总是与所有媒体播放器兼容。TTS 集成构建模块支持通过 `speak` 或 `say` 动作的 `options` 选项来配置首选目标音频格式。

当目标实体平台不支持其中一个或全部指定的首选音频格式设置时，TTS 集成构建模块会使用 [FFmpeg 集成](/home-assistant/integrations/ffmpeg)来执行音频转码（有关任何支持的设置及其相关支持值，请参阅具体平台文档）。

可用的首选音频设置（均为可选）包括：

- `preferred_format`：设置音频格式。当目标实体平台不支持时，该值为文件扩展名，例如 `wav`、`mp3` 或 `ogg`，取自 FFmpeg 工具支持的输出文件格式。
- `preferred_sample_rate`：设置采样率。当目标实体平台不支持时，该值为以 Hz 为单位的数字，取自 FFmpeg 工具 `-ar` 参数支持的值。
- `preferred_sample_channels`：设置音频通道数。当目标实体平台不支持时，该值为数字，取自 FFmpeg 工具 `-ac` 参数支持的值。
- `preferred_sample_bytes`：设置音频位采样。当目标实体平台不支持时，只能设置为 `2` 以使用 16 位音频采样（任何其他值都会被忽略）。
- `preferred_bitrate`：以 kbps 为单位设置音频比特率（数字），例如 `48`。此设置仅适用于 MP3 输出。默认情况下，Home Assistant 以可变比特率编码 MP3 音频。如果设置了此选项，Home Assistant 将以恒定比特率编码音频，某些硬件解码器需要这种方式。

生成 22050Hz MP3 音频的示例：

```yaml
action: tts.speak
target:
  entity_id: tts.example
data:
  media_player_entity_id: media_player.kitchen
  message: "May the force be with you."
  options:
    preferred_format: mp3
    preferred_sample_rate: 22050
```

## REST API

### POST `/api/tts_get_url`

返回生成的 TTS 文件的 URL。`engine_id`（即实体 ID）或 `platform` 参数与 `message` 一起为必填项。还支持附加参数 `cache`、`language` 和 `options`，作为 JSON 属性，如 `speak` 动作中所述。

```json
{
  "engine_id": "tts.amazon_polly",
  "message": "I am speaking now"
}
```

如果文件已生成，返回码为 200。消息正文将包含一个带有 URL 的 JSON 对象。

```json
{
  "path": "/api/tts_proxy/265944c108cbb00b2a621be5930513e03a0bb2cd_en_-_tts.demo.mp3",
  "url": "http://127.0.0.1:8123/api/tts_proxy/265944c108cbb00b2a621be5930513e03a0bb2cd_en_-_tts.demo.mp3"
}
```

`curl` 命令示例：

```bash
$ curl -X POST -H "Authorization: Bearer <ACCESS TOKEN>" \
       -H "Content-Type: application/json" \
       -d '{"message": "I am speaking now", "engine_id": "amazon_polly"}' \
       http://localhost:8123/api/tts_get_url
```

## 故障排除

{% important %}
播放 TTS 媒体时会优先使用本地 Home Assistant URL，可以通过导航到 **{% my network title="Settings > System > Network" %}** 进行配置。
强烈建议将本地 Home Assistant URL 设置为自动，在这种情况下，生成的 URL 将为 `http://<local_ip>:<local_port>`。
{% endimportant %}

以下部分介绍媒体设备遇到的一些问题。

### 自签名证书

当您的 Home Assistant 实例配置为通过 SSL 访问，并且您在内部 URL 上使用自签名证书时，会出现此问题。

`tts` 动作会向媒体设备发送一个 `https://` URL，设备会检查证书并拒绝它，因此不会播放您的文件。如果您能让设备接受您的证书，它就会播放该文件。然而，许多媒体设备不允许更改设置以接受自签名证书。最终，您的选择可能是以 `http://` 而不是 `https://` 向本地设备提供文件。

### Google cast 设备

Google cast 设备（如 Google Home 或 Chromecast）要求媒体 URL 中的主机可以通过 Google 的公共 DNS 服务器解析，并且如果 URL 指定了 `https` 协议，则证书必须有效且不是自签名的。

这些要求会带来以下问题，如果本地 Home Assistant URL 不是 `http://<local_ip>:<local_port>`，所有这些问题都会造成麻烦：

- 它们[拒绝自签名证书](#self-signed-certificates)。

- 它们使用 Google 的公共 DNS 服务器解析名称，而不是通过 DHCP 提供的 DNS 服务器。此外，它们不会通过 mDNS 解析本地名称。这意味着它们无法使用包含通过本地命名方式建立的主机名的 URL。假设您的 Home Assistant 实例运行在一台本地以 `ha`（通过本地 DNS）和 `homeassistant.local`（通过 mDNS）为人所知的机器上。本地网络上的所有机器都可以通过 `ha` 或 `homeassistant.local` 访问它。然而，无论您如何尝试，您的 cast 设备都无法从您的 `ha` 机器下载媒体文件。这是因为您的 cast 设备忽略了您的本地命名设置。在此示例中，`say` 动作会创建一个类似 `http://ha/path/to/media.mp3` 的 URL（如果您使用 SSL 则为 `https://...`）。如果您_没有_使用 SSL，那么设置一个包含服务器 IP 地址的内部 URL 可以解决此问题。通过使用 IP 地址，cast 设备无需解析主机名。

- 如果您使用 SSL（例如 `https://yourhost.example.org/...`），那么您_必须_使用证书中的主机名（例如 `external_url: https://yourhost.example.org`）。您不能使用 IP 地址，因为证书对 IP 地址无效，cast 设备将拒绝连接。

克服这些障碍的推荐方法是不手动配置本地 Home Assistant URL。

### 音频部分播放、损坏或无音频

当音频格式未得到完全支持时，某些媒体播放器可能只能播放部分音频、播放损坏的音频或完全没有音频。在这种情况下，需要使用[首选音频设置](#preferred-audio-settings)选项尝试不同的音频格式、通道、采样率和位数的组合。

例如，某些 Google Cast 设备在音频采样率为 22050Hz 时会跳过开头的音频部分，要解决此问题，需要将 `options` 选项中的 `preferred_sample_rate` 设置为 `44100`。

某些设备还会拒绝可变比特率的 MP3 音频，完全不播放任何内容。要解决此问题，请在 `options` 选项中设置 `preferred_bitrate`，例如设置为 `48`。Home Assistant 随后会以恒定比特率编码音频，这些解码器可以接受。
