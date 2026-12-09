---
description: 将 RoonLabs 多房间播放器集成到 Home Assistant 的说明。
ha_release: 0.115
ha_domain: roon
---

**Roon** {% term integration %}（集成）允许您从 Home Assistant 控制 [RoonLabs](https://roonlabs.com/) 音乐播放器。

此集成使用 Roon Core，这是一个运行在您网络中某台机器上的 Roon 应用程序。通过 Roon Core，Home Assistant 可以控制您网络中的所有 Roon 音乐播放器。

## 配置

1. 在 Home Assistant 前端中，前往 {% my integrations title="**Settings** > **Devices & services**" %}。选择 **Roon** 集成。然后选择 **Configure**。
2. Home Assistant 随后会尝试查找您的 Roon Core——如果成功，它将显示 `Authorize HomeAssistant in Roon`。选择 **Submit** 并跳到第 4 步。
3. 如果未自动找到您的 Roon Core，请在提示时输入 Roon Core 机器的 `Hostname` 或 `IP address`，然后选择 **Submit**。
4. Home Assistant 随后会联系您的 Roon Core 并请求授权。您需要在 Roon 应用程序中启用此扩展。前往 **Settings**，然后前往 **Extensions**。在那里，您会看到 Home Assistant 的条目及其旁边的按钮。选择 **Enable**。
5. Roon Core 随后会向 Home Assistant 提供您的媒体播放器的详细信息。
6. 在 Home Assistant 中，您可以为每个音乐播放器选择一个区域（area），并将它们添加到 Home Assistant。

## 播放媒体

[`media_player.play_media`](/home-assistant/actions/media_player.play_media/) 动作可在 Roon 播放器上播放媒体。Roon 使用基于 Roon 浏览器层级的路径来指定要播放的媒体。您可以通过媒体浏览器找到该路径，或参考下面的示例。如果 Roon 无法跟随该路径，您会在日志中看到一个错误，显示 Roon 无法跟随路径的哪一部分，以及该位置可能的选项。

指定您要控制的媒体播放器，然后提供以下数据：

- `media_content_id`（必需）：用于指定要播放媒体的路径。请参阅下面的示例。
- `media_content_type`（必需）：仅支持 `music`。

例如，要播放 Neil Young 的专辑 Harvest，请将 `media_content_id` 设置为 `Library/Artists/Neil Young/Harvest`。要播放 BBC Radio 4，请将 `media_content_id` 设置为 `My Live Radio/BBC Radio 4`。

If a name in the path contains a slash (`/`), put that part of the path in double quotes, so that the slash isn't taken as a separator. For example, to play the album Rock the Rebel/Metal the Devil by Volbeat, set `media_content_id` to `Library/Artists/Volbeat/"Rock the Rebel/Metal the Devil"`.

In YAML, put the whole value in single quotes, so that the double quotes stay part of the path:

```yaml
action: media_player.play_media
target:
  entity_id: media_player.living_room
data:
  media_content_type: music
  media_content_id: 'Library/Artists/Volbeat/"Rock the Rebel/Metal the Devil"'
```

{% include integrations/actions.md %}

## 通过 Home Assistant 控制 Roon 终端音量

对于未完全集成到 Roon 中的媒体播放器，可以使用 Home Assistant 来实现音量控制动作。这允许原生 Roon 应用程序通过 Home Assistant 中的自动化来更改终端设备的音量。

例如，如果您有一台功放，其音量可以由 Home Assistant 控制（也许通过某个集成，或使用红外发射器），您可以让 Roon 应用程序使用这些方式来更改音量。

### 在 Roon 中进行配置

第一步是告诉 Roon 使用 Home Assistant 来进行音量更改。您可以在 Roon 应用程序中完成此操作。首先选择您要控制的区域（zone）；点击齿轮图标进入 Zone Setup，然后选择 Device Setup。

![Roon 音量选项](/home-assistant/images/integrations/roon/roon_volume_options.png)

显示的选项之一是 Volume Control。在常规 Roon 选项（例如 DSP Volume）旁边，您会看到一系列名为 Home Assistant: *Zone Name* 的选项。选择与您正在配置的区域相匹配的选项。

此时，Roon 音量控制将显示加号和减号按钮，而不是音量滑块。

### 在 Home Assistant 中进行自动化

现在，点击 Roon 中的加号和减号按钮可以触发 Home Assistant 中与该 media_player 匹配的音量控制实体（entity）的自动化。

在此自动化中，您可以使用 Home Assistant 动作来提供 `volume_up` 和 `volume_down`。

以下是一个使用红外发射器控制 `media_player_study` 的自动化示例：

```yaml
alias: "Roon Study Volume"
mode: queued
triggers:
  - trigger: state
    entity_id:
      - event.study_roon_volume
actions:
  - choose:
      - conditions:
          - condition: state
            entity_id: event.study_roon_volume
            attribute: event_type
            state: volume_up
        sequence:
          - action: remote.send_command
            data:
              num_repeats: 1
              delay_secs: 0.4
              hold_secs: 0
              device: amplifier
              command: volume_up
            target:
              entity_id: remote.ir_blaster
      - conditions:
          - condition: state
            entity_id: event.study_roon_volume
            attribute: event_type
            state: volume_down
        sequence:
          - action: remote.send_command
            data:
              num_repeats: 1
              delay_secs: 0.4
              hold_secs: 0
              device: amplifier
              command: volume_down
            target:
              entity_id: remote.ir_blaster
```
