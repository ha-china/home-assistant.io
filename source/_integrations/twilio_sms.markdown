---
description: 将 Twilio SMS 通知添加到 Home Assistant 的说明。
ha_release: '0.20'
ha_domain: twilio_sms
---

**Twilio SMS** {% term integration %} 集成由 [Twilio](https://twilio.com) 提供支持，可通过 SMS 发送通知。


## 前提条件

- 首先设置 [Twilio](/home-assistant/integrations/twilio/) 集成。
- 如果您计划向美国收件人发送消息，请在设置此集成之前查看 [Twilio 的消息注册要求](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc)。Twilio 不接受个人用途的消息程序（例如仅发送给自己、家人或朋友的消息）进行 A2P 10DLC 注册或免费电话验证。详情请参阅 [Twilio 的个人用途限制](https://www.twilio.com/docs/api/errors/30532)。

## 配置

要在您的安装中使用此通知平台，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: twilio_sms
    from_number: E164_PHONE_NUMBER or SENDER_ID
```

{% configuration %}
from_number:
  description: 一个 [E.164](https://en.wikipedia.org/wiki/E.164) 格式的电话号码，例如 +14151234567。更多信息请参阅 [Twilio 的电话号码格式指南](https://help.twilio.com/articles/223183008)。也可以使用发件人 ID 代替电话号码。发件人 ID 必须按照 Twilio 的准则进行格式化。更多信息请参阅 [Twilio 的发件人 ID 指南](https://help.twilio.com/articles/223181348-Getting-started-with-Alphanumeric-Sender-ID)。请注意，并非所有国家/地区都支持发件人 ID。更多信息请参阅 [Twilio 的支持国家/地区页面](https://help.twilio.com/articles/223133767-International-support-for-Alphanumeric-Sender-ID)。
  required: true
  type: string
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: "`notify`"
  type: string
{% endconfiguration %}

### 用法

Twilio 是一个通知平台，因此可以通过调用 notify 动作来控制它，[具体描述见此处](/home-assistant/integrations/notify/)。它会向通知 **target** 中的所有 E.164 电话号码发送通知。关于电话号码的格式，请参阅上文关于 `from_number` 配置变量的说明。也可以使用 `whatsapp:+123456789` 向 Whatsapp 用户发送通知。

可以通过设置可选的 `media_url` 变量在消息中包含媒体。根据 Twilio 文档，仅支持 `.gif`、`.png` 或 `.jpeg` 内容，并且此功能[仅在美国和加拿大受支持。][mms]

[mms]: https://www.twilio.com/docs/sms/send-messages#include-media-in-your-messages

```yaml
# Example automation notification entry
automation:
  - alias: "The sun has set"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: notify.twilio_sms
        data:
          message: "The sun has set"
          target:
            - '+14151234567'
            - '+15105555555'
          data:
            media_url:
              - "https://www.home-assistant.io/images/supported_brands/home-assistant.png"
```
