---
description: 关于如何将 ClickSend 文本转语音（TTS）通知添加到 Home Assistant 的说明。
ha_release: 0.55
ha_domain: clicksend_tts
---

**ClickSend TTS** {% term integration %} 使用 [ClickSend](https://clicksend.com) 从 Home Assistant 发送文本转语音（TTS）通知。

创建账户后，你现在应该能够[在此处](https://dashboard.clicksend.com/account/subaccounts)获取你的 `username` 和 `api_key`。

要将 ClickSend 添加到你的安装中，请在你的 Home Assistant {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
notify:
  - platform: clicksend_tts
    username: CLICKSEND_USERNAME
    api_key: CLICKSEND_API_KEY
    recipient: PHONE_NO
```

{% configuration %}
name:
  description: "设置可选参数 name 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  default: clicksend_tts
  type: string
username:
  description: 你的用户名（可能是你的电子邮箱地址）。
  required: true
  type: string
api_key:
  description: 你的 API 密钥。
  required: true
  type: string
recipient:
  description: 符合 [E.164](https://en.wikipedia.org/wiki/E.164) 格式的电话号码，例如 `+14151234567`。这是你希望通过 TTS 呼叫并通知的电话号码，更多信息请参阅 [ClickSend 文档](https://developers.clicksend.com/docs/messaging/voice-messaging/other/send-voice-message)。
  required: true
  type: string
language:
  description: 用于将消息转换为音频的语言。可接受的值请参见 [ClickSend 文档](https://developers.clicksend.com/docs/messaging/voice-messaging/other/send-voice-message)。
  required: false
  default: en-us
  type: string
voice:
  description: 用于向接收者播放消息的声音。允许的值为 `female` 或 `male`。
  required: false
  default: female
  type: string
{% endconfiguration %}

### 用法

ClickSend 是一个通知平台，因此可以通过调用通知动作来控制它，[具体方法见此处](/home-assistant/integrations/notify/)。它会向你配置为 **recipient** 的 E.164 电话号码发送通知。

```yaml
alias: "The sun has set"
triggers:
  - trigger: sun.sunset
actions:
  - action: notify.clicksend_tts
    data:
      message: "The sun has set"
```
