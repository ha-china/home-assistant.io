---
description: 将 Ziggo Mediabox XL 集成到 Home Assistant 的说明。
ha_release: '0.60'
ha_domain: ziggo_mediabox_xl
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ziggo Mediabox XL** {% term integration %} 允许您从 Home Assistant 控制 [Ziggo](https://www.ziggo.nl/) Mediabox XL。

要将 Ziggo Mediabox XL 添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: ziggo_mediabox_xl
    host: 192.168.0.123
    name: Ziggo Mediabox
```

{% configuration %}
  host:
    description: 设备的主机名或地址。
    required: true
    type: string
  name:
    description: 在前端中使用的设备名称。
    required: false
    type: string
{% endconfiguration %}

频道信息（编号和名称）会在启动时从 ziggo.nl 下载。

#### 媒体盒的准备工作

请确保在媒体盒的设置菜单中启用家庭网络（"mijn thuisnetwerk"）服务。设置好媒体库（"mediabiblotheek"）后，我们就可以判断设备是开启还是关闭状态。否则，该 {% term integration %} 将无法启动。
