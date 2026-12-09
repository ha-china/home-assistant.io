---
description: 在 Home Assistant 中集成 ARWN 的说明。
ha_release: 0.31
ha_domain: arwn
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ambient Radio Weather Network** {% term integration %} 是 [Ambient Radio Weather Network](https://github.com/sdague/arwn) 项目的客户端。它收集气象站数据，并将其发布到 MQTT 子树中。

要使用您的 ARWN 设置，您必须已经配置了 [MQTT](/home-assistant/integrations/mqtt/) 平台。然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: arwn
```

目前，所有温度、气压、湿度、降雨和风速传感器都会被显示。
