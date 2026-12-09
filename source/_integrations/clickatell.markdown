---
description: 有关如何将 Clickatell 通知添加到 Home Assistant 的说明。
ha_release: 0.56
ha_domain: clickatell
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Clickatell** {% term integration %} 使用 [Clickatell](https://www.clickatell.com) 从 Home Assistant 发送短信通知。

## 设置

前往 [Clickatell SMS Platform Portal](https://portal.clickatell.com/#/) 部分，创建一个新的短信集成。创建集成需要填写三个界面的信息。请确保以下事项：

1. 为新集成指定一个标识名称。
2. 确保将其设置为“生产”用途。
3. 选择“HTTP”作为您的 API 类型。
4. 确保您选择的消息类型为“单向消息”。
5. 注意国际号码格式选项，因为这会影响您提供的电话号码的结构。
6. 完成详细信息输入后，系统会生成一个 API 密钥。请复制该 API 密钥。

## 配置

要将 Clickatell 添加到您的安装中，请将以下内容添加到您的 Home Assistant {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - platform: clickatell
    name: USER_DEFINED_NAME
    api_key: CLICKATELL_API_KEY
    recipient: PHONE_NO
```

{% configuration %}
name:
  description: 设置可选参数 name 可以创建多个通知器。通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  default: clickatell
  type: string
api_key:
  description: 您的 Clicktell API 密钥。
  required: true
  type: string
recipient:
  description: 您的电话号码。这是您希望发送通知短信消息的目标号码，例如 `61444333444`。
  required: true
  type: string
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
