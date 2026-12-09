---
description: 将 Sinch 通知添加到 Home Assistant 的说明。
ha_release: 0.101
ha_domain: sinch
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Sinch SMS** {% term integration %} 使用 [Sinch](https://www.sinch.com/products/apis/messaging/sms/) 来发送来自 Home Assistant 的通知。

## 前提条件

前往你的 [Sinch Dashboard](https://dashboard.sinch.com/sms/api/rest) 并点击“Add new REST API”。此时你应该可以获取你的 `service_plan_id` 和 `api_key`。

## 配置

要将 Sinch 添加到你的安装中，请在你的 Home Assistant {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - platform: sinch
    service_plan_id: SINCH_SERVICE_PLAN_ID
    api_key: SINCH_API_KEY
```

{% configuration %}
name:
  description: "设置可选参数 name 可以创建多个通知器。默认值为 `Sinch`。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
service_plan_id:
  description: 你的 Sinch Service Plan ID。
  required: true
  type: string
api_key:
  description: 你的 API Token。
  required: true
  type: string
default_recipient:
  description: "一个或多个电话号码。这是你默认（在动作中未指定 `target` 时）想要发送 SMS 通知消息的目标，例如 `09171234567` 或 `[09171234567, 09177654321]`。"
  required: false
  type: [string, list]
sender:
  description: 发送者的名称或号码。
  required: false
  type: string
  default: 'Home Assistant'
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

### 完整配置示例

```yaml
# Example configuration.yaml entry
notify:
  - platform: sinch
    name: Sinch
    service_plan_id: SINCH_SERVICE_PLAN_ID
    api_key: SINCH_API_KEY
    default_recipient: [PHONE_NO1, PHONE_NO2]
    sender: Home Assistant
```
