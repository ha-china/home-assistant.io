---
description: 将 iTunes 集成到 Home Assistant 的说明。
ha_release: 0.7.3
ha_domain: itunes
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Apple iTunes** {% term integration %} 允许您从 Home Assistant 控制 [iTunes](https://apple.com/itunes/)。它使用一个您在 Mac 上运行的第三方服务器，名为 [itunes-api](https://github.com/maddox/itunes-api)。可以远程播放、暂停或跳过 Mac 上运行的 iTunes 中的歌曲。

除了控制 iTunes 之外，您可用的 AirPlay 端点也将被添加为媒体播放器。然后您可以单独对它们进行寻址，打开、关闭它们或调整其音量。

## 配置

要将 iTunes 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: itunes
    host: 192.168.1.50
```

{% configuration %}
host:
  description: itunes-api API 的 IP 地址，例如 192.168.1.50。
  required: true
  type: string
port:
  description: itunes-api 可访问的端口，例如 8181。
  required: false
  default: 8181
  type: integer
{% endconfiguration %}
