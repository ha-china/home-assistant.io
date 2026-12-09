---
title: "MQTT 图像"
description: "有关如何在 Home Assistant 中将 MQTT 图像消息用作图像的说明。"
ha_release: 2023.7
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 图像**{% term integration %}允许您将通过 MQTT 发送的图像文件内容作为图像集成到 Home Assistant 中。
`image` 平台是 `camera` 平台的简化版本，只接受图像。
每当收到配置中 `image_topic` 下的消息时，Home Assistant 中显示的图像也会随之更新。在 `image_topic` 上收到的消息应包含图像文件的完整内容，例如 JPEG 图像，且不含任何额外的编码或元数据。

这可以与能够通过 MQTT 发送图像的应用程序或服务配合使用。

另一种设置方式是使用 `url_topic` 选项来接收新图片的图像 URL 以进行显示。

## 配置

{% include integrations/mqtt_config_methods.md item="image entity" platform="image" subentry=true %}

```yaml
# Example configuration.yaml entry
mqtt:
  - image:
      url_topic: mynas/status/url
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
      description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
      required: false
      type: template
availability_mode:
  description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上都收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 将决定可用性。
  required: false
  type: string
  default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，此模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
content_type:
  description: 在 `image_topic` 上收到的图像数据消息的内容类型。此选项不能与 `url_topic` 一起使用，因为内容类型是在下载图像时确定的。
  required: false
  type: string
  default: image/jpeg
default_entity_id:
  description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`image.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在首次添加实体时使用。设置后，如果实体被删除后重新添加，这将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为禁用状态。禁用的实体没有状态，在您[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，无法在自动化或仪表盘中使用。
  required: false
  type: boolean
  default: true
encoding:
  description: 收到的载荷的编码。设置为 `""` 可禁用对传入载荷的解码。使用 `image_encoding` 可在 `image_topic` 上启用 `Base64` 解码。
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
  description: 收到的图像载荷的编码。设置为 `"b64"` 可启用图像载荷的 base64 解码。如果未设置，图像载荷必须是原始二进制数据。
  required: false
  type: string
image_topic:
  description: 用于订阅以接收要下载的图像的图像载荷的 MQTT 主题。请确保将 `content_type` 选项设置为相应的内容类型。此选项不能与 `url_topic` 选项一起使用，但这两个选项中至少需要设置一个。
  required: exclusive
  type: string
json_attributes_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上收到的消息中提取 JSON 字典。
  required: false
  type: template
json_attributes_topic:
  description: 用于订阅以接收 JSON 字典载荷并将其设置为传感器属性的 MQTT 主题。当在此主题上收到消息时，意味着会强制更新（`force_update`）当前传感器状态。
  required: false
  type: string
name:
  description: 图像的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
unique_id:
  description: 唯一标识此图像的 ID。如果两个图像具有相同的唯一 ID，Home Assistant 将引发异常。与基于设备的发现一起使用时为必填项。
  required: false
  type: string
url_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `url_topic` 上收到的消息中提取图像 URL。
  required: false
  type: template
url_topic:
  description: 用于订阅以接收图像 URL 的 MQTT 主题。可以使用 `url_template` 选项从消息中提取 URL。`content_type` 将在下载图像时确定。此选项不能与 `image_topic` 选项一起使用，但这两个选项中至少需要设置一个。
  required: exclusive
  type: string
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，该实体将被隐藏，不会显示在仪表盘上，直到您在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

### 从 URL 接收图像的示例

将以下配置添加到您的 {% term "`configuration.yaml`" %} 中。

要进行测试，请从控制台向该主题发布一个图像 URL：

```shell
mosquitto_pub -h <mqtt_broker> -t mynas/status/url -m "https://brands.home-assistant.io/_/homeassistant/logo.png"
```

```yaml
# Example configuration.yaml entry
mqtt:
  - image:
      url_topic: mynas/status/url
```

### 从文件接收图像的示例

将以下配置添加到您的 {% term "`configuration.yaml`" %} 中。

要进行测试，请从控制台向该主题发布一个图像 URL：

```shell
mosquitto_pub -h <mqtt_broker> -t mynas/status/file -f <logo.png>
```

```yaml
# Example configuration.yaml entry
mqtt:
  - image:
      image_topic: mynas/status/file
      content_type: image/png
```
