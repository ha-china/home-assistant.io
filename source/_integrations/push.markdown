---
description: 在 Home Assistant 中使用 Push 摄像头的说明。
ha_release: 0.74
ha_domain: push
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Push** {% term integration %} 集成允许您将通过 HTTP POST 发送到 Home Assistant 的图像集成为摄像头。因此，外部应用程序/守护进程/脚本能够通过 Home Assistant“流式传输”图像。

可选地，Push 摄像头可以**缓冲**给定数量的图像，在事件被记录后生成检测到的运动的动画。

图像会在新事件发生时被清除，事件之间由一个软性（可配置的）**超时**分隔。

## 与 motionEye 集成

`push` 摄像头例如可以与 [motionEye](https://github.com/motioneye-project/motioneye/wiki)（motion 守护进程的一个 Web 前端）一起使用。motionEye 通常被配置为***仅***在检测到运动时保存/录制文件。它提供了一个钩子，可以在每次保存图像时运行命令，这可以与 cURL 一起使用，将检测到运动的图像发送到 `push` 摄像头，如下例所示：

在 motionEye 中，在 **File Storage -> Run A Command** 下输入：
```bash
curl -X POST -F "image=@%f" http://my.hass.server.com:8123/api/webhook/my_custom_webhook_id
# inserting a backslash in the middle of "webhook" stops Motion to move the command to a webhook
```

可选地，通过进入 **Still Images -> Capture Mode** 并设置为 **Motion Triggered**，将 motionEye 配置为仅保存由运动触发的图像。在 **Motion Detection** 下调整您的偏好设置。

在此设置中，您可以将 push 摄像头配置为持续重放最后一个由运动触发的事件，使用如下配置：

```yaml
camera:
  - platform: push
    name: MotionEye Outdoor
    buffer: 3
    timeout: 5
    webhook_id: my_custom_webhook_id
```

## 配置

要在您的安装中启用此摄像头，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
camera:
  - platform: push
    name: My Push Camera
    webhook_id: my_custom_webhook_id
```

{% configuration %}
name:
  description: 您希望为摄像头指定的名称。
  required: false
  type: string
  default: Push Camera
buffer:
  description: 每个事件要缓冲的图像数量。请保守设置，过大的缓冲区会耗尽系统内存。
  required: false
  type: string
  default: 1
timeout:
  description: 经过该时间后，事件将被视为已结束。
  required: false
  type: time
  default: 5 seconds
webhook_id:
  description: 用户提供的字符串，用作摄像头标识符和访问控制，应为一个较长的字符串（超过 8 个字符）。
  required: true
  type: string
field:
  description: 包含图像文件的 HTTP POST 字段
  required: false
  type: string
  default: image
{% endconfiguration %}
