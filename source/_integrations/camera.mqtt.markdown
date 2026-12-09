---
title: "MQTT 摄像头"
description: "在 Home Assistant 中使用 MQTT 图像消息作为摄像头的说明。"
ha_release: 0.43
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 摄像头**{% term integration %}允许您将通过 MQTT 发送的图像文件内容作为摄像头集成到 Home Assistant 中。每当在配置的 `topic` 下收到消息时，Home Assistant 中显示的图像也会随之更新。在 `topic` 上收到的消息应包含图像文件的完整内容，例如 JPEG 图像，且不包含任何额外的编码或元数据。

这可以与能够通过 MQTT 发送图像的应用程序或服务配合使用。

## 配置

{% include integrations/mqtt_config_methods.md item="camera" platform="camera" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - camera:
      topic: zanzito/shared_locations/my-device
```

上面的示例配置可以通过从控制台向该主题发布图像来进行测试：

```shell
mosquitto_pub -h <mqtt_broker> -t zanzito/shared_locations/my-device -f <camera_imaga.jpg>
```

{% configuration %}
availability:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题列表。不能与 `availability_topic` 一起使用。
  required: false
  type: list
  keys:
    payload_available:
      description: 表示可用状态的载荷。
      required: false
      type: string
      default: online
    payload_not_available:
      description: 表示不可用状态的载荷。
      required: false
      type: string
      default: offline
    topic:
      description: 用于接收可用性（在线/离线）更新的 MQTT 主题。
      required: true
      type: string
    value_template:
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 将决定实体的可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`camera.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾添加数字来创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。设置后，如果实体被删除后重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用状态。已禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收到的载荷的编码。设置为 `""` 可禁用对传入载荷的解码。使用 `image_encoding` 可在 `topic` 上启用 `Base64` 解码。
  required: false
  type: string
  default: "utf-8"
entity_category:
  description: 实体的[类别](https://contributors.home-assistant.io/core/entities/entity-class/#generic-properties)。
  required: false
  type: string
entity_picture:
  description: "实体的图片 URL。"
  required: false
  type: string
icon:
  description: 实体的[图标](/home-assistant/integrations/homeassistant/#icon)。
  required: false
  type: icon
image_encoding:
  description: 接收到的图像载荷的编码。设置为 `"b64"` 可启用图像载荷的 base64 解码。如果未设置，图像载荷必须是原始二进制数据。
  required: false
  type: string
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。当在此主题上收到消息时，意味着会强制更新（`force_update`）当前传感器状态。
  required: false
  type: string
name:
  description: 摄像头的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
topic:
  description: 要订阅的 MQTT 主题。
  required: true
  type: string
unique_id:
  description: 唯一标识此摄像头的 ID。如果两个摄像头具有相同的唯一 ID，Home Assistant 将引发异常。基于设备的发现（device-based discovery）时必须提供。
  required: false
  type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，实体将被隐藏，不会出现在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}
