---
description: 将 motionEye 集成到 Home Assistant 的说明。
ha_release: 2021.5
ha_domain: motioneye
---

**motionEye** {% term integration %} 允许您将 [motionEye](https://github.com/motioneye-project/motioneye) 服务器集成到 Home Assistant 中。motionEye 是一个用于 motion 守护进程的开源 Web 前端，用于集中管理和可视化多种类型的摄像头。

{% include integrations/config_flow.md %}

{% configuration_basic %}
url:
  description: motionEye 服务器本身的 URL —— **而不是**它提供的摄像头视频流的 URL。
admin_username:
  description: motionEye 管理员账户的用户名，用于更改摄像头设置。
admin_password:
  description: motionEye 管理员账户的密码。
surveillance_username:
  description: motionEye 监控用户的用户名，用于视频流身份验证。
surveillance_password:
  description: motionEye 监控账户的密码。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Configure motionEye webhooks to report events to Home Assistant:
  description: 是否应配置 motionEye webhook 以回调到 Home Assistant。如果禁用此选项，除非手动配置 webhook，否则不会生成移动侦测或文件存储事件。
Overwrite unrecognized webhooks:
  description: 是否覆盖已配置但未被识别为属于此集成的 webhook（如果 webhook 的查询字符串中包含 `src=hass-motioneye`，则被视为属于此集成）。
Stream URL template:
  description: 一个 [jinja2](https://jinja.palletsprojects.com/) 模板，用于覆盖标准的 MJPEG 视频流 URL（例如用于反向代理）。请参阅下方的 [Camera MJPEG Streams](#streams)。
{% endconfiguration_basic %}

## 用法

### 实体

| 平台 | 描述                                                                                                                                                                                                                                   |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `camera` | 显示 motionEye 视频流的 MJPEG 摄像头。                                                                                                                                                                                        |
| `switch` | 用于启用/禁用移动侦测、文本叠加、视频流、静态图像捕获、影片捕获和上传的开关实体。                                                                                                     |
| `sensor` | 一个“动作传感器”，显示为此设备配置的[动作](https://github.com/ccrisan/motioneye/wiki/Action-Buttons)数量。可用动作的名称可在传感器实体的 `actions` 属性中查看。 |

**注意**：
  - 如果视频流开关被关闭，摄像头实体以及对该摄像头进行操作的动作将变为不可用。集成的其余部分将继续正常运行。
  - 当摄像头被添加到 motionEye 或从中移除时，设备/实体会自动在 Home Assistant 中添加或移除。


<a name="streams"></a>

#### Camera MJPEG Streams

为了使 MJPEG 视频流正常工作，它们必须可以在 `<motioneyehost>:<streaming port>` 上访问，也就是说，Home Assistant 将直接连接在 motionEye 集成所配置使用的主机上、在 `motionEye` UI（`Video Streaming` 下）中配置的视频流端口。

示例：
- 如果此集成配置为通过 `http://motioneye:8765` 与 motionEye 通信，并且
  某个摄像头配置为在端口 `8081` 上进行流传输 —— Home Assistant 需要
  能够与 `motioneye` 的端口 `8081` 通信。

##### Stream URL Template

对于高级用例，可以使用 [Stream URL
template](#options) 选项更改此行为。设置后，此字符串将覆盖由上述默认行为派生的默认
视频流地址。此
选项支持 [jinja2 模板](https://jinja.palletsprojects.com/)，并且 motionEye 的 `camera` 字典变量
（[示例](https://github.com/dermotduffy/hass-motioneye/blob/main/tests/__init__.py#L22)）
可用于模板中。请注意，模板中无法使用 Home Assistant 状态，
只能使用来自 motionEye 的 camera 字典。

当 motionEye 位于自定义配置的反向代理之后，
和/或视频流端口因其他原因（例如防火墙规则）无法被 Home Assistant 访问时，
这非常有用。

###### Stream URL Template Examples

以下是有关如何设置此选项的有用示例。

**在视频流 URL 中使用摄像头名称**：

{% raw %}
http://motioneye/video/{{ name }}
{% endraw %}

**在视频流 URL 中使用摄像头名称，先将其转换为小写**：

{% raw %}
http://motioneye/video/{{ name|lower }}
{% endraw %}

**在视频流 URL 中使用摄像头 ID**：

{% raw %}
http://motioneye/video/{{ id }}
{% endraw %}

<a name="events"></a>

### 事件

在收到移动侦测或文件存储回调时，将触发事件，这些事件可用于自动化（等）。

#### 事件中的数据

- 事件数据包括此 motionEye 摄像头设备的 Home Assistant `device_id` 以及 Home Assistant 设备的 `name`。
- 事件数据还包括对该事件类型有意义的尽可能多的 [Motion Conversion
  Specifiers](https://motion-project.github.io/motion_config.html#conversion_specifiers)。
- 手动添加到 motionEye webhook（在 motionEye UI 中）的任何额外 `&key=value` 键值对将自动传播到事件数据中。如果
  您手动调整了 webhook，请移除 `src=hass-motioneye` 参数，
  否则 webhook 将被覆盖。
- 对于文件存储事件，集成将自动添加
  `media_content_id`（可用于在 Home Assistant 媒体播放器中播放媒体的标识符）和 `file_url`（指向媒体的原始 URL）。请参阅
  下方[示例自动化](#automation-movies)以了解其用法示例。
- 如果存储的媒体是图像，`file_type` 将小于 8，否则，
  它是影片/视频。更多详情请参阅 [motion
  源代码](https://github.com/Motion-Project/motion/blob/master/src/motion.h#L177)。


#### 移动侦测事件示例

```json
{
    "event_type": "motioneye.motion_detected",
    "data": {
        "device_id": "662aa1c77657dbc4af836abcdf80000a",
        "name": "Office",
        "camera_id": "2",
        "changed_pixels": "99354",
        "despeckle_labels": "55",
        "event": "02",
        "fps": "24",
        "frame_number": "10",
        "height": "1080",
        "host": "6aa7a495490c",
        "motion_center_x": "314",
        "motion_center_y": "565",
        "motion_height": "730",
        "motion_version": "4.2.2",
        "motion_width": "252",
        "noise_level": "12",
        "threshold": "20736",
        "width": "1920"
    },
    "origin": "LOCAL",
    "time_fired": "2021-04-11T04:25:41.106964+00:00",
    "context": {
        "id": "0320bb897aa3656dbb02affddce322f2",
        "parent_id": null,
        "user_id": null
    }
}
```

#### 文件存储事件示例

```json
{
    "event_type": "motioneye.file_stored",
    "data": {
        "device_id": "662aa1c77657dbc4af836abcdf80000a",
        "name": "Office",
        "camera_id": "2",
        "event": "03",
        "file_path": "/var/lib/motioneye/Camera2/2021-04-10/21-27-53.mp4",
        "file_type": "8",
        "media_content_id": "media-source://motioneye/74565ad414754616000674c87bdc876c#662aa1c77657dbc4af836abcdf80000a#movies#/2021-04-10/21-27-53.mp4",
        "file_url": "https://cctv/movie/2/playback/2021-04-10/21-27-53.mp4?_username=admin&_signature=bc4565fe414754616000674c87bdcacbd",
        "fps": "25",
        "frame_number": "21",
        "height": "1080",
        "host": "6aa7a495490c",
        "motion_version": "4.2.2",
        "noise_level": "12",
        "threshold": "20736",
        "width": "1920"
    },
    "origin": "LOCAL",
    "time_fired": "2021-04-11T04:27:54.528671+00:00",
    "context": {
        "id": "0358cac9457e3e3a2039da8c998e4c25",
        "parent_id": null,
        "user_id": null
    }
}
```

{% include integrations/actions.md %}

## 媒体浏览

已保存的 motionEye 媒体（影片和图像）可以从 Home Assistant 的“媒体浏览器”中直接浏览。

### 手动配置的根目录

虽然此集成允许分别深入查看每个摄像头的媒体，
但在底层 motionEye 是使用目录结构将媒体项与每个
单独的摄像头相关联的。因此，如果多个摄像头被手动配置为共享同一个
根目录，当查询任何一个“重叠”的摄像头时，motionEye 将返回媒体项的_组合_。使用不同的根目录（在 motionEye 中：
`File Storage -> Root Directory`）以确保 motionEye（以及此集成）能够
正确地将媒体与其被捕获的摄像头相关联。

## 仪表盘卡片示例

一个带有图标的仪表盘卡片，它将调用 `action` 动作向 motionEye 发送动作命令。

```yaml
- type: picture-glance
  title: "Living Room"
  camera_image: camera.living_room
  camera_view: live
  entities:
      - entity: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-left"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: left
            entity_id: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-right"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: right
            entity_id: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-up"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: up
            entity_id: camera.living_room
      - entity: camera.living_room
        icon: "mdi:arrow-down"
        tap_action:
          action: perform-action
          perform_action: motioneye.action
          data:
            action: down
            entity_id: camera.living_room
```

## 自动化示例

### 布防时设置文本叠加

一个简单的自动化，用于设置指示警报布防状态的文本叠加。必须开启文本叠加
此自动化才能工作（可通过 `switch.<name>_text_overlay` 控制）。

```yaml
- alias: "Set camera text overlay to armed"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "armed_away"
  actions:
    - action: motioneye.set_text_overlay
      target:
        entity_id: camera.living_room
      data:
        left_text: custom-text
        custom_left_text: "Alarm is ARMED"

- alias: "Set camera text overlay to disarmed"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: "disarmed"
  actions:
    - action: motioneye.set_text_overlay
      target:
        entity_id: camera.living_room
      data:
        left_text: custom-text
        custom_left_text: "Alarm is disarmed"
```

<a name="automation-movies"></a>

### 自动播放已存储的影片

一个自动化，用于在存储的影片片段到达时将其投屏到电视上。

```yaml
- alias: "Cast motionEye movie clips"
  triggers:
    - trigger: event
      event_type: motioneye.file_stored
      event_data:
        # Only cast video.
        file_type: "8"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.kitchen_tv
      data:
        media_content_id: "{{ trigger.event.data.media_content_id }}"
        media_content_type: video
```

## 调试

### 调试日志记录

要为集成和底层客户端库启用调试日志记录，
请在您的 {% term "`configuration.yaml`" %} 中启用以下内容，然后重启：

```yaml
logger:
  default: warning
  logs:
    motioneye_client: debug
    homeassistant.components.motioneye: debug
```
