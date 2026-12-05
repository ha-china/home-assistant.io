---
description: 将 Shodan 传感器集成到 Home Assistant 的说明。
ha_release: 0.51
ha_domain: shodan
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Shodan** {% term integration %} 用于显示 [Shodan](https://www.shodan.io/) 查询的结果总数。

登录后点击右上角的“Show API Key”，或前往“我的账户”页面，即可获取您的 API 密钥。

要启用此 {% term integration %}，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}
file:

```yaml
# Example configuration.yaml entry
sensor:
  - platform: shodan
    api_key: SHODAN_API_KEY
    query: "home-assistant"
```

{% configuration %}
  api_key:
    description: Shodan.io 的 API 密钥。
    required: true
    type: string
  query:
    description: 搜索字符串。
    required: true
    type: string
  name:
    description: Shodan 传感器的名称。
    required: false
    type: string
{% endconfiguration %}
