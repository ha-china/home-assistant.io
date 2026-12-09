---
description: "有关如何将 Signal Messenger 集成到 Home Assistant 的说明。"
ha_release: 0.104
ha_domain: signal_messenger
related:
  - docs: /docs/configuration/
    title: Configuration file
---
**Signal Messenger** {% term integration %} 使用 [Signal Messenger REST API](https://github.com/bbernhard/signal-cli-rest-api) 将来自 Home Assistant 的通知发送到您的 Android 或 iOS 设备。

## 设置

要求如下：

- 您需要设置 Signal Messenger REST API。
- 您需要一个备用电话号码来注册 Signal Messenger 服务。

请按照这些[说明](https://github.com/bbernhard/signal-cli-rest-api/blob/master/doc/HOMEASSISTANT.md)来设置 Signal Messenger REST API。

## 配置

要使用 Home Assistant 发送 Signal Messenger 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}
```yaml
# Example configuration.yaml entry for Signal Messenger 
notify:
  - name: signal
    platform: signal_messenger
    url: "http://127.0.0.1:8080" # the URL where the Signal Messenger REST API is listening 
    number: "YOUR_PHONE_NUMBER" # the sender number
    recipients: # one or more default recipients (can be overwritten per message)
      - "RECIPIENT1"
```
电话号码和 Signal Messenger 群组都可以添加到默认的 `recipients` 列表中。
但是，无法在单个通知器中混合使用电话号码和 Signal Messenger 群组。
如果您希望在默认的 `recipients` 列表中同时包含单独的电话号码和 Signal Messenger 群组，
则需要创建单独的通知器。

要获取 Signal Messenger 群组 ID，请参阅[本指南]( https://github.com/bbernhard/signal-cli-rest-api/blob/master/doc/HOMEASSISTANT.md)。

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  type: string
  default: notify
url:
  description: Signal Messenger REST API 监听传入请求的 URL。
  required: true
  type: string
number:
  description: 发送方号码。
  required: true
  type: string
recipients:
  description: 默认接收者列表（电话号码或 Signal Messenger 群组 ID）。可以为单条消息覆盖此列表。
  required: true
  type: list
  items:
    type: string
{% endconfiguration %}


## 通知动作

### 示例

以下是一些关于如何使用此集成从自动化中发送通知的示例。

#### 文本消息
```yaml
...
actions:
  - action: notify.NOTIFIER_NAME
    data:
      message: "That's an example that sends a simple text message to the recipients specified in the configuration.yaml. If text mode is 'styled', you can use *italic*, **bold** or ~strikethrough~ ."
      # optional: custom recipients list
      target:
        - '+4917011111111'
      # optional: formatted mode
      data:
        text_mode: styled
```
| 属性 | 可选   | 默认                                         | 描述                                                                                                       |
|-----------|------------|-------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| target    | *可选* | 通过 `recipients` 为 `notify` 配置的值 | 一个字符串列表，其中包含完整格式的电话号码（包括国家前缀）或 Signal 群组 ID |

| 数据属性 | 可选 | 默认 |描述                                                                                                                                                                                          |
|----------------| -------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `text_mode`    | *可选* | normal | 接受的值为 `normal` 或 `styled`。如果设置为 `styled`，将启用额外的文本格式（*`*italic*`*、`**bold**` 和 ~~`~strikethrough~`~~）。 |

#### 带附件的文本消息

此示例假设您已在 Home Assistant Operating System 的默认 `www` 文件夹中存储了一张图片。
```yaml
...
actions:
  - action: notify.NOTIFIER_NAME
    data:
      message: "Alarm in the living room!"
      data:
        attachments:
          - "/config/www/surveillance_camera.jpg"
        text_mode: styled
```
| 数据属性   | 可选 | 默认 |描述                                                                                                                                                                                          |
| ----------- | -------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attachments` | **必填** | -  | 要附加的文件路径列表。 |
| `text_mode` | *可选* | normal | 接受的值为 `normal` 或 `styled`。如果设置为 `styled`，将启用额外的文本格式（*`*italic*`*、`**bold**` 和 ~~`~strikethrough~`~~）。 |
#### 从 URL 发送带附件的文本消息
```yaml
...
actions:
  - action: notify.NOTIFIER_NAME
    data:
      message: "Person detected on Front Camera!"
      data:
        verify_ssl: false
        urls:
          - "http://homeassistant.local/api/frigate/notifications/<event-id>/thumbnail.jpg"
        text_mode: styled
```
| 数据属性 | 可选 | 默认 | 描述 |
| ----------- | -------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `urls` | **必需** | -  | 要附加的文件 URL 列表。 |
| `verify_ssl` | *可选* | true  | 接受的值为 `true`、`false`。您可以将其设置为 `false` 以忽略 SSL 错误。 |
| `text_mode` | *可选* | normal | 接受的值为 `normal` 或 `styled`。如果设置为 `styled`，则会启用额外的文本格式（*`*italic*`*、`**bold**` 和 ~~`~strikethrough~`~~）。 |

**注意：**

- 要附加来自 Home Assistant 外部的文件，URL 必须可访问，并已添加到 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls) 列表中。

- 通过 URL 获取的附件大小限制为 50MB。

## 向 Signal 发送消息以触发事件

您可以将 Signal Messenger REST API 用作 Home Assistant 触发器。在本例中，我们将制作一个简单的聊天机器人。如果您向与 Signal Messenger REST API 关联的 Signal 账户发送任何内容，自动化就会被触发，条件是号码（属性 source）正确，随后执行动作，回发一条内容为"已收到消息！"的 Signal 通知。

为此，请确保附加组件的 `mode` 参数设置为 `native` 或 `normal`，然后编辑 Home Assistant 的配置，添加一个 [RESTful 资源](/home-assistant/integrations/rest/)，如下所示：
```yaml
- resource: "http://127.0.0.1:8080/v1/receive/<number>"
  headers:
    Content-Type: application/json
  sensor:
    - name: "Signal message received"
      value_template: "{{ value_json[0].envelope.dataMessage.message }}" #this will fetch the message
      json_attributes_path: $[0].envelope
      json_attributes:
        - source #using attributes you can get additional information, in this case, the phone number.
```
您可以创建如下自动化：
```yaml
...
triggers:
  - trigger: state
    entity_id:
      - sensor.signal_message_received
    attribute: source
    to: "<yournumber>"
actions:
  - action: notify.signal
    data:
      message: "Message received!"
```
**注意** 如果附加组件的 `mode` 参数设置为 `json-rpc`，那么您可以在 Home Assistant 的配置中使用 [signal-api-receiver](https://github.com/kalbasit/signal-api-receiver) 来接收来自 Signal 的消息，如下所示：
```yaml
- resource: "http://127.0.0.1:8105/receive/pop"
  sensor:
    - name: "Signal message received"
      value_template: >
        {{ value_json['envelope']['dataMessage']['message'] }}
      json_attributes_path: envelope
      json_attributes:
        - source
        - sourceNumber
        - sourceUuid
        - sourceDevice
        - timestamp
```
