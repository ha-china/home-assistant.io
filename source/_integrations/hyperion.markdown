---
description: 将 Hyperion 集成到 Home Assistant 的说明。
ha_release: 0.7.6
ha_domain: hyperion
---

**Hyperion** {% term integration %} 允许您将 [Hyperion](https://docs.hyperion-project.org/) 集成到 Home Assistant 中。Hyperion 是一个开源的 Ambilight 实现，可运行在多种平台上。

**注意**：支持 [Hyperion-NG](https://github.com/hyperion-project/hyperion.ng)，本集成不支持已停止维护的原始 [Hyperion](https://github.com/hyperion-project/hyperion)。

{% include integrations/config_flow.md %}

### 集成的额外配置

所有配置选项均可在前端中设置。在 `Integrations` 页面上选择相应条目下的 `Options`。

支持的选项：
- **Priority（优先级）**：颜色和效果的优先级。Hyperion 会选择优先级数字最低的来源作为活动输入。如果您配置了其他来源（非来自 Home Assistant），请确保此选项的优先级低于这些来源在 Hyperion 本身中的优先级（通常低于 200 较为合适）。
- **Effects to hide（要隐藏的效果）**：可选，用于从灯光效果列表中隐藏某些效果。添加到 Hyperion 服务器的新效果默认会显示。

## Hyperion 实例

本集成支持在同一台 Hyperion 服务器上运行多个 Hyperion 实例。当在 Hyperion UI 中添加/移除实例时，它们会自动在 Home Assistant 中添加/移除。

## 灯光实体

默认的灯光实体会在集成设置期间配置的优先级上向 Hyperion 发送数据。关闭时，它会再次清除已配置的优先级。在 Hyperion 中配置的独立于 Home Assistant 的其他灯光来源可能仍处于活动状态并继续发光。要完全关闭灯光输出（无论活动的灯光来源如何），您可以启用充当全局开关的 LED 设备实体（参见[用于更高扩展性和互操作性的实体](/home-assistant/integrations/hyperion/#entities-for-higher-extensibility-and-interoperability)）。

## 效果

效果列表是从 Hyperion 服务器动态获取的。此外，还会有一个 'Solid'（纯色）效果，用于切换（回）仅显示纯色。

## Hyperion 摄像头

会创建一个 Hyperion 摄像头实体，显示 Hyperion 输入的流（例如 USB 采集设备）。例如，这可用于在电视控制旁边显示一个小的“预览窗口”。

只有当前活动的 Hyperion 优先级才能被串流，并且只有可串流的来源才会实际串流内容（例如，USB 采集设备可以工作，但静态颜色不行）。

## 传感器

一个传感器（Visible Priority，可见优先级）提供所选实例当前由 Hyperion 服务器显示的效果。此传感器的属性提供有关该效果性质的更多详细信息。详细说明请参阅 [Hyperion API](https://docs.hyperion-project.org/en/json/ServerInfo.html#priorities)。

## 用于更高扩展性和互操作性的实体

Hyperion 集成附带一系列默认禁用的实体，用于特定用例。这些实体暴露了底层的 Hyperion API '原始' 组件，以提高扩展性和互操作性，在存在多个 Hyperion 服务器客户端（Home Assistant 是其中之一）的情况下尤其有用。

这些实体可以通过访问 `Integrations` 页面、选择相关实体并切换 `Enable entity`，然后点击 `Update` 来启用。

### 对外部来源的控制：屏幕采集和 USB 采集

提供的用于控制外部来源的实体：

- `switch.[instance]_component_platform_capture`：切换 `Screen Capture`（屏幕采集）来源
- `switch.[instance]_component_usb_capture`：切换 `USB Capture`（USB 采集）来源
- `switch.[instance]_component_audio_capture`：切换 `Audio Capture`（音频采集）来源

### 对 Hyperion 功能的控制

用于控制 Hyperion 功能的其他实体：

- 会有额外的 `switch.[instance]_component_[component]` 实体，可用于切换 Hyperion 服务器 `Remote Control` 页面中 `Components Control` 下显示的相关底层 Hyperion 组件。这允许对 Hyperion 功能（例如 `Blackbar Detection`）或设备状态（`LED Device`）进行细粒度控制。
- `switch.[instance]_component_all`：指整个 Hyperion 实例状态，控制 Hyperion 服务器 `Dashboard` 页面上的开关。

## 示例

要使用某个效果启动 Hyperion，请使用以下自动化：

```yaml
automation:
- alias: "Turn Hyperion effect on when light goes on"
  triggers:
    - trigger: state
      entity_id: light.hyperion
      to: "on"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hyperion
      data:
        effect: "Full color mood blobs"
```

要在暂停、空闲或关闭 Plex 等媒体播放器时让灯光播放某个效果，您可以使用此示例：

```yaml
- alias: "Set hyperion effect after playback"
  triggers:
    - trigger: state
      entity_id: media_player.plex
      to: "off"
    - trigger: state
      entity_id: media_player.plex.plex
      to: "paused"
    - trigger: state
      entity_id: media_player.plex.plex
      to: "idle"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hyperion
      data:
        effect: "Full color mood blobs"
```

要在 media_player 播放内容时通过 USB 采集设备采集屏幕，您可以使用此示例：

```yaml
- alias: "Set hyperion when playback starts"
  triggers:
    - trigger: state
      entity_id: media_player.plex
      to: "playing"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.[instance]_component_usb_capture
```

要切换 LED 设备与灯光实体以开启或关闭所有来源的灯光输出。在此示例中，两个实体一起开启；再创建一个值相反的自动化即可将两者一起关闭：

```yaml
- alias: "Turn LED device on when Hyperion light is activated"
  triggers:
    - trigger: state
      entity_id:
        - light.hyperion
      from: "off"
      to: "on"
  conditions:
    - condition: state
      entity_id: switch.[instance]_component_led_device
      state: "off"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.[instance]_component_led_device
```
