---
description: 将您的 Schluter DITRA-HEAT-E-WiFi 温控器集成到 Home Assistant 的说明。
ha_release: 0.108
ha_domain: schluter
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Schluter** {% term integration %} 允许您将 [Schluter-DITRA-HEAT-E-WiFi](https://www.schluter.com/schluter-us/en_US/ditra-heat-wifi) 电地暖温控器集成到 Home Assistant 中。

{% important %}
此集成仅连接到 `ditra-heat-e-wifi.schluter.com` 上的 Schluter 服务，该服务用于北美账户。注册到其他区域 Schluter 服务（例如欧洲使用的服务）的温控器无法与此集成配合使用。
{% endimportant %}

{% important %}
您需要创建一个 Schluter DITRA-HEAT 账户，并将您的温控器注册到该账户。这可以通过温控器的触摸屏完成，之后会向您发送一封电子邮件以确认您的账户。
{% endimportant %}

## 配置

使用此模块需要您的 Schluter 登录信息（电子邮件和密码）。

要进行设置，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
schluter:
  username: YOUR_SCHLUTER_EMAIL
  password: YOUR_SCHLUTER_PASSWORD
```

{% configuration %}
username:
  description: 用于访问您的 Schluter 账户的电子邮件。
  required: true
  type: string
password:
  description: 用于访问您的 Schluter 账户的密码。
  required: true
  type: string
{% endconfiguration %}

Home Assistant 启动后，您将可以访问注册到您账户的所有温控器。

### 支持的功能

目前，此集成支持以下功能：

- 获取当前温度和目标温度
- 设置目标温度

通过 Home Assistant 调节温度时，温控器将进入“永久模式”，这意味着温控器内编程的时间表将被忽略。您可以按温控器上的“Return to Schedule”（返回时间表）按钮恢复到时间表模式。
