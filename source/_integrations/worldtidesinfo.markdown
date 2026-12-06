---
description: 如何将潮汐信息添加到 Home Assistant 的说明。
ha_release: 0.52
ha_domain: worldtidesinfo
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**World Tides** {% term integration %} 使用来自 [World Tides](https://www.worldtides.info/) 的详细信息，为世界上任何地点提供潮汐预测信息。

## 设置

在 [https://www.worldtides.info/](https://www.worldtides.info/) 上从您的账户获取 API 密钥。

## 配置

要使用此 {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: worldtidesinfo
    api_key: YOUR_API_KEY
```

{% configuration %}
api_key:
  description: 您的 API 密钥。
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  type: string
  default: WorldTidesInfo
latitude:
  description: 要显示潮汐的位置的纬度。
  required: false
  type: float
  default: "您的 `configuration.yaml` 文件中的纬度。"
longitude:
  description: 要显示潮汐的位置的经度。
  required: false
  type: float
  default: "您的 `configuration.yaml` 文件中的经度。"
{% endconfiguration %}
