---
description: 使用此集成生成显示最新数据的 RSS 订阅源。
ha_release: 0.44
ha_domain: rss_feed_template
---

**RSS feed template** {% term integration %} 集成可以将 Home Assistant 中的任何信息导出为静态 RSS 订阅源。这可以用于通过 RSS 阅读器在多种类型的设备上显示这些信息。虽然 Home Assistant 的原生应用并不常见，但几乎任何平台都有原生 RSS 阅读器。

例如，在 Android 上，可以使用 "Simple RSS Widget" 应用在主屏幕上显示温度。

```yaml
# Example configuration.yaml entry
rss_feed_template:
  # Accessible on <Home Assistant url>/api/rss_template/garden
  # Example: https://localhost:8123/api/rss_template/garden
  garden:
    requires_api_password: false
    title: "Garden {{ as_timestamp(now())|timestamp_custom('%H:%M', True) }}"
    items:
    - title: "Outside temperature"
      description: "{% if is_state('sensor.temp_outside','unknown') %}---{% else %}{{states('sensor.temp_outside')}} °C{% endif %}"
```

{% configuration %}
requires_api_password:
  description: 如果为 true 且设置了 API 密码，则必须通过 '?api_password=...' 参数传递密码。
  required: false
  default: true
  type: boolean
feed_id:
  description: "该键用作订阅源的 ID。订阅源可通过 /api/rss_template/feed_id 访问（例如：'garden'）。"
  required: true
  type: string
title:
  description: 订阅源的标题，将作为[模板](/home-assistant/docs/templating/)解析。
  required: false
  type: template
items:
  description: 订阅源条目的列表。
  required: true
  type: list
  keys:
    title:
      description: 条目的标题，将作为[模板](/home-assistant/docs/templating/)解析。
      required: false
      type: template
    description:
      description: 条目的描述，将作为[模板](/home-assistant/docs/templating/)解析。
      required: false
      type: template
{% endconfiguration %}
