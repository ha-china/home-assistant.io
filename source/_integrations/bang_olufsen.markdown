---
description: 将 Bang & Olufsen 设备集成到 Home Assistant 的说明。
ha_release: 2024.2
ha_domain: bang_olufsen
---

**Bang & Olufsen** {% term integration %} 集成可通过 Home Assistant 控制某些 [Bang & Olufsen](https://www.bang-olufsen.com/) 设备的部分功能。

## 兼容设备

经过测试且_应该_能正常工作的设备包括：

- [Beoconnect Core](https://www.bang-olufsen.com/en/dk/accessories/beoconnect-core)
- [Beolab 8](https://www.bang-olufsen.com/en/dk/speakers/beolab-8)
- [Beolab 28](https://www.bang-olufsen.com/en/dk/speakers/beolab-28)
- [Beosound 2 3rd gen](https://www.bang-olufsen.com/en/dk/speakers/beosound-2)
- [Beosound A5](https://www.bang-olufsen.com/en/dk/speakers/beosound-a5)
- [Beosound A9 5th gen](https://www.bang-olufsen.com/en/dk/speakers/beosound-a9)
- [Beosound Balance](https://www.bang-olufsen.com/en/dk/speakers/beosound-balance)
- [Beosound Emerge](https://www.bang-olufsen.com/en/dk/speakers/beosound-emerge)
- [Beosound Level](https://www.bang-olufsen.com/en/dk/speakers/beosound-level)
- [Beosound Premiere](https://www.bang-olufsen.com/en/dk/soundbars/beosound-premiere)
- [Beosound Theatre](https://www.bang-olufsen.com/en/dk/soundbars/beosound-theatre)
- [Beoremote One](https://www.bang-olufsen.com/en/dk/accessories/beoremote-one)（通过已配对的设备）

以及任何其他基于 [Mozart](https://support.bang-olufsen.com/hc/en-us/articles/24766979863441-Which-platform-is-my-Connected-Audio-product-based-on) 的产品。这意味着所有 2020 年之后发布的 [Connected Speakers](https://www.bang-olufsen.com/en/dk/story/connected-speakers)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP Address:
  description: 设备的 IP 地址。可以在 [Bang & Olufsen 应用](https://www.bang-olufsen.com/en/dk/story/apps)中导航到该设备并选择 `Settings` → `About` → `IP address` 找到。
Device model:
  description: Bang & Olufsen 设备的型号名称。用于确定设备的部分功能。如果设备尚未在列表中，请选择与您的产品类似的产品。
{% endconfiguration_basic %}

## 数据更新

**Bang & Olufsen** 集成使用 [Mozart API](https://bang-olufsen.github.io/mozart-open-api)，这是一个本地 REST API，带有 WebSocket 通知通道，可即时获取媒体元数据、播放进度和音量等状态信息。唯一的例外是重复播放和随机播放控件每 30 秒轮询一次。

## 支持的功能

目前，每添加一台物理设备，都会创建一个设备，其中包含一个 `media_player` 实体，以及（如果可用）`event` 实体。

### 媒体播放器

通过媒体播放器实体可以使用多项功能：

- 查看当前元数据、进度、音量等。
- 控制下一个/上一个、播放/暂停、随机/重复设置、音量、声音模式、音频和视频源等。
- 通过[媒体播放器播放媒体动作](#playing-media)播放各种媒体。
- 通过 [Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 控制多房间音频：
  - 使用 Home Assistant 的 media_player 分组进行控制。
  - 通过媒体播放器属性监控当前的 [Beolink 状态](#beolink)。
  - 已定义专用的 [Beolink 动作](#beolink-multiroom)以提供更多控制：
    - 连接或扩展到 Home Assistant 中不可用的 [ASE](https://support.bang-olufsen.com/hc/en-us/articles/24766979863441-Which-platform-is-my-Connected-Audio-product-based-on) 产品。
    - 将会话扩展到所有已发现的设备。
    - 连接到、扩展到或取消扩展设备。
    - 将所有已连接的 Beolink 设备设为待机。

### 事件

#### Mozart 设备控件

会为设备上每个可用的物理控件创建事件实体。这些控件通常有自己的行为，因此将它们用于自动化并不总是理想的选择。
可用的事件实体：

- Bluetooth（Beosound Premiere 上不可用）
- Microphone
- Next
- Play / Pause
- Favourite 1
- Favourite 2
- Favourite 3
- Favourite 4
- Previous
- Volume

所有这些事件实体都支持以下事件类型：

- 短按释放
- 长按
- 长按释放
- 超长按
- 超长按释放

##### 按钮差异

许多设备具有相同的按钮布局，但并非所有设备都如此。以下是差异：

- [Beoconnect Core](https://www.bang-olufsen.com/en/dk/accessories/beoconnect-core) 不支持设备控件。
- [Beosound A9 5th gen](https://www.bang-olufsen.com/en/dk/speakers/beosound-a9) 和 [Beosound Premiere](https://www.bang-olufsen.com/en/dk/soundbars/beosound-premiere) 没有 Bluetooth 或 Microphone 按钮
- [Beosound A5](https://www.bang-olufsen.com/en/dk/speakers/beosound-a5) 没有 Microphone 按钮

#### Beoremote One

每台通过其配对的 Mozart 设备配对的 Beoremote One 都会创建一个 Home Assistant 设备。会为遥控器上每个兼容的按键创建事件实体。这些事件实体[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

Beoremote One 设备在被检测到时会自动添加。

##### 触发事件

共有 4 种不同类型的按键事件：

- Control 功能
- Control 按键
- Light 功能
- Light 按键

在 `Control` 或 `Light` 高亮显示时按下 `Right` 按键即可访问功能，并可通过按下 `Select` 触发。

在 `Control` 或 `Light` 高亮显示时按下 `Select` 按键，然后按下其中一个兼容按键即可触发按键。也可以跳过 `Select` 按键，直接在所需子菜单高亮显示时按下其中一个兼容按键。

每个触发器都有两种不同的事件状态：

- key_press
- key_release

总计，每个遥控器共有 90 个不同的遥控按键事件实体。

##### 配置 Light 和 Control 功能

Beoremote One 上提供了多项功能。这些功能在 **Light** 子菜单中为 `function` 1-17，在 **Control** 子菜单中为 1-27。

默认情况下仅启用其中一部分功能。按照以下步骤更改 **Control** 和 **Light** 子菜单的设置：

- 向上按并选择当前已选配对设备的名称。这将显示已配对设备的列表。
- 选择 **Beovision**
- 导航到 **Settings** > **Advanced** > **Light menu** / **Control menu**。
  - 使用 **Show** 设置更改哪些功能可见。
  - 使用 **Rename** 设置重命名可见的功能。
  - 使用 **Move** 设置对可见的功能重新排序。

功能名称对 Mozart 设备不可用，因此请启用[调试日志](#diagnostics-and-troubleshooting)并触发功能，以查看哪些功能 ID 与遥控器上的哪些功能相关联。

### 传感器

#### Mozart 电池电量

带有内置电池的 Mozart 设备，例如 [Beosound A5](https://www.bang-olufsen.com/en/dk/speakers/beosound-a5) 和 [Beosound Level](https://www.bang-olufsen.com/en/dk/speakers/beosound-level)，将具有电池电量传感器。

#### Beoremote One 电池电量

任何已配对的 Beoremote One 遥控器都将具有关联的电池电量传感器。目前遥控器的电池电量报告不太准确，但仍然有用。

### 二进制传感器

#### Mozart 电池充电

带有内置电池的 Mozart 设备，例如 [Beosound A5](https://www.bang-olufsen.com/en/dk/speakers/beosound-a5) 和 [Beosound Level](https://www.bang-olufsen.com/en/dk/speakers/beosound-level)，具有电池充电二进制传感器。

## 限制

目前，Mozart 平台的某些功能无法通过[公开 API](https://github.com/bang-olufsen/mozart-open-api) 使用。有些功能以后可能会可用，但在那之前，可以使用 [Bang & Olufsen 应用](https://www.bang-olufsen.com/en/dk/story/apps)来配置这些设置和功能：

- 创建定时器和闹钟
- 获取详细的闹钟和定时器信息

以及更多以应用为中心的功能，例如：

- 创建预设
- 创建聆听位置
- 创建声音模式
- 创建立体声配对
- 调整特定声音设置
- 配对遥控器

### Beoremote One

多个遥控器可以配对到同一台 Mozart 设备，并且仍会创建为 Home Assistant 设备和事件实体。这些遥控器会触发相同的 WebSocket 通知，这意味着在遥控器 A 上按键也会触发遥控器 B 的关联事件实体。

这样做的好处是可以用遥控器 B 触发映射到遥控器 A 的自动化，但也意味着每台 Mozart 设备_仅_支持单个遥控器提供的 90 个事件实体。

{% include integrations/actions.md %}

## 播放媒体

Bang & Olufsen 集成在 `media_player.play_media` 动作中支持不同的播放类型：从 URL 播放、激活收藏、从本地文件播放、播放电台、激活 Deezer flow 以及 Deezer 播放列表、专辑和曲目，以及以叠加方式播放文件和文本转语音（TTS）。

### 播放示例

从 URL 播放 [DR P1](https://www.dr.dk/lyd/p1)：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: url
  media_content_id: http://live-icy.dr.dk/A/A03H.mp3
```

激活第一个收藏：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: favourite
  media_content_id: 1
```

播放本地文件：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_id: media-source://media_source/local/example.mp3
  media_content_type: music
```

播放电台：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_id: 1234567890123456
  media_content_type: radio
```

播放 Deezer flow。可选定义 Deezer 用户 ID：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: deezer
  media_content_id: flow
  extra:
    id: 1234567890
```

播放 Deezer 播放列表。可选定义播放列表的起始位置：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: deezer
  media_content_id: playlist:1234567890
  extra:
    start_from: 123
```

播放 Deezer 专辑。可选定义专辑的起始位置：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: deezer
  media_content_id: album:1234567890
  extra:
    start_from: 123
```

播放 Deezer 曲目：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: deezer
  media_content_id: 1234567890
```

播放 Tidal 播放列表。可选定义播放列表的起始位置：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: tidal
  media_content_id: playlist:01234567-89ab-cdfe-0123-456789abcdef
  extra:
    start_from: 123
```

播放 Tidal 专辑。可选定义专辑的起始位置：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: tidal
  media_content_id: album:123456789
  extra:
    start_from: 123
```

播放 Tidal 曲目：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: tidal
  media_content_id: 123456789
```

#### 叠加

中断当前正在播放的媒体以播放音频消息。

要使用 Bang & Olufsen Cloud TTS，请将 `overlay_tts` 用作 `media_content_type`，并在 `media_content_id` 字段中输入消息。
Bang & Olufsen Cloud TTS 消息每天限制为 100 条唯一消息，并缓存 24 小时。

可用的额外键：

- `overlay_absolute_volume`：为叠加指定绝对音量。
- `overlay_offset_volume`：指定要添加到当前音量级别的音量偏移量。
- `overlay_tts_language`：指定用于文本转语音的语言。使用 BCP 47 标准。默认值为 `en-us`。

##### 示例

以绝对音量叠加播放本地文件：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: music
  media_content_id: media-source://media_source/local/doorbell.mp3
  announce: true
  extra:
    overlay_absolute_volume: 60
```

以偏移音量播放 Bang & Olufsen Cloud TTS 消息（因为 TTS 消息可能音量较小）：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: overlay_tts
  media_content_id: This is a test
  announce: true
  extra:
    overlay_offset_volume: 10
```

以本地语言播放 Bang & Olufsen Cloud TTS 消息：

```yaml
action: media_player.play_media
target:
  entity_id: media_player.beosound_balance_12345678
data:
  media_content_type: overlay_tts
  media_content_id: Dette er en test
  announce: true
  extra:
    overlay_tts_language: da-dk
```

## Beolink 多房间

[Beolink](https://support.bang-olufsen.com/hc/en-us/articles/4411572883089-What-is-Beolink-Multiroom) 是 Bang & Olufsen 的多房间音频解决方案。此集成支持 Home Assistant 的 `media_player` 分组，但要充分受益于 Beolink（例如加入未添加到 Home Assistant 的旧设备），该集成提供了专用动作。

尝试运行无效的 Beolink 动作会导致 Home Assistant 错误，或设备发出可听见的错误提示。

## 自动化

从设备接收到的 WebSocket 通知会作为事件在 Home Assistant 中触发。可以通过监听 `bang_olufsen_websocket_event` 事件类型来接收这些事件，其中可以使用 `device_id` 或 `serial_number` 来区分设备。

### 获取 Deezer URI

要查找 Deezer 播放列表、专辑 URI 以及用于 Deezer flow 的用户 ID，需要访问 Deezer 网站。导航到某张专辑时，URL 类似于：<https://www.deezer.com/en/album/ALBUM_ID>，需要将其转换为：`album:ALBUM_ID`，播放列表也一样，其格式为：`playlist:PLAYLIST_ID`。

Deezer 用户 ID 可以在 <https://www.deezer.com/en/profile/USER_ID> 找到，方法是在网页浏览器中选择当前用户。

此外，当前播放曲目的 Deezer ID 可以在 `media_player` 实体的 `media_content_id` 属性中找到。

### 获取 Tidal URI

Tidal 播放列表、专辑 URI 和曲目 ID 可通过 Tidal 网站获取。导航到某张专辑时，URL 类似于 <https://listen.tidal.com/album/ALBUM_ID/>，需要将其转换为 `album:ALBUM_ID`。播放列表也一样，其格式为 `playlist:PLAYLIST_ID`。单个曲目可以通过分享曲目并选择 `Copy track link` 方式找到，这会生成一个格式为 <https://tidal.com/browse/track/TRACK_ID?u> 的链接，可以通过提取曲目 ID `TRACK_ID` 来播放。

此外，当前播放曲目的 Tidal ID 可以在 `media_player` 实体的 `media_content_id` 属性中找到。

### 获取 B&O 电台 ID

当前播放电台的电台 ID 可以在 `media_player` 实体的 `media_content_id` 属性中找到。

### Beolink

已发现的设备和处于活动 Beolink 体验中的设备可在 media_player 实体的属性中查看。设备由其友好名称和 JID 表示，JID 用于连接设备。

```yaml
beolink:
  self: The current device
  leader: Beolink leader (if available)
  listeners: Beolink listeners (if available)
  peers: Beolink peers (if available)
```

## 诊断与故障排除

**Bang & Olufsen** 集成支持 [Home Assistant 调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。
所有接收到的 WebSocket 事件都通过调试日志提供，诊断中提供以下内容：

- 配置条目
- Mozart 设备
  - WebSocket 连接状态
  - 媒体播放器状态
  - 按钮事件状态（如果可用）
  - 电池电量传感器（如果可用）
  - 电池充电二进制传感器（如果可用）
- Beoremote One 遥控器（如果可用）
  - 按键事件状态（如果可用）
  - 整体状态
  - 电池电量传感器（如果可用）

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
