---
description: 使用 Sighthound Cloud 检测人员。
ha_release: 0.105
ha_domain: sighthound
related:
  - docs: /docs/configuration/
    title: 配置文件
---

使用 [Sighthound Cloud](https://www.sighthound.com/products/cloud) 检测摄像头图像中的人员。Sighthound Developer 层级（非商业用途免费）每月允许处理 5000 张图像。如果您每月需要更多处理量，则需要注册生产账户（例如 Basic 或 Pro 账户）。

此{% term integration %}（集成）添加了一个图像处理实体（entity），其状态（state）为图像中检测到的人数。每检测到一个人，就会触发一个 `sighthound.person_detected` 事件。事件数据包括触发该事件的图像处理实体的 entity_id，以及围绕被检测人员的边界框。

如果配置了 `save_file_folder`，则每次新检测到人员时，会在配置的文件夹中保存一张名为 `sighthound_{camera_name}_latest.jpg` 的标注图像（如果该文件不存在则保存，如果已存在则覆盖）。保存的图像显示围绕被检测人员的边界框，可以通过 [Local File](/home-assistant/integrations/local_file/) 摄像头在 Home Assistant 前端显示，并用于通知。如果 `save_timestamped_file` 配置为 `true`，则标注图像将以包含检测时间的文件名保存。

**注意**，默认情况下此{% term integration %}不会自动扫描图像，而是需要您调用 `image_processing.scan` 动作（action），例如使用由移动侦测触发的自动化（automation）。

## 配置

要在您的安装中启用此{% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
image_processing:
  - platform: sighthound
    api_key: "MY_API_KEY"
    source:
      - entity_id: camera.my_cam
```

{% configuration %}
api_key:
  description: 您的 Sighthound Cloud API 密钥。
  required: true
  type: string
account_type:
  description: 如果您拥有付费账户，请使用 `prod`。
  required: false
  type: string
save_file_folder:
  description: 保存标注图像的文件夹。
  required: false
  type: string
save_timestamped_file:
  description: 在文件名中保存带有检测时间的已处理图像。需要配置 save_file_folder。
  required: false
  default: false
  type: boolean
source:
  description: 图像来源列表。
  required: true
  type: map
  keys:
    entity_id:
      description: 用于获取图片的摄像头实体 ID。
      required: true
      type: string
    name:
      description: 此参数允许您覆盖 `image_processing` 实体的名称。
      required: false
      type: string
{% endconfiguration %}

要验证集成是否正常，请检查是否出现了新实体 `image_processing.sighthound_my_cam`。

## 处理图像

当您想要处理图像时，必须调用 `image_processing.scan` 动作，并监听 `sighthound.person_detected` 和/或 `sighthound.vehicle_detected` 事件。

一个使用两个自动化的示例：

- 第一个自动化在检测到移动时触发。它调用 `image_processing.scan` 动作，将摄像头图像发送到 sighthound 服务器进行处理。

- 第二个自动化由 `sighthound.vehicle_detected` 事件触发。它向手机发送通知。

```yaml
# Example automations.yaml entry
- alias: "Entrance motion image processing"
  description: "Send a camera image to sighthound, when motion is detected at the entrance"
  triggers:
    - trigger: device
      type: motion
      device_id: YOUR_DEVICE_ID
      entity_id: binary_sensor.my_motion_sensor
      domain: binary_sensor
  actions:
    - action: image_processing.scan
      target:
        entity_id: image_processing.sighthound_my_cam

- alias: "Arriving vehicle notification"
  description: "Send a notification to a phone, when a vehicle is detected at the entrance"
  triggers:
    - trigger: event
      event_type: sighthound.vehicle_detected
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Somebody has just arrived by car."
```
