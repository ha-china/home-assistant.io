---
description: 关于如何在 Home Assistant 中使用 APRS 跟踪设备的说明。
ha_release: 0.95
ha_domain: aprs
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**APRS** [(Automatic Packet Reporting System)](https://en.wikipedia.org/wiki/Automatic_Packet_Reporting_System) {% term integration %} 集成连接到 [APRS-IS](http://aprs-is.net/) 网络，用于跟踪业余无线电设备。

## 配置

要在 Home Assistant 中启用 APRS 跟踪，请将以下部分添加到 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: aprs
    username: FO0BAR  # or FO0BAR-1 to FO0BAR-15
    callsigns:
      - 'XX0FOO*'
      - 'YY0BAR-1'
```

{% configuration %}
username:
  description: "您的呼号（或呼号-SSID 组合）。用于连接到主机。注意：请勿使用与您要跟踪的设备相同的呼号或呼号-SSID 组合：APRS-IS 网络将不会把数据包路由到 Home Assistant。这是 APRS 数据包路由的一个已知限制。"
  required: true
  type: string
password:
  description: 您的 APRS 密码。这将用于验证连接。
  required: false
  type: string
  default: -1
callsigns:
  description: 您希望跟踪的呼号列表。允许使用通配符 `*`。任何匹配的呼号都将被添加为设备。
  required: true
  type: list
host:
  description: 要连接的 APRS 服务器。
  required: false
  type: string
  default: rotate.aprs2.net
timeout:
  description: 连接到 APRS-IS 网络时等待的秒数，超时后放弃。
  required: false
  type: float
  default: 30.0
{% endconfiguration %}

只有向 APRS-IS 网络发送数据才需要验证连接，而 `aprs` 平台目前尚未实现此功能。
不过，如果您知道自己的 APRS 密码，可以自行验证连接。
