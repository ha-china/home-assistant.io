---
description: 将 Channels 集成到 Home Assistant 的说明。
ha_release: 0.65
ha_domain: channels
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Channels** {% term integration %} 允许您从 Home Assistant 控制 [Channels](https://getchannels.com/)。您可以在网络上运行的 Channels 实例上播放、暂停、跳转或跳过广告。

您喜爱的频道将作为源显示在 Home Assistant 的源列表中。

## 配置

要将 Channels 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: channels
    name: Family Room Channels
    host: 192.168.1.50
```

{% configuration %}
host:
  description: 运行 Channels 的设备的 IP 地址，例如 `192.168.1.50`。
  required: true
  type: string
port:
  description: Channels 可访问的端口。
  required: false
  default: 57000
  type: integer
name:
  description: Channels 实例在 Home Assistant 中的名称，例如 `Family Room Channels`。
  required: false
  default: Channels
  type: string
{% endconfiguration %}

{% include integrations/actions.md %}
