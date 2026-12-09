---
description: 关于如何将 Apple TV 设备集成到 Home Assistant 的说明。
ha_release: 0.49
ha_domain: apple_tv
---

**Apple TV** {% term integration %} 集成允许您控制 Apple TV（任何一代）。

目前支持 Apple TV 设备中的以下实体（entity）：

- [媒体播放器](#media-player)
- [遥控器](#remote)
- [键盘](#keyboard) `binary_sensor` 和文本输入操作

{% include integrations/config_flow.md %}

If Home Assistant asks for a pairing PIN but none appears on your TV, see the [PIN troubleshooting steps](#when-adding-a-new-device-a-pin-code-is-requested-but-none-is-shown-on-the-screen).

## Media player

Apple TV 媒体播放器平台会为网络上发现的每台 Apple TV 创建一个媒体播放器实体。
该实体会显示当前运行的应用和播放控制。

### 启动应用

您可以使用 `media_player.select_source` 操作启动应用，也可以使用媒体浏览器中的“应用”文件夹。

使用 `media_player.play_media` 操作，您还可以使用 `Deep Links`（深层链接）在应用中启动特定内容。

一些热门应用的 `Deep Links` 示例：

| 应用      | URL                                                                   |
| --------- | --------------------------------------------------------------------- |
| YouTube   | youtube://watch/dQw4w9WgXcQ                                          |
| Netflix   | https://www.netflix.com/title/80234304                                |
| Disney+   | https://www.disneyplus.com/series/the-beatles-get-back/7DcWEeWVqrkE   |
| Apple TV+ | https://tv.apple.com/show/severance/umc.cmc.1srk2goyh2q2zdxcx605w8vtx |

查找有用的 `Deep Links` 最简单的方法是使用 iOS 或 macOS 版应用中的“分享”功能。分享面板通常会有“拷贝”或“拷贝链接”功能。对于有网页版的应用，从浏览器复制的链接通常也可以使用。如果开发者维护着独立的 iOS 和 tvOS 应用，此类链接可能无法使用。有关发现应用所支持链接的更多方法，请参阅
[pyatv 文档](https://pyatv.dev/development/apps/#app-deep-links)。

示例：

```yaml
# Open the Netflix app at a specific title
action: media_player.play_media
data:
  media_content_type: url
  media_content_id: https://www.netflix.com/title/80234304
target:
  entity_id: media_player.living_room_apple_tv
```

```yaml
# Open a specific YouTube video:
action: media_player.play_media
data:
  media_content_type: url
  media_content_id: youtube://watch/dQw4w9WgXcQ
target:
  entity_id: media_player.living_room_apple_tv
```

## 遥控器

Apple TV 遥控器平台会为 Home Assistant 实例中配置的每台 Apple TV 自动创建一个遥控器（Remote）实体。
这些实体允许您打开/关闭设备以及发送控制命令。

目前支持以下命令：

- `wakeup`
- `suspend`
- `home`
- `top_menu`
- `menu`
- `control_center`
- `turn_on`
- `turn_off`
- `select`
- `play`
- `pause`
- `up`
- `down`
- `left`
- `right`
- `volume_up`
- `volume_down`
- `previous`
- `next`
- `skip_backward`
- `skip_forward`

**注意：** 并非所有 Apple TV 版本都支持所有命令。

### 操作 `send_command`

| 服务数据<br>属性          | 可选 | 描述                                                                                                                          |
| ------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `entity_id`               | 否       | Apple TV 的 `entity_id`                                                                                                       |
| `command`                 | 否       | 要发送的命令或命令列表                                                                                                        |
| `num_repeats`             | 是       | 命令重复的次数                                                                                                                |
| `delay_secs`              | 是       | 两次发送之间的间隔（秒）<br> 这是一个 `float` 值，例如 1、1.2 等。                                                             |
| `hold_secs`               | 是       | 按住按钮的秒数。<br> 这是一个 `float` 值，但请使用 0 表示不按住，使用 1 表示按住按钮。                                          |

### 示例

创建一个脚本，根据应用图标在主屏幕上的固定位置来启动 Netflix 应用：

```yaml
lounge_appletv_netflix:
  alias: "Select Netflix"
  sequence:
    - action: remote.send_command
      target:
        entity_id: remote.lounge_appletv
      data:
        delay_secs: 1.5
        command:
          - top_menu
          - home
          - right
          - select
```

使用快捷操作菜单让 Apple TV 进入睡眠并关闭媒体播放器的脚本：

```yaml
apple_tv_sleep:
  alias: "Make the Apple TV sleep"
  sequence:
    - action: remote.send_command
      target:
        entity_id: remote.lounge_appletv
      data:
        command:
          - suspend
    - action: media_player.turn_off
      target:
        entity_id: media_player.lounge_appletv
```

发送 3 个 `left` 命令，每个命令之间有延迟：

```yaml
action: remote.send_command
target:
  entity_id: remote.apple_tv
data:
  num_repeats: 3
  delay_secs: 2.5
  command:
    - left
```

## 键盘

Apple TV 遥控器平台会为 Home Assistant 实例中配置的每台 Apple TV 自动创建一个二进制传感器（Binary sensor）实体，用于确定屏幕键盘是否处于活动状态。

### 示例

创建一个自动化，在屏幕键盘被激活时清除搜索文本：

```yaml
description: "Always start with clear Apple TV search text"
mode: single
triggers:
  - trigger: state
    entity_id:
      - binary_sensor.my_apple_tv_keyboard_focused
    from: "off"
    to: "on"
actions:
  - action: apple_tv.clear_keyboard_text
    data:
      config_entry_id: YOUR_CONFIG_ENTRY_ID
```

有三个操作可用于向焦点所在的输入框发送文本：[设置键盘文本](/home-assistant/actions/apple_tv.set_keyboard_text/)、[追加键盘文本](/home-assistant/actions/apple_tv.append_keyboard_text/) 和 [清除键盘文本](/home-assistant/actions/apple_tv.clear_keyboard_text/)。它们要求键盘当前在设备上处于焦点状态。

`config_entry_id` 可以在 {% my integrations title="**Settings** > **Devices & services**" %} > **Apple TV** > 您的设备下找到。它是查看设备页面时 URL 的最后一部分。

### 示例

当键盘出现时输入搜索查询：

```yaml
description: "Search for a show on Apple TV"
mode: single
triggers:
  - trigger: state
    entity_id:
      - binary_sensor.my_apple_tv_keyboard_focused
    from: "off"
    to: "on"
actions:
  - action: apple_tv.set_keyboard_text
    data:
      config_entry_id: YOUR_CONFIG_ENTRY_ID
      text: "Severance"
```

{% include integrations/actions.md %}

## 常见问题

### 我在前端按下开/关时，Apple TV 没有打开/关闭

这是正常的；它只会切换 Home Assistant 中的电源状态。请参阅上面的示例来使用快捷操作菜单。这适用于运行 tvOS 14.0 或更高版本的 Apple TV。

### 是否可以在不与设备交互的情况下查看设备是否已开启

不可以

### 添加新设备时要求输入 PIN 码，但屏幕上没有显示

This can happen when pairing the AirPlay protocol if the Apple TV is asleep, AirPlay is turned off, or the AirPlay access settings are too restrictive. Do the following:

1. Wake the Apple TV and make sure your TV is turned on and switched to the Apple TV input so the on-screen PIN prompt can appear.
2. On your Apple TV, go to **Settings** > **AirPlay and HomeKit**, make sure **AirPlay** is turned on, and set **Allow Access** to **Anyone on the Same Network** (or **Everyone on the Same Network** on older tvOS versions), then try again.
3. If that does not resolve the issue, open the **Home** app on your iPhone or iPad, go to **Home Settings** > **Speakers & TV**, and set access to **Everyone**. In some network configurations, restricting access to the same network prevents the Apple TV from displaying the PIN prompt or completing pairing.
4. Make sure Home Assistant and your Apple TV are on the same local network. Check that your router does not isolate guest devices or block <abbr title="multicast Domain Name System">mDNS</abbr> traffic.

### 按钮（播放、暂停等）不起作用

tvOS 应用本身决定它们支持哪些命令以及何时支持。很可能您正在使用的应用不支持您尝试执行的操作。在为此提交 issue 之前，请先验证在 iOS 的遥控器应用中是否可以执行相同的操作。如果可以，请在
[pyatv](https://github.com/postlund/pyatv/issues/new?assignees=&labels=bug&template=bug_report.yml)
中提交一个 bug，并附上日志（参见下方的调试部分）。

### 在我的 Apple TV 上调节音量不起作用

音量控制功能取决于 Apple TV 的设置方式。如果 Apple TV 连接到
HomePod 或 HomePod 立体声组合，所有音量控制都应该可以工作。如果 Apple TV 连接到
电视扬声器并通过 HDMI CEC 控制音量（设置 -> 遥控器和设备 -> 音量控制），则只有音量
增大/减小控制可以工作。如果音量控制是通过红外（IR）进行的，则无法通过 Apple TV 远程控制音量，但您可以直接集成您的
电视或回音壁。

### 我正在尝试通过 AirPlay 播放流媒体，但不起作用

Apple TV 对播放的格式相当挑剔。最好的选择是 MP4。如果不起作用，
很可能是由于媒体格式的原因。

### 设置过程中出现“未在网络中找到设备”错误，即使通过 IP 连接也是如此

请确保 AirPlay 已启用并正确配置。请参阅[此常见问题条目](#when-adding-a-new-device-a-pin-code-is-requested-but-none-is-shown-on-the-screen)。

## 调试

如果您遇到任何问题并打算提交 issue，请确保附上相关的日志。对于此集成，您可以像这样启用它们：

```yaml
logger:
  logs:
    pyatv: debug
    homeassistant.components.apple_tv: debug
```

在创建 issue 时直接提供日志，您很可能会更快地获得帮助。
