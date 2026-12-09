---
title: "MQTT 更新"
description: "有关如何在 Home Assistant 中通过 MQTT 与提供更新（Update）实体的设备进行交互的说明。"
ha_release: "2021.11"
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 更新**{% term integration %} 集成允许你将通过 MQTT 暴露已安装固件/软件及最新版本的设备作为更新（Update）实体集成到 Home Assistant 中。每当在配置的 `topic` 下收到消息时，该实体都会在 Home Assistant 中更新。

## 配置

{% include integrations/mqtt_config_methods.md item="update entity" platform="update" subentry=false %}

```yaml
# Example configuration.yaml entry
mqtt:
  - update:
      state_topic: topic-installed
      latest_version_topic: topic-latest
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
availability_topic:
  description: 用于接收可用性（在线/离线）更新的 MQTT 主题。不能与 `availability` 一起使用。
  required: false
  type: string
availability_mode:
   description: 当配置了 `availability` 时，此项控制将实体设置为 `available` 所需的条件。有效值为 `all`、`any` 和 `latest`。如果设置为 `all`，则必须在所有已配置的可用性主题上收到 `payload_available` 后，实体才会被标记为在线。如果设置为 `any`，则只需在至少一个已配置的可用性主题上收到 `payload_available`，实体就会被标记为在线。如果设置为 `latest`，则在任何已配置的可用性主题上最后收到的 `payload_available` 或 `payload_not_available` 决定可用性。
   required: false
   type: string
   default: latest
availability_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从 `availability_topic` 中提取设备的可用性。为了确定设备的可用性，该模板的结果将与 `payload_available` 和 `payload_not_available` 进行比较。"
  required: false
  type: template
command_topic:
  description: 用于发布 `payload_install` 以启动安装过程的 MQTT 主题。
  required: false
  type: string
default_entity_id:
  description: 使用 `default_entity_id` 代替名称来自动生成实体 ID。例如，`update.foobar`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，则实体 ID 将在重启或重新加载时更新。如果该实体 ID 已存在，则会在末尾加上数字创建实体 ID。在使用 `unique_id` 的情况下，`default_entity_id` 仅在首次添加实体时使用。设置后，如果实体被删除后重新添加，此项将覆盖用户自定义的实体 ID。
  required: false
  type: string
{% include integrations/mqtt_device.md %}
device_class:
  description: 更新的[设备类别（device class）](/home-assistant/integrations/update/#device-class)。`device_class` 可以为 `null`。
  required: false
  type: device_class
display_precision:
  description: 显示更新进度的小数位数。
  required: false
  type: integer
  default: 0
enabled_by_default:
  description: 控制此实体是否默认启用。设置为 `true` 时，实体立即启用并可用。设置为 `false` 时，Home Assistant 会将该实体添加为已禁用。已禁用的实体没有状态，在[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)之前，你无法在自动化或仪表盘中使用它。
  required: false
  type: boolean
  default: true
encoding:
  description: 接收载荷和发布消息的编码。设置为 `""` 可禁用对接收载荷的解码。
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
  description: "实体的[图标](/home-assistant/integrations/homeassistant/#icon)。"
  required: false
  type: icon
json_attributes_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于从在 `json_attributes_topic` 上收到的消息中提取 JSON 字典。"
  required: false
  type: template
json_attributes_topic:
  description: 用于接收 JSON 字典载荷并将其设置为实体属性的 MQTT 主题。当在此主题上收到消息时，隐含对当前选择状态的 `force_update`。
  required: false
  type: string
latest_version_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取最新版本值。如果所有更新状态值都可以从单个 JSON 载荷中提取，请使用带有 `value_template` 的 `state_topic`。"
  required: false
  type: template
latest_version_topic:
  description: 用于接收最新版本更新的 MQTT 主题。如果所有更新状态值都可以从单个 JSON 载荷中提取，请使用带有 `value_template` 的 `state_topic`。
  required: false
  type: string
message_expiry_interval:
  description: "控制 Home Assistant 发送的排队或保留消息在代理（broker）中为离线订阅者保留的时间。此选项可防止代理保留过期的消息。此选项的期望值是一个 JSON 映射，例如 `{\"days\": 1, \"hours\": 2, \"minutes\": 20, \"seconds\": 30}` 或 `{\"seconds\": 3600}`。"
  required: false
  type: map
  keys:
    days:
      description: "为离线订阅者排队或保留已发布消息的天数。"
      required: false
      type: integer
    hours:
      description: "为离线订阅者排队或保留已发布消息的小时数。"
      required: false
      type: integer
    minutes:
      description: "为离线订阅者排队或保留已发布消息的分钟数。"
      required: false
      type: integer
    seconds:
      description: "为离线订阅者排队或保留已发布消息的秒数。"
      required: false
      type: integer
name:
  description: 更新的名称。如果只有设备名称相关，可以设置为 `null`。
  required: false
  type: string
payload_install:
  description: 用于启动安装过程的 MQTT 载荷。
  required: false
  type: string
platform:
  description: 必须为 `update`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
release_summary:
  description: 发行说明或更新日志的摘要。适合作为最多 255 个字符的简短更新描述。
  required: false
  type: string
release_url:
  description: 指向可用最新版本完整发行说明的 URL。
  required: false
  type: string
retain:
  description: 发布的消息是否应带有保留（retain）标志。
  required: false
  type: boolean
  default: false
state_topic:
  description: "用于接收状态更新的 MQTT 主题。状态更新可以是 JSON，也可以是带有 `installed_version` 值的简单字符串。当检测到 JSON 载荷时，JSON 载荷的状态值应提供 `installed_version`，并可选择提供：`latest_version`、`title`、`release_summary`、`release_url` 以及 `entity_picture` URL。为了允许进度监控，JSON 消息中可以包含 `in_progress`（一个指示更新是否正在进行中的布尔值）或 `update_percentage`（一个指示进度百分比的浮点值）。"
  required: false
  type: string
title:
  description: 软件或固件更新的标题。这有助于区分设备或实体名称与已安装软件的标题。
  required: false
  type: string
unique_id:
  description: 唯一标识此更新的 ID。如果两个更新具有相同的唯一 ID，Home Assistant 将引发异常。
  required: false
  type: string
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，用于提取 `installed_version` 状态值，或将从 `state_topic` 接收的载荷渲染为有效的 JSON 载荷。"
  required: false
  type: template
visible_by_default:
  description: 控制此实体是否默认可见。设置为 false 时，该实体将被隐藏，不会出现在仪表盘上，直到你在其设置中手动将其设为可见。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

{% important %}
请确保你的主题完全匹配。`some-topic/` 和 `some-topic` 是不同的主题。
{% endimportant %}

## 示例

这是 Shelly Gen1 设备的更新实体配置示例。

```yaml
# Example configuration.yaml entry
mqtt:
  - update:
      name: "Shelly Plug S Firmware Update"
      title: "Shelly Plug S Firmware"
      release_url: "https://shelly-api-docs.shelly.cloud/gen1/#changelog"
      entity_picture: "https://brands.home-assistant.io/_/shelly/icon.png"
      state_topic: "shellies/shellyplug-s-112233/info"
      value_template: "{{ value_json['update'].old_version }}"
      latest_version_topic: "shellies/shellyplug-s-112233/info"
      latest_version_template: "{% if value_json['update'].new_version %}{{ value_json['update'].new_version }}{% else %}{{ value_json['update'].old_version }}{% endif %}"
      device_class: "firmware"
      command_topic: "shellies/shellyplug-s-112233/command"
      payload_install: "update_fw"
```

JSON 也可以用作 `state_topic` 载荷。请注意，此功能还允许你处理并显示实时进度信息。

{% raw %}

```json
{
  "installed_version": "1.21.0",
  "latest_version": "1.22.0",
  "title": "Device Firmware",
  "release_url": "https://example.com/release",
  "release_summary": "A new version of our amazing firmware",
  "entity_picture": "https://example.com/icon.png"
}
```

{% endraw %}

简单的进度状态更新示例：

{% raw %}

```json
{
  "installed_version": "1.21.0",
  "latest_version": "1.22.0",
  "title": "Device Firmware",
  "release_url": "https://example.com/release",
  "release_summary": "A new version of our amazing firmware",
  "entity_picture": "https://example.com/icon.png",
  "in_progress": true
}
```

{% endraw %}

更新百分比状态更新示例：

{% raw %}

```json
{
  "installed_version": "1.21.0",
  "latest_version": "1.22.0",
  "title": "Device Firmware",
  "release_url": "https://example.com/release",
  "release_summary": "A new version of our amazing firmware",
  "entity_picture": "https://example.com/icon.png",
  "update_percentage": 78
}
```

{% endraw %}

发布 `null` 以重置更新百分比状态：

{% raw %}

```json
{
  "installed_version": "1.22.0",
  "latest_version": "1.22.0",
  "title": "Device Firmware",
  "release_url": "https://example.com/release",
  "release_summary": "A new version of our amazing firmware",
  "entity_picture": "https://example.com/icon.png",
  "update_percentage": null
}
```

{% endraw %}

JSON 中的值是可选的，但必须在以下架构（schema）中有效：

{% configuration %}
installed_version:
  description: 已安装的软件或固件版本。
  required: false
  type: string
latest_version:
  description: 可用的最新软件或固件版本。
  required: false
  type: string
title:
  description: 可用软件或固件更新的标题。
  required: false
  type: string
release_summary:
  description: 可用软件或固件更新的摘要。
  required: false
  type: string
release_url:
  description: 指向软件发行说明的 URL。
  required: false
  type: string
entity_picture:
  description: 指向更新图像的 URL，将用作实体图片。
  required: false
  type: string
in_progress:
  description: 用于报告更新是否正在进行中的布尔值。
  required: false
  default: false
  type: boolean
update_percentage:
  description: 用于报告更新过程的 0 到 100 之间的数字。`null` 值会重置进行中状态。
  required: false
  type: ["integer", "float"]
{% endconfiguration %}

对于上述 JSON 载荷示例，`update` 实体配置应如下所示：

```yaml
# Example configuration.yaml entry
mqtt:
  - update:
      name: "Amazing Device Update"
      title: "Device Firmware"
      state_topic: "amazing-device/state-topic"
      device_class: "firmware"
      command_topic: "amazing-device/command"
      payload_install: "install"
```

如果设备/服务以 JSON 格式发送数据但架构不同，可以使用 `value_template` 来重新格式化 JSON。

{% raw %}

```json
{
  "installed_ver": "2022.11",
  "new_ver": "2022.12"
}
```

{% endraw %}

对于上述 JSON 载荷，`update` 实体配置应如下所示：

```yaml
# Example configuration.yaml entry
mqtt:
   update:
      name: "Amazing Device Update"
      title: "Device Firmware"
      state_topic: "amazing-device/state-topic"
      value_template: "{{ {'installed_version': value_json.installed_ver, 'latest_version': value_json.new_ver } | to_json }}"
      device_class: "firmware"
      command_topic: "amazing-device/command"
      payload_install: "install"
```
