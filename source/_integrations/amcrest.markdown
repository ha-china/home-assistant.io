---
description: 如何在 Home Assistant 中集成 Amcrest（或大华）IP 摄像头的说明。
ha_release: 0.49
ha_domain: amcrest
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Amcrest** {% term integration %} 允许你将 [Amcrest](https://amcrest.com/) 或大华 IP 摄像头或门铃集成到 Home Assistant 中。

目前 Home Assistant 支持以下 {% term device %} 类型：

- 二元传感器
- 摄像头
- 传感器

## 配置

要在你的安装中启用摄像头，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
amcrest:
  - host: IP_ADDRESS_CAMERA
    username: YOUR_USERNAME
    password: YOUR_PASSWORD

```

{% configuration %}
host:
  description: >
    摄像头的 IP 地址或主机名。
    如果使用主机名，请确保 DNS 按预期工作。
  required: true
  type: string
username:
  description: 用于访问摄像头的用户名。大多数 Amcrest 设备使用“admin”作为用户名，即使你已在它们的应用中配置了其他用户名。
  required: true
  type: string
password:
  description: 用于访问摄像头的密码。
  required: true
  type: string
name:
  description: >
    此参数允许你覆盖摄像头的名称。在有多摄像头设置的情况下，
    强烈建议设置此项，因为如果未分配名称，摄像头 ID 编号将在每次重启时随机更改。
  required: false
  type: string
  default: Amcrest Camera
port:
  description: 摄像头运行的端口。
  required: false
  type: integer
  default: 80
resolution:
  description: >
    此参数允许你指定摄像头分辨率。
    对于高分辨率（1080/720p），请指定选项 `high`。
    对于 VGA 分辨率（640x480p），请指定选项 `low`。
  required: false
  type: string
  default: high
stream_source:
  description: >
    实时流的数据源。`mjpeg` 将使用摄像头原生的
    MJPEG 流，而 `snapshot` 将使用摄像头的快照 API
    从静态图像创建流。你也可以设置 `rtsp` 选项以
    通过 RTSP 协议生成流。
  required: false
  type: string
  default: snapshot
ffmpeg_arguments:
  description: >
    传递给 FFmpeg 的额外选项，例如
    图像质量或视频滤镜选项。
  required: false
  type: string
  default: -pred 1
authentication:
  description: >
    定义仅在 `stream_source` 为 `mjpeg` 时使用的身份验证方法。
    目前，`aiohttp` 仅支持 `basic`。
  required: false
  type: string
  default: basic
scan_interval:
  description: 定义传感器的更新间隔（秒）。
  required: false
  type: integer
  default: 10
binary_sensors:
  description: >
    要在前端显示的条件。
    可以监视以下条件：
  required: false
  type: list
  default: None
  keys:
    audio_detected:
      description: "检测到音频时返回 `on`，未检测到时返回 `off`。要使用此功能，你必须在摄像头界面中的 设置 > 事件 > 音频检测 下启用它。使用流式方法（参见[下文](#streaming-vs-polled-binary-sensors)）。"
    audio_detected_polled:
      description: "检测到音频时返回 `on`，未检测到时返回 `off`。要使用此功能，你必须在摄像头界面中的 设置 > 事件 > 音频检测 下启用它。使用轮询方法（参见[下文](#streaming-vs-polled-binary-sensors)）。"
    motion_detected:
      description: "检测到移动时返回 `on`，未检测到时返回 `off`。大多数摄像头默认启用移动检测，如果此功能不工作，请检查是否在 设置 > 事件 > 视频检测 中启用了它。使用流式方法（参见[下文](#streaming-vs-polled-binary-sensors)）。"
    motion_detected_polled:
      description: "检测到移动时返回 `on`，未检测到时返回 `off`。大多数摄像头默认启用移动检测，如果此功能不工作，请检查是否在 设置 > 事件 > 视频检测 中启用了它。使用轮询方法（参见[下文](#streaming-vs-polled-binary-sensors)）。"
    crossline_detected:
      description: "检测到绊线触发时返回 `on`，未检测到时返回 `off`。使用流式方法（参见[下文](#streaming-vs-polled-binary-sensors)）。"
    crossline_detected_polled:
      description: "检测到绊线触发时返回 `on`，未检测到时返回 `off`。使用轮询方法（参见[下文](#streaming-vs-polled-binary-sensors)）。"
    online:
      description: "当摄像头可用时（即响应命令时）返回 `on`，不可用时返回 `off`。"
sensors:
  description: >
    要在前端显示的条件。
    可以监视以下条件：
  required: false
  type: list
  default: None
  keys:
    sdcard:
      description: 通过报告总空间和已用空间来返回 SD 卡使用情况。
    ptz_preset:
      description: >
        返回为给定摄像头配置的
        PTZ 预置位数量。
switches:
  description: 用于控制摄像头某些方面的开关。
  required: false
  type: list
  default: None
  keys:
    privacy_mode:
      description: 如果支持，则控制摄像头的隐私模式功能。
control_light:
  description: >
    自动控制摄像头的指示灯，如果音频或视频流已启用则将其打开，如果两个流均已禁用则将其关闭。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

**注意：** 使用较新固件的 Amcrest 摄像头不再能够
使用 MJPEG 编码传输 `high` 清晰度视频。你可能需要使用 `low`
分辨率流或 `snapshot` 流源。如果质量看起来
太差，请降低摄像头配置管理器中的 `Frame Rate (FPS)` 并将 `Bit Rate` 设置调到最大。
如果你将 `stream_source` 定义为
`mjpeg`，请确保你的摄像头支持 `Basic` HTTP 身份验证。
较新的 Amcrest 固件可能无法工作，此时建议改用 `rtsp`。

**注意：** 如果你将 `stream_source` 选项设置为 `rtsp`，
请确保按照 [FFmpeg](/home-assistant/integrations/ffmpeg/)
文档中提到的步骤安装 `ffmpeg`。

### 流式与轮询二元传感器

一些二元传感器提供两种操作方式选择：流式或轮询。流式响应更及时且产生更少的网络流量，因为摄像头会在传感器状态发生变化时告知 Home Assistant。轮询模式会定期（每五秒）查询摄像头以检查传感器状态。因此，流式是更好的选择。然而，某些摄像头型号和摄像头固件版本似乎没有正确实现流式方法。因此也提供了轮询模式。建议先使用流式模式（例如 `motion_detected`），如果这不起作用（例如导致持续错误），则改用轮询模式（例如 `motion_detected_polled`）。

## 事件

加载后，Amcrest 集成会在收到摄像头发送的流中的事件通知时生成（Home Assistant）{% term events %}。这仅在摄像头型号和固件实现了流式方法时才有可能（参见[上文](#streaming-vs-polled-binary-sensors)）。事件类型为 `amcrest`，数据如下：

```json
{
  "camera": "<name of the camera that triggered the event>",
  "event": "<amcrest-specific code of the event>",
  "payload": {
    <json-encoded content sent by the device
     through the streaming protocol>
  }
 }
```

事件代码由 Amcrest 或大华设备在负载中作为 “Code” 成员发送。为了便于在自动化中匹配事件，此代码会在 `data` 中更顶层的 `event` 成员中复制一份。

{% include integrations/actions.md %}

## 备注

- PTZ 变焦能力不控制 VariFocal 镜头调节。
- 视频（快照或实时）反映摄像头移动之前可能会有数秒延迟。

## 带控制项的示例卡片

<p class='img'>
  <img src='/home-assistant/images/integrations/amcrest/amcrest_ptz.jpg' alt='使用 picture-elements 和 PTZ 控制的截图。'>
  示例展示了一台 Amcrest IP2M-841 PT 摄像头以及平移和倾斜控制项。
</p>

使用以下 picture-elements 卡片代码，你可以显示来自 Amcrest 摄像头的实时视频画面，并带有移动或缩放摄像头的控制项。

```yaml
type: picture-elements
entity: camera.lakehouse
camera_image: camera.lakehouse
camera_view: live   # or auto for snapshot view
elements:
  - type: icon
    icon: "mdi:arrow-up"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 25px
      bottom: 50px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: up
  - type: icon
    icon: "mdi:arrow-down"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 25px
      bottom: 0px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: down
  - type: icon
    icon: "mdi:arrow-left"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 50px
      bottom: 25px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: left
  - type: icon
    icon: "mdi:arrow-right"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 0px
      bottom: 25px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: right
  - type: icon
    icon: "mdi:arrow-top-left"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 50px
      bottom: 50px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: left_up
  - type: icon
    icon: "mdi:arrow-top-right"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 0px
      bottom: 50px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: right_up
  - type: icon
    icon: "mdi:arrow-bottom-left"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 50px
      bottom: 0px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: left_down
  - type: icon
    icon: "mdi:arrow-bottom-right"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      right: 0px
      bottom: 0px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: right_down
  - type: icon
    icon: "mdi:magnify"
    style:
      background: "rgba(255, 255, 255, 0.25)"
      bottom: 25px
      right: 25px
    tap_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      service_data:
        entity_id: camera.lakehouse
        movement: zoom_in
    hold_action:
      action: perform-action
      perform_action: amcrest.ptz_control
      data:
        entity_id: camera.lakehouse
        movement: zoom_out
```

## 高级配置

你也可以使用这个更高级的配置示例：

```yaml
# Example configuration.yaml entry
amcrest:
  - host: IP_ADDRESS_CAMERA_1
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    binary_sensors:
      - motion_detected
      - crossline_detected
      - online
    sensors:
      - sdcard

  # Add second camera
  - host: IP_ADDRESS_CAMERA_2
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
    name: Amcrest Camera 2
    resolution: low
    stream_source: snapshot
    sensors:
      - ptz_preset
```

## 用于检测 AD110 和 AD410 门铃按钮按下的示例自动化

在 {% term automation %} 中使用此 {% term trigger %} 可以让你检测门铃呼叫按钮的按下，并基于此创建自动化。

```yaml
# Example automations.yaml entry
alias: "Doorbell Pressed"
description: "Trigger when Amcrest Button Press Event Fires"
triggers:
  - trigger: event
    event_type: amcrest
    event_data:
      event: "CallNoAnswered"
      payload:
        action: "Start"
actions:
  - type: flash
    entity_id: light.living_room
    domain: light
```

要检查你的 Amcrest 摄像头是否受支持/已测试，请访问 `python-amcrest` 项目中的[支持性矩阵](https://github.com/tchellomello/python-amcrest#supportability-matrix)链接。
