---
description: 将 Unitymedia Horizon HD Recorder 集成到 Home Assistant 的说明。
ha_release: 0.72
ha_domain: horizon
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Unitymedia Horizon HD Recorder** {% term integration %} 允许您从 Home Assistant 控制 [Unitymedia](https://www.unitymedia.de) Horizon HD Recorder。

要将 Horizon HD Recorder 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: horizon
    host: 192.168.0.127
```

{% configuration %}
  host:
    description: 设备的主机名或地址。
    required: true
    type: string
  port:
    description: 要连接的设备端口。
    required: false
    type: integer
  name:
    description: 在前端中使用的设备名称。
    required: false
    type: string
{% endconfiguration %}

#### Horizon HD Recorder 的准备工作

需要在 Horizon 接收机的设置菜单中启用家庭网络（"Heimnetzwerk"）服务。设置好媒体库（"Medienbibliothek"）后，我们就可以判断设备是开启还是关闭状态。否则，该集成将无法启动。
