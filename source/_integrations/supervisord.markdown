---
description: 有关如何在 Home Assistant 中集成 Supervisord 的说明。
ha_release: '0.20'
ha_domain: supervisord
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Supervisord** {% term integration %} 允许您跟踪 [Supervisord](http://supervisord.org/) 的状态。

您需要在 `/etc/supervisord.conf` 配置文件中启用 HTTP 功能。

```text
[inet_http_server]
port=127.0.0.1:9001
```

重启 `supervisord` 之后，您应该能够访问其 Web 界面。如有需要，可以将其添加为[网页仪表盘](/home-assistant/dashboards/dashboards/#webpage-dashboard)。

<p class='img'>
  <img src='/home-assistant/images/screenshots/supervisor.png' />
</p>

要在您的安装中使用此 {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: supervisord
```

{% configuration %}
url:
  description: 要跟踪的 URL。
  required: false
  default: "`http://localhost:9001/RPC2`"
  type: string
{% endconfiguration %}
