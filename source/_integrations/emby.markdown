---
description: 将 Emby 集成到 Home Assistant 的说明。
ha_release: 0.32
ha_domain: emby
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Emby** {% term integration %} 集成允许你从 Home Assistant 控制 [Emby](https://emby.media/) 多媒体系统。

要将 Emby 添加到你的安装中，请在你的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: emby
    host: YOUR_IP_ADDRESS
    api_key: YOUR_API_KEY
```

{% configuration %}
host:
  description: 运行 Emby 的设备的主机名或 IP 地址。
  required: false
  default: localhost
  type: string
api_key:
  description: 用于身份验证的 API 密钥。
  required: true
  type: string
ssl:
  description: 使用 HTTPS/WSS 连接。你的 SSL 证书必须是有效的。
  required: false
  default: false
  type: boolean
port:
  description: 运行 Emby 的设备的端口号。
  required: false
  default: 8096（无 SSL），8920（SSL）
  type: integer
{% endconfiguration %}
