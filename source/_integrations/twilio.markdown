---
description: 有关如何向 Home Assistant 添加 Twilio 通知的说明。
ha_release: '0.40'
ha_domain: twilio
---

**Twilio** {% term integration %} 集成（integration）支持通过 [Twilio](https://twilio.com) 发送短信通知以及发起电话呼叫。

您可以在 [Twilio](https://twilio.com) 网站上注册免费试用账户，向已验证的电话号码进行免费通话。
通话时长限制为 10 分钟，并且会在您的消息播放前先播放一段简短的试用提示。升级后的账户则没有此限制。

## 配置

要在您的安装中使用此通知集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
twilio:
  account_sid: ACCOUNT_SID_FROM_TWILIO
  auth_token: AUTH_TOKEN_FROM_TWILIO
```

{% configuration %}
account_sid:
  description: "您的 Twilio Account SID，可在您的[控制台](https://www.twilio.com/console)中找到。它以字母 `AC` 开头。"
  required: true
  type: string
auth_token:
  description: "您的 Twilio AUTH TOKEN，可在您的[控制台](https://www.twilio.com/console)中找到。它应该就在您找到 `account_sid` 的位置的下方。"
  required: true
  type: string
{% endconfiguration %}

### 用法

在配置好 Twilio 基础集成之后，添加并配置 [Twilio SMS](/home-assistant/integrations/twilio_sms) 和 [Twilio Phone](/home-assistant/integrations/twilio_call) 中的一个或两个集成，即可使用通知功能。

为了能够接收来自 Twilio 的事件，您的 Home Assistant 实例需要可以从互联网访问，并且您需要在 Home Assistant 中[配置](/home-assistant/integrations/homeassistant/#external_url)外部 URL。

要进行设置，请前往配置界面中的集成页面并找到 Twilio。点击配置，然后按照屏幕上的说明完成 Twilio 的配置。

您将获得一个如下格式的 URL：`https://<home-assistant-domain>/api/webhook/9940e99a26fae4dcf6fe0a478124b6b58b578ea4c55c9a584beb1c9f5057bb91`。要生成入站事件，您必须[在 Twilio 中配置您的 Webhook](https://www.twilio.com/docs/glossary/what-is-a-webhook)：
 - 前往您的 Twilio [控制台](https://www.twilio.com/console)。
 - 在 **phone numbers**（电话号码）> **manage**（管理）> **active numbers**（已启用号码）>（选择号码）> **configure**（配置）下。
 - 将您的 URL 粘贴到 **A call comes in**（来电呼入）和 **A message comes in**（消息到达）的 Webhook URL 输入框中并保存。

来自 Twilio 的事件将作为 Home Assistant 中的事件提供，并以 `twilio_data_received` 触发。Twilio 指定的数据将作为事件数据提供。您可以使用此事件来触发自动化（automation）。

以下是一个示例：

```yaml
automation:
  triggers:
    - trigger: event
      event_type: twilio_data_received
      event_data:
        From: '+1XXXXXXXXXXX'
        To: '+1YYYYYYYYYYY'
        CallStatus: ringing
        Direction: inbound
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.garage_door
```

上面的示例会在号码 `+1XXXXXXXXXXX` 呼叫 `+1YYYYYYYYYYY` 时打开车库门（前提是 `+1YYYYYYYYYYY` 是您在 Twilio 中注册的号码之一）。

一个短信处理器的示例：

```yaml
alias: "Twilio incoming"
triggers:
  - trigger: event
    event_type: twilio_data_received
actions:
  - variables:
      sender: |
        {{ trigger.event.data.From }}
      message: |
        {{ trigger.event.data.Body }}
  - action: notify.persistent_notification
    data:
      message: |
        incoming twilio message from {{sender}}: {{ message }}
        all event data: {{ trigger.event.data }}
```
