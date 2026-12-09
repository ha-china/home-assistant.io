---
description: 有关如何向 Home Assistant 添加 Twilio Call 通知的说明。
ha_release: 0.37
ha_domain: twilio_call
---

**Twilio Call** {% term integration %} 集成支持通过由 [Twilio](https://twilio.com) 提供的语音发送通知。传递的消息将由文本转语音（Text-to-speech）服务朗读。

前提是您已经设置好了 [Twilio](/home-assistant/integrations/twilio/)。

## 配置

要在您的安装中使用此通知平台，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: twilio_call
    from_number: "E164_PHONE_NUMBER"
```

{% configuration %}
from_number:
  description: "一个 [E.164](https://en.wikipedia.org/wiki/E.164) 格式的电话号码，例如 `+14151234567`。请务必将号码放在引号中，因为 YAML 会将以 `+` 开头的未加引号的数字读取为整数并丢弃 `+`。有关电话号码格式的更多信息，请参阅 [Twilio 电话号码格式指南](https://www.twilio.com/help/faq/phone-numbers/how-do-i-format-phone-numbers-to-work-internationally)。"
  required: true
  type: string
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: "`notify`"
  type: string
{% endconfiguration %}

### 用法

Twilio 是一个通知平台，因此可以通过调用 notify 动作来控制它，[具体说明见此处](/home-assistant/integrations/notify/)。它会向通知 **target** 中的所有 E.164 电话号码发送通知。有关电话号码格式的信息，请参阅上文关于 `from_number` 配置变量的说明。

```yaml
# Example automation notification entry
automation:
  - alias: "The sun has set"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: notify.twilio_call
        data:
          message: "The sun has set"
          target:
            - "+14151234567"
            - "+15105555555"
```
