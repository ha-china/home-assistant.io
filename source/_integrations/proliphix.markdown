---
description: 如何在 Home Assistant 中集成 Proliphix 温控器的说明。
ha_release: 0.11
ha_domain: proliphix
---

**Proliphix** {% term integration %} 集成让您可以从 Home Assistant 控制 Proliphix 温控器。

目前支持并经过测试的温控器：

- NT10e

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
climate:
  - platform: proliphix
    host: IP_ADDRESS
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

{% configuration %}
host:
  description: 温控器的地址，例如 192.168.1.32。
  required: true
  type: string
username:
  description: 温控器的用户名。
  required: true
  type: string
password:
  description: 温控器的密码。
  required: true
  type: string
{% endconfiguration %}

Proliphix NT 温控器系列是通过以太网连接的温控器。它们具有基于 OID 值的 get/set 操作的本地 HTTP 接口。完整的 API 集合可在此 [API 文档](https://github.com/sdague/thermostat.rb/blob/master/docs/PDP_API_R1_11.pdf) 中获取。
