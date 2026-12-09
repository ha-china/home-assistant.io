---
description: 关于如何在 Home Assistant 中集成 Blink 摄像头/安防系统的说明。
ha_release: '0.40'
ha_domain: blink
---

**Blink** {% term integration %} 让您查看来自 [Blink](https://blinkforhome.com/) 摄像头和安防系统的摄像头图像及移动侦测事件。

{% important %}
此集成不支持在 Home Assistant 中实时查看您的 Blink 摄像头。
{% endimportant %}

## 设置

使用此模块需要您的 Blink 登录信息（用户名，通常是您的电子邮箱地址，以及密码）。

## 配置

首选的设置方法是通过配置流程。前往配置中的集成页面，点击新建集成 -> Blink。当系统提示您输入 PIN 码时，（目前）有两种可能：

1. 您会收到一封电子邮件，要求您允许 Home Assistant 访问 Blink。在这种情况下，将 PIN 码字段留空并点击 `Submit`。

2. 您会收到一封包含 2FA PIN 码的电子邮件或短信。在这种情况下，请输入该 PIN 码并点击 `Submit`。

随后您的集成将完成设置。由于设置是异步进行的，您可能会在传感器尚未完成从 Blink 服务器提取数据之前就看到它们。几分钟后（最多），这些信息应该就会填充完毕。

Home Assistant 启动并且您完成访问验证后，`blink` 集成将创建以下平台（注意：Blink Mini 摄像头目前不支持任何传感器，也不支持电池状态的二进制传感器）：

- 一个 `alarm_control_panel`，用于布防/撤防整个 Blink 系统（注意，`alarm_arm_home` 尚未实现，尽管它在图形界面中是一个选项，但实际上不会执行任何操作）。
- 每个连接到您的 Blink 同步模块的摄像头对应一个 `camera`。
- 每个摄像头对应一个 `sensor`，用于温度和 Wi-Fi 信号强度。
- 一个 `binary_sensor`，用于移动侦测、摄像头布防状态和电池状态。
- 每个摄像头对应一个 `switch`，用于启用/禁用移动侦测。

由于摄像头由电池供电，轮询必须谨慎进行，以免电池电量消耗过快，或向 Blink 服务器发送过多 API 请求。如果需要其他轮询频率，请在 Blink 集成的系统选项中禁用“启用轮询更新”选项，并使用 `homeassistant.update_entity` 动作进行轮询。摄像头也可以通过 `trigger_camera` 动作手动更新。请注意，所有摄像头特定的传感器只会在从摄像头请求新图像时才进行轮询。这意味着不建议依赖这些传感器来提供及时准确的数据。

每个摄像头报告两种不同的状态：一种是 `sensor.blink_<camera_name>_status`，另一种是 `binary_sensor.blink_<camera_name>_motion_enabled`。`motion_enabled` 属性报告 `camera` 是否已准备好侦测移动，**而无论系统是否实际处于布防状态**。

{% include integrations/actions.md %}

除了这些动作之外，通用的 [camera](/home-assistant/integrations/camera/)、[alarm control panel](/home-assistant/integrations/alarm_control_panel/) 和 [Home Assistant Core](/home-assistant/integrations/homeassistant/) 动作也可使用。`camera.enable_motion_detection` 和 `camera.disable_motion_detection` 动作可为单个摄像头启用和禁用移动侦测。`alarm_control_panel.alarm_arm_away` 和 `alarm_control_panel.alarm_disarm` 动作可布防和撤防整个系统。`homeassistant.update_entity` 动作会强制更新 Blink 系统。连接到现有同步模块的 Blink Mini 摄像头无法在 Home Assistant 中单独布防或撤防。

## 示例

以下是一些展示如何使用 Blink 正确执行动作的示例：

### 拍摄照片并保存到本地

此示例脚本展示了如何使用您的摄像头拍摄照片，该摄像头在 Blink 应用中名为 `My Camera`（这**不一定**是 Home Assistant 中的友好名称）。拍摄照片后，图像将被保存到本地目录 `/tmp/my_image.jpg`。请注意，此示例使用了 [camera 集成](/home-assistant/integrations/camera#action-snapshot)中的动作。

```yaml
alias: "Blink Snap Picture"
sequence:
  - action: blink.trigger_camera
    target:
      entity_id: camera.blink_my_camera
  - action: camera.snapshot
    target:
      entity_id: camera.blink_my_camera
    data:
      filename: /tmp/my_image.jpg
```

### 离家时布防 Blink

此示例自动化将在您离开时布防您的 Blink 同步模块，以侦测任何已启用移动侦测的 Blink 摄像头上的移动。默认情况下，Blink 会在所有摄像头上启用移动侦测，因此，除非您在应用中做过更改，否则您已准备就绪。如果您想为单个摄像头手动启用移动侦测，可以使用[相应的摄像头动作](/home-assistant/integrations/camera/#action-enable-motion-detection)，但只有在同步模块处于布防状态时才会捕获移动。

此处，此示例假设您的 Blink 模块名为 `My Sync Module`，并且您已设置用于存在检测的 [device tracker](/home-assistant/integrations/device_tracker)。

```yaml
- alias: "Arm Blink When Away"
  triggers:
    - trigger: state
      entity_id: all
      to: "not_home"
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.blink_my_sync_module
```

### 到家时撤防 Blink

与上一个示例类似，此自动化将在您到家时撤防 Blink。

```yaml
- alias: "Disarm Blink When Home"
  triggers:
    - trigger: state
      entity_id: all
      to: "home"
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.blink_my_sync_module
```

### 侦测到移动时将最新视频保存到本地

当侦测到移动时，您可以使用 Blink Home Assistant 集成将最近录制的视频保存到本地，而不是依赖 Blink 服务器来保存您的数据。

以下示例假设您的摄像头名称（在 Blink 应用中）为 `My Camera`，您的同步模块名称为 `My Sync Module`。文件将保存到 `/tmp/videos/blink_video_{YYYMMDD_HHmmSS}.mp4`，其中 `{YYYYMMDD_HHmmSS}` 是通过使用[模板](/home-assistant/docs/templating/)生成的时间戳。


```yaml
- alias: "Save Blink Video on Motion"
  triggers:
    - trigger: state
      entity_id: binary_sensor.blink_my_camera_motion_detected
      to: "on"
  actions:
    -  action: blink.save_video
       target:
         entity_id: camera.blink_my_camera
       data:
         filename: "/tmp/videos/blink_video_{{ now().strftime('%Y%m%d_%H%M%S') }}.mp4"
```


### 按计划将所有最新片段保存到本地

所有最新视频片段的列表会在每次刷新 Blink 系统时更新。
视频片段可在下载列表中（按摄像头）保留最多一小时，
并且可以在一小时过期时间之前的任何时间下载。
片段下载后会从列表中移除。

以下示例演示了每三分钟保存一次最新片段。
它假设您的摄像头名称（在 Blink 应用中）为 `My Camera`。
文件将保存到 `/tmp/videos/YYYYMMDD_HHmmSS_MyCamera.mp4`。
下载的视频文件的文件名不可配置。

```yaml
- alias: "Save Recent Clips from My Camera"
  triggers:
    - trigger: time_pattern
      minutes: /3
  actions:
    - action: blink.save_recent_clips
      target:
        entity_id: camera.my_camera
      data:
        file_path: /tmp/videos
```
