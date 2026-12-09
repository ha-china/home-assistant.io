---
description: 将 MessageBird 通知添加到 Home Assistant 的说明。
ha_release: 0.16
ha_domain: message_bird
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MessageBird** {% term integration %} 集成使用 [MessageBird](https://www.messagebird.com/) 以短信形式向您的手机发送通知。

## 设置

前往 [MessageBird](https://www.messagebird.com/) 获取您的 API 密钥。

## 配置

要在您的安装中启用 MessageBird 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: message_bird
    api_key: YOUR_API_KEY
```

{% configuration %}
api_key:
  description: 您的 MessageBird API 密钥。
  required: true
  type: string
name:
  description: 设置可选参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: notify
  type: string
sender:
  description: 设置可选参数 `sender`。这将是短信的发送者。可以是电话号码（例如 `+4915112345678`），也可以是最长 11 个字符的文本。
  required: false
  default: HA
  type: string
{% endconfiguration %}

### 用法

MessageBird 是一个通知平台，因此可以通过调用 notify 动作来控制它，[具体说明见此处](/home-assistant/integrations/notify/)。它会向指定的手机号码发送通知。

#### 动作数据示例

```json
{
  "message": "A message for many people",
  "target": [ "+49123456789", "+43123456789" ]
}
```
