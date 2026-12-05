---
description: 如何在 Home Assistant 中集成 Heatmiser 温控器的说明。
ha_release: '0.10'
ha_domain: heatmiser
---

**Heatmiser** {% term integration %} 让您可以控制来自 Heatmiser 的 [Heatmiser DT/DT-E/PRT/PRT-E](https://www.heatmisershop.co.uk/room-thermostats/) 温控器。该模块目前设置为通过 RS232 -> RS485 转换器工作，因此通过 IP 连接。

若要让此设置通过 Wi-Fi 连接，还需要进一步的工作，但所使用的 HeatmiserV3 Python 模块是 V3 协议的完整实现。

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
climate:
  - platform: heatmiser
    host: YOUR_IP_ADDRESS
    port: YOUR_PORT
    tstats:
      - id: THERMOSTAT_ID
        name: THERMOSTAT_NAME
```

单个接口最多可以处理 32 个已连接的设备。

{% configuration %}
host:
  description: 您接口的 IP 地址。
  required: true
  type: string
port:
  description: 接口正在监听的端口。
  required: true
  type: string
tstats:
  description: 在网关上激活的温控器列表。
  required: true
  type: list
  keys:
    id:
      description: 温控器的 ID，与设备本身上配置的一致。
      required: true
      type: string
    name:
      description: 温控器的友好名称。
      required: true
      type: string
{% endconfiguration %}
