---
description: 有关如何将 Synology Chat 机器人通知添加到 Home Assistant 的说明。
ha_release: 0.65
ha_domain: synology_chat
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Synology Chat** {% term integration %} 允许您以 Synology Chat 机器人的身份向您的 [Synology Chat](https://www.synology.com/en-us/dsm/feature/chat) 安装发送通知。

要配置 Synology Chat 机器人，首先必须创建一个 [Synology Chat 集成传入 Webhook](https://www.synology.com/en-us/knowledgebase/DSM/tutorial/Collaboration/How_to_configure_webhooks_and_slash_commands_in_Chat_Integration#t2.1)。完成后，您将获得一个 Webhook URL。这是 Home Assistant 配置中所需要的。

要在您的安装中启用 Synology Chat 通知，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - platform: synology_chat
    name: hass_synchat
    resource: https://example.your.synology.com/webapi/entry.cgi?api=SYNO.Chat.External&method=incoming&version=1&token=ABCDEFG
```

{% configuration %}
name:
  description: "设置参数 `name` 可以创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: true
  type: string
verify_ssl:
  description: 如果需要关闭 HTTPS 资源的 SSL/TLS 验证（用于自签名证书）。
  required: false
  type: boolean
  default: true
resource:
  description: 传入 Webhook 的 URL。
  required: true
  type: string
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

一个完整的动作示例：

```json
{"message": "This is a test message", 
 "data":{
     "file_url":"https://example.com/wp-content/uploads/sites/14/2011/01/cat.jpg"
     }
 }
```
