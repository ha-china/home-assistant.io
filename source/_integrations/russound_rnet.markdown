---
description: 将 Russound RNET 设备集成到 Home Assistant 的说明。
ha_release: 0.25
ha_domain: russound_rnet
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Russound RNET** {% term integration %} 允许您控制使用 RNET 协议的 Russound 设备。

此集成最初针对具有六个区域和六个音源的 Russound CAV6.6 主机进行了测试。它也适用于 Russound CAA66，但请务必使用空调制解调器（null-modem）线缆。如果您通过 RNET 链路端口连接了多个控制器，则每增加 6 个区域就对应相应的控制器 ID。

只能通过 TCP 连接到 Russound 设备，您可以使用 TCP 转串口的网关，例如 [tcp_serial_redirect](https://github.com/pyserial/pyserial/blob/master/examples/tcp_serial_redirect.py)

## 支持的设备

此集成允许您连接以下控制器：

- Russound CAS44
- Russound CAA66
- Russound CAM6.6
- Russound CAV6.6

要将 {% term integration %} 添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: russound_rnet
    host: 192.168.1.10
    port: 1337
    name: Russound
    zones:
      1:
        name: Main Bedroom
      2:
        name: Living Room
      3:
        name: Kitchen
      4:
        name: Bathroom
      5:
        name: Dining Room
      6:
        name: Guest Bedroom
      # controller 2 - zone 1 (connected via RNET link ports)
      7:
        name: Basement Recroom
    sources:
      - name: Sonos
      - name: Sky+
```

{% configuration %}
host:
  description: TCP 网关的 IP 地址。
  required: true
  type: string
port:
  description: TCP 网关的端口。
  required: true
  type: integer
name:
  description: 设备的名称。
  required: true
  type: string
zones:
  description: 可用区域的列表。
  required: true
  type: integer
sources:
  description: 可用音源的列表，必须按照它们连接到设备的顺序排列。
  required: true
  type: list
{% endconfiguration %}
