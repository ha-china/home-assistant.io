---
description: 有关如何将 Android TV Remote 集成到 Home Assistant 的说明。
ha_release: 2023.5
ha_domain: androidtv_remote
---

**Android TV Remote** {% term integration %} 允许你控制 Android TV 并启动应用。为此，Android TV 设备需要安装 [Android TV Remote Service](https://play.google.com/store/apps/details?id=com.google.android.tv.remote.service)，该服务已预装在大多数设备上（Fire TV 设备是明显的例外）。

有关如何开始使用 Android TV Remote 的快速介绍，请观看此视频：

<lite-youtube videoid="htbnf5YxAuw" videotitle="Android TV Remote Integration with Home Assistant"></lite-youtube>

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}
{% configuration_basic %}
配置应用列表:
  description: 在此处可以定义应用，其中键为应用 ID，值为将在 UI 中显示的应用名称和图标。
启用 IME:
  description: 启用此选项后，可以获取当前应用名称并发送文本作为键盘输入。对于显示 'Use keyboard on mobile device screen' 而不是屏幕键盘的设备，请禁用此选项。
{% endconfiguration_basic %}

## 媒体播放器

此 {% term integration %} 会添加一个具有基本播放和音量控制的 `media_player`。该媒体播放器提供音量信息以及 Android TV 上当前活动应用的显示名称。由于 API 限制，该集成不会显示播放状态。建议将此集成与 [Google Cast 集成](/home-assistant/integrations/cast/) 一起使用。可以使用 [Universal Media Player](/home-assistant/integrations/universal/) 集成将两个媒体播放器合并为一个。有关更多详细信息，请参阅[与 Google Cast 配合使用](#using-with-google-cast)部分。

使用 `media_player.play_media` {% term action %}，你可以通过 `Deep Links` 启动应用、切换频道和启动活动。仅支持 `app`、`url` 和 `channel` 媒体类型。

### 启动活动

启动应用或打开应用内特定屏幕最可靠的方式，是使用该应用支持的深层链接。

热门应用的深层链接示例：

| 应用 | 深层链接 |
| --- | --- |
| YouTube | `https://www.youtube.com` 或 `vnd.youtube://` 或 `vnd.youtube.launch://` |
| Netflix | `https://www.netflix.com/title/<title ID>?source=30` 或 `netflix://` |
| Prime Video | `https://app.primevideo.com` |
| Disney+ | `https://www.disneyplus.com` |
| Plex | `plex://` |
| Twitch | `twitch://home` `[home, stream, game, video, clip, search, browse, channel, user]` |

Netflix 应用仅在链接以 `?source=30` 结尾时才会打开特定标题。如果没有它，应用会打开，但会显示或继续播放上次观看的标题。标题 ID 是 netflix.com 上该标题地址中的数字。

示例：

```yaml
# Open a specific YouTube video:
action: media_player.play_media
data:
  media:
    media_content_type: url
    media_content_id: https://www.youtube.com/watch?v=dQw4w9WgXcQ
target:
  entity_id: media_player.living_room_tv
```

### 启动应用

如果应用没有深层链接，或者设备没有 Google Play Store，你可以尝试直接通过其应用 ID（包名）启动它。
该应用不需要存在于 Google Play Store 中。
如果它存在，你可以在该应用 Google Play Store 商品页面的 URL 中找到应用 ID。
例如，如果应用页面的 URL 是 `play.google.com/store/apps/details?id=com.example.app123`，则应用 ID 是 `com.example.app123`。
当你在设备上启动该应用时，应用 ID 也会显示在媒体播放器卡片中。

{% note %}
Google Play Store 的一项变更目前导致此方法对许多应用无法使用。如果通过应用 ID 启动不起作用，请改用[深层链接](#launching-activities)。
{% endnote %}

热门应用的应用 ID 示例：

| 应用 | 应用 ID |
| --- | --- |
| YouTube | `com.google.android.youtube.tv` |
| Netflix | `com.netflix.ninja` |
| Prime Video | `com.amazon.amazonvideo.livingroom` |
| Disney+ | `com.disney.disneyplus` |
| Plex | `com.plexapp.android` |
| Kodi | `org.xbmc.kodi` |
| Twitch | `tv.twitch.android.app` |

示例：

```yaml
# Launch the YouTube app
action: media_player.play_media
data:
  media:
    media_content_type: app
    media_content_id: com.google.android.youtube.tv
target:
  entity_id: media_player.living_room_tv
```

### 切换频道

你可以传入频道号来切换频道。频道号必须是整数。

示例：

```yaml
# Change channel to number 15:
action: media_player.play_media
data:
  media:
    media_content_type: channel
    media_content_id: 15
target:
  entity_id: media_player.living_room_tv
```

### 与 Google Cast 配合使用

Android TV Remote {% term integration %} 提供有关设备电源状态的信息，并让你能够控制播放。但是，它不提供有关当前正在播放内容的信息（媒体标题、时长、播放/暂停状态等）。反过来，[Google Cast](/home-assistant/integrations/cast/) 集成不提供有关设备电源状态的可靠信息（例如在 Android TV 主屏幕上），并且不允许你控制没有 [MediaSession](https://developer.android.com/reference/android/media/session/MediaSession) 支持的 Android 应用中的播放。但是，它可以显示受支持应用中正在播放内容的完整信息。为方便起见，你可以使用 [Universal Media Player](/home-assistant/integrations/universal/) 集成将两个媒体播放器合并为一个。Universal Media Player 会自动选择合适的活动媒体播放器实体。

{% details "Example YAML configuration" %}

将 `media_player.living_room_tv_remote` 替换为你的 Android TV Remote 媒体播放器实体 ID。
将 `media_player.living_room_tv_cast` 替换为你的 Google Cast 媒体播放器实体 ID。

```yaml
media_player:
  - platform: universal
    name: living_room_tv
    unique_id: living_room_tv
    device_class: tv
    children:
      - media_player.living_room_tv_remote
      - media_player.living_room_tv_cast
    browse_media_entity: media_player.living_room_tv_cast
    commands:
      turn_off:
        action: media_player.turn_off
        data:
          entity_id: media_player.living_room_tv_remote
      turn_on:
        action: media_player.turn_on
        data:
          entity_id: media_player.living_room_tv_remote
      volume_up:
        action: media_player.volume_up
        data:
          entity_id: media_player.living_room_tv_remote
      volume_down:
        action: media_player.volume_down
        data:
          entity_id: media_player.living_room_tv_remote
```

{% enddetails %}

## 遥控器

遥控器允许你通过 `remote.send_command` 动作向 Android TV 设备发送按键命令和文本输入。
该实体具有 `current_activity` 属性，用于显示 Android TV 上当前的前台应用。
你可以将[深层链接](#launching-activities)，或此 `current_activity` 中显示的应用 ID，作为 `remote.turn_on` 动作中的 `activity` 传入，以启动该应用。
由于 Google Play Store 的一项变更，目前通过应用 ID 启动对许多应用并不可靠，因此如果有深层链接，请使用深层链接。

{% details "List of the most common commands" %}

导航：
- DPAD_UP
- DPAD_DOWN
- DPAD_LEFT
- DPAD_RIGHT
- DPAD_CENTER
- BUTTON_A
- BUTTON_B
- BUTTON_X
- BUTTON_Y
- BACK

音量控制：
- VOLUME_DOWN
- VOLUME_UP
- VOLUME_MUTE
- MUTE

媒体控制：
- MEDIA_PLAY_PAUSE
- MEDIA_PLAY
- MEDIA_PAUSE
- MEDIA_NEXT
- MEDIA_PREVIOUS
- MEDIA_STOP
- MEDIA_RECORD
- MEDIA_REWIND
- MEDIA_FAST_FORWARD

电视控制：
- 0
- 1
- 2
- 3
- 4
- 5
- 6
- 7
- 8
- 9
- DEL
- ENTER
- CHANNEL_UP
- CHANNEL_DOWN
- F1
- F2
- F3
- F4
- F5
- F6
- F7
- F8
- F9
- F10
- F11
- F12
- TV
- PROG_RED
- PROG_GREEN
- PROG_YELLOW
- PROG_BLUE

其他：
- BUTTON_MODE
- EXPLORER
- MENU
- HOME
- INFO
- GUIDE
- TV_TELETEXT
- CAPTIONS
- DVR
- MEDIA_AUDIO_TRACK
- SETTINGS
- SEARCH
- ASSIST
- POWER

{% enddetails %}

### 发送按键命令

命令是否起作用取决于你的 Android TV 设备、其固件以及前台应用。某些设备会重新映射或忽略特定按键，因此像 `GUIDE` 或 `MENU` 这样的命令可能不起作用，或触发与你预期不同的动作。命令会按原样发送到你的设备，因此 Home Assistant 无法改变设备对命令的响应方式。

将上述列表中的任意常见命令作为 `command` 传入 `remote.send_command` 动作。

```yaml
# Open the currently selected item on the Android TV
action: remote.send_command
data:
  command: DPAD_CENTER
target:
  entity_id: remote.living_room_tv
```

要触发按键的长按行为，请以秒为单位提供 `hold_secs`。支持小数秒，例如 `0.5` 表示半秒。该集成会按下按键，等待指定时长，然后将其作为单次原子调用释放。

```yaml
# Long press on the currently selected item on the Android TV
action: remote.send_command
data:
  command: DPAD_CENTER
  hold_secs: 0.5
target:
  entity_id: remote.living_room_tv
```

### 将按下和松开作为单独事件发送

当按钮、控制器或前端卡片已经发出单独的按下和松开事件时，你可以通过在命令前添加方向前缀，将每个事件作为单独的服务调用转发给电视。每次调用只发送一个事件，因此松开事件会在源事件触发时触发，而不是在固定的 `hold_secs` 计时器结束时触发。

可接受的前缀为 `start_long:`（按下）、`end_long:`（松开）和 `short:`（默认）。前缀不区分大小写。不带前缀的普通命令仍会发送短按。当同时提供前缀和 `hold_secs` 时，`hold_secs` 优先。

```yaml
# Press down on DPAD_DOWN. Returns immediately, the key stays "held".
action: remote.send_command
data:
  command: "start_long:DPAD_DOWN"
target:
  entity_id: remote.living_room_tv
```

```yaml
# Release DPAD_DOWN. Sent later, when the user lets go.
action: remote.send_command
data:
  command: "end_long:DPAD_DOWN"
target:
  entity_id: remote.living_room_tv
```

### 发送文本输入

要将文本作为键盘输入发送，请在 `command` 的值前加上 `text:`。前缀之后的文本会发送到 Android TV 上当前聚焦的任意输入框。

```yaml
# Send "Never Gonna Give You Up" as keyboard input text to the selected input field
action: remote.send_command
data:
  command: text:Never Gonna Give You Up
target:
  entity_id: remote.living_room_tv
```

### 启动应用和活动

使用带有 `activity` 字段的 `remote.turn_on` 来启动应用或打开特定深层链接。该值可以是应用 ID（请参阅[启动应用](#launching-apps)部分）、URL 或目标应用支持的 scheme。

```yaml
# Launch YouTube
action: remote.turn_on
data:
  activity: https://www.youtube.com
target:
  entity_id: remote.living_room_tv
```

```yaml
# Open a specific YouTube video
action: remote.turn_on
data:
  activity: https://www.youtube.com/watch?v=dQw4w9WgXcQ
target:
  entity_id: remote.living_room_tv
```

### 仪表盘示例

你必须在 Lovelace 中手动创建按钮，以向 Android TV 设备发送命令或在设备上启动应用。

下面是一个可供入门的示例。许多按钮支持长按。

![Android TV Remote 示例截图](/home-assistant/images/integrations/androidtv_remote/lovelace_example.png)

{% details "YAML Lovelace example" %}

添加一个 Manual 卡片，并使用以下代码。
将所有 `living_room_tv` 实例替换为你的实体 ID。
 - 要使用 `replace all` 功能，请在代码编辑器中按 `ctrl+F`（或在 Mac 上按 `command+F`）。

```yaml
type: vertical-stack
cards:
  - type: entities
    entities:
      - entity: remote.living_room_tv
  - square: true
    columns: 3
    type: grid
    cards:
      - type: button
        show_icon: false
        tap_action:
          action: none
        hold_action:
          action: none
      - type: button
        icon: mdi:arrow-up-bold
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: DPAD_UP
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        show_icon: false
        tap_action:
          action: none
        hold_action:
          action: none
      - type: button
        icon: mdi:arrow-left-bold
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: DPAD_LEFT
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        icon: mdi:circle
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: DPAD_CENTER
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: DPAD_CENTER
            hold_secs: 0.5
          target:
            entity_id: remote.living_room_tv
      - type: button
        icon: mdi:arrow-right-bold
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: DPAD_RIGHT
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        icon: mdi:arrow-left
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: BACK
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: BACK
            hold_secs: 0.5
          target:
            entity_id: remote.living_room_tv
      - type: button
        icon: mdi:arrow-down-bold
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: DPAD_DOWN
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        icon: mdi:home-outline
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: HOME
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: HOME
            hold_secs: 0.5
          target:
            entity_id: remote.living_room_tv
  - square: false
    columns: 3
    type: grid
    cards:
      - type: button
        icon: mdi:skip-previous
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MEDIA_PREVIOUS
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MEDIA_REWIND
          target:
            entity_id: remote.living_room_tv
      - type: button
        icon: mdi:play-pause
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MEDIA_PLAY_PAUSE
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MEDIA_STOP
          target:
            entity_id: remote.living_room_tv
      - type: button
        icon: mdi:skip-next
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MEDIA_NEXT
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MEDIA_FAST_FORWARD
          target:
            entity_id: remote.living_room_tv
      - type: button
        icon: mdi:volume-off
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: MUTE
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        icon: mdi:volume-medium
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: VOLUME_DOWN
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        icon: mdi:volume-high
        tap_action:
          action: perform-action
          perform_action: remote.send_command
          data:
            command: VOLUME_UP
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
  - square: false
    columns: 4
    type: grid
    cards:
      - type: button
        icon: mdi:youtube
        tap_action:
          action: perform-action
          perform_action: remote.turn_on
          data:
            activity: https://www.youtube.com
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: button
        icon: mdi:netflix
        tap_action:
          action: perform-action
          perform_action: remote.turn_on
          data:
            activity: netflix://
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: picture
        image: >-
          https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Amazon_Prime_Video_logo.svg/450px-Amazon_Prime_Video_logo.svg.png
        tap_action:
          action: perform-action
          perform_action: remote.turn_on
          data:
            activity: https://app.primevideo.com
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
      - type: picture
        image: >-
          https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Disney%2B_logo.svg/440px-Disney%2B_logo.svg.png
        tap_action:
          action: perform-action
          perform_action: remote.turn_on
          data:
            activity: https://www.disneyplus.com
          target:
            entity_id: remote.living_room_tv
        hold_action:
          action: none
  - type: entity
    entity: remote.living_room_tv
    attribute: current_activity
  - type: media-control
    entity: media_player.living_room_tv
```

{% enddetails %}


## 限制和已知问题

- 由于 Google Play Store 的一项变更，目前通过应用 ID（而不是深层链接）启动应用对许多应用不起作用。如果有可用的[深层链接](#launching-activities)，请改用它。
- 该集成不适用于 Fire TV 设备，因为它们缺少 [Android TV Remote Service](https://play.google.com/store/apps/details?id=com.google.android.tv.remote.service)。尝试侧载该服务尚未成功。
- 如果你无法使用 Google TV 移动应用或 Google Home 移动应用向设备发送命令，那么你也无法使用此集成发送命令。
- 命令在 Netflix 上不起作用。从 Google TV 移动应用或 Google Home 移动应用发送也不起作用。
- 某些设备（例如 Xiaomi）在关闭后会变为不可用，并且无法通过此集成开启。
- 某些设备（例如 TCL）在关闭后会变为不可用，除非你激活 **无屏幕服务**。要激活它，请转到 **设置** > **系统** > **电源和能源** > **无屏幕服务**，然后激活它。
- 某些设备每 15 秒会出现一次断开连接。通常通过在集成初始设置后重启 Android TV 设备来解决。
- 如果你无法连接到 Android TV 设备，或反复被要求重新配对，请尝试强制停止 Android TV Remote Service 并清除其存储。在 Android TV 设备上，转到 **设置** > **应用** > **显示系统应用**。然后选择 **Android TV Remote Service** > **存储** > **清除存储**。你将需要重启 Home Assistant，以重新开始与 Android TV 配对。
- 电视制造商启用的某些屏幕键盘不支持虚拟键盘和屏幕键盘同时使用。每当选择文本字段时（例如“搜索”），都会出现这种情况：会持续显示 **在移动设备上使用键盘**，从而阻止你打开屏幕键盘进行输入。可以通过以下方式解决：禁用第三方键盘并使用默认的 Gboard 键盘，或在集成的 **配置** 页面中取消选择 **启用 IME**。
- 如果你无法开启 Nvidia Shield 设备，请转到 **设置** > **遥控器与配件** > **简化唤醒按钮**，并禁用以下选项：**SHIELD 2019 Remote：仅通过电源和 Netflix 按钮唤醒** 和 **Controllers：仅通过 NVIDIA 或徽标按钮唤醒**。


## 数据更新

Android TV 设备会将数据直接推送到 Home Assistant，从而能够立即更新设备状态变化，例如电源状态、音量和当前活动应用。但由于 Android TV Remote API 不提供播放状态，媒体播放器实体的播放状态是假定的。


## 移除集成

{% include integrations/remove_device_service.md %}
