---
description: 有关如何将 Flock 通知添加到 Home Assistant 的说明。
ha_release: 0.71
ha_domain: flock
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Flock** {% term integration %} 集成使用 [Flock.com](https://flock.com) 从 Home Assistant 发送通知。

## 设置

前往 [Flock.com 管理网站](https://admin.flock.com/#!/webhooks) 并创建一个新的"Incoming Webhooks"。选择一个用于接收来自 Home Assistant 通知的频道，指定一个名称，然后按 *Save and Generate URL*。

<p class='img'>
  <img src='/home-assistant/images/integrations/flock/flock-webhook.png' />
</p> 

您将需要 URL 的最后一部分，即您房间的 `access_token`。

<p class='img'>
  <img src='/home-assistant/images/integrations/flock/new-webhook.png' />
</p> 

## 配置

要将 Flock 通知添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: flock
    access_token: YOUR_ROOM_TOKEN
```

{% configuration %}
name:
  description: "可选参数 `name` 允许创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
access_token:
  description: Webhook URL 的最后一部分。
  required: true
  type: string
{% endconfiguration %}

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。
