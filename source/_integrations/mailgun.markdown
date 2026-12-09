---
description: 有关如何将 Mailgun 邮件通知添加到 Home Assistant 的说明。
ha_release: 0.38
ha_domain: mailgun
---

要能够接收来自 Mailgun 的 webhook，您的 Home Assistant 实例需要可以从互联网访问，并且您需要[配置](/home-assistant/integrations/homeassistant/#allowlist_external_urls)外部 URL。

要进行设置，请进入配置界面中的集成页面并找到 Mailgun。点击配置。按照屏幕上的说明配置 Mailgun。

您将获得以下格式的 URL：`https://<home-assistant-domain>/api/webhook/9940e99a26fae4dcf6fe0a478124b6b58b578ea4c55c9a584beb1c9f5057bb91`。要接收来自 Mailgun 的 webhook，您需要在 Mailgun 控制面板的 Webhooks 选项卡中将该 URL 提供为回调 URL。

目前 Home Assistant 支持以下设备类型：

- [通知](#notifications)。

## 配置

```yaml
# Example configuration.yaml entry
mailgun:
  domain: EXAMPLE.COM
  api_key: YOUR_API_KEY
```

{% configuration %}
domain:
  description: 发送邮件时使用的域名。需要是您设置的第一个自定义域名。
  required: true
  type: string
api_key:
  description: 这是在您的 Mailgun 账户中生成的 API 令牌。
  required: true
  type: string
sandbox:
  description: "（**已弃用**）是否使用沙箱域名发送外发邮件。由于 `domain` 项是必填的，应将其设置为沙箱域名，因此不需要此项。"
  required: false
  default: false
  type: boolean
{% endconfiguration %}

来自 Mailgun 的事件将作为事件在 Home Assistant 中可用，并以 `mailgun_message_received` 触发。[Mailgun 指定的数据](https://documentation.mailgun.com/en/latest/api-events.html#event-structure)将作为事件数据提供。您可以使用此事件来触发自动化。

然后，您可以通过以下自动化来使用该信息：

```yaml
automation:
  triggers:
    - trigger: event
      event_type: mailgun_message_received
      event_data:
        action: call_service
  actions:
    - action: light.turn_on
      target:
        entity_id: light.office
```

## 通知

Mailgun 通知动作允许您通过 Mailgun 的 REST API 发送电子邮件。它需要先设置 [Mailgun 组件](#configuration)。

### 通知配置

```yaml
# Example configuration.yaml entry
notify:
  - name: mailgun
    platform: mailgun
    recipient: CHANGE@EXAMPLE.COM
```

{% configuration %}
name:
  description: "可选参数 name 允许创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
recipient:
  description: 收件人的电子邮件地址。
  required: true
  type: string
sender:
  description: 发件人的电子邮件地址。
  required: false
  default: "`hass@DOMAIN`，其中 `DOMAIN` 是外发邮件域名，由 `domain` 配置项定义。"
  type: string
{% endconfiguration %}

### 自动化示例

以下自动化通过发送一封带有两个附件的电子邮件来响应事件。

```yaml
# Example automation using Mailgun notifications
automation:
  triggers:
    - trigger: event
      event_type: SPECIAL_EVENT
  actions:
    - action: notify.mailgun
      data:
        title: "Something special has happened"
        message: "This a test message from Home Assistant"
        data:
          images:
            - /home/pi/pic_test1.png
            - /home/pi/pic_test2.png
```
