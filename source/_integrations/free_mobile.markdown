---
description: 将 Free Mobile 短信通知添加到 Home Assistant 的说明。
ha_release: 0.11
ha_domain: free_mobile
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Free Mobile** {% term integration %} 集成使用法国移动运营商 [Free Mobile](http://mobile.free.fr/) 向您自己的手机发送短信。

## 前提条件

在开始之前，您必须在 Free Mobile 账户中启用短信 API 选项（位于“Gérer mon compte -> Mes Options”）。启用此选项后会自动生成一个令牌（token），配置中需要用到它。

<p class='img'>
<img src='/home-assistant/images/integrations/free_mobile/token.png' />
</p>

此 API 只发送普通短信，并且只能发送到账户所有者的手机。因此，您只需在负载（payload）中提供一条文本消息即可。

{% note %}
如果您禁用后又重新启用短信 API 选项，请务必更新配置中的令牌。
{% endnote %}

## 配置

要在您的安装中使用此通知平台，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - name: NOTIFIER_NAME
    platform: free_mobile
    username: YOUR_ACCOUNT_ID
    access_token: TOKEN
```

{% configuration %}
name:
  description: "可选参数 name 允许创建多个通知器。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"
  required: false
  type: string
  default: notify
username:
  description: 这是 FreeMobile 提供的用于访问您在线账户的 id。
  required: true
  type: string
access_token:
  description: 您可以通过在在线账户中启用短信 API 来获取此令牌。
  required: true
  type: string
{% endconfiguration %}
