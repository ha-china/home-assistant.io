---
description: 如何将苏黎世市垃圾处理的 OpenERZ API 与 Home Assistant 集成的说明
ha_release: 0.109
ha_domain: openerz
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Open ERZ** {% term integration %} 集成使用 [OpenERZ](http://openerz.metaodi.ch/) API 访问苏黎世垃圾处理与回收局（Entsorgung und Recycling Zürich，ERZ）的数据。它会报告指定邮政编码和垃圾类型的下一次收取日期。

## 配置

要在您的安装中启用此 {% term integration %} 集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: openerz
    zip: 8001
    waste_type: cardboard
```

可用（且经过测试）的垃圾类型有：`paper`、`cardboard`、`waste`、`cargotram`、`etram`、`organic` 和 `textile`。

{% configuration %}
name:
  description: 显示此传感器时使用的名称。
  required: false
  type: string
zip:
  description: 收取地点的邮政编码。
  required: true
  type: string
waste_type:
  description: 要收取的垃圾类型。
  required: true
  type: string
  default: waste
{% endconfiguration %}
