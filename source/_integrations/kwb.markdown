---
description: 将 KWB Easyfire 传感器集成到 Home Assistant 的说明。
ha_release: '0.40'
ha_domain: kwb
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**KWB Easyfire** {% term integration %} 集成将带有 Comfort3 控制器（https://www.kwb.net/produkte/）的 KWB Easyfire 木质颗粒中央供暖设备的传感器集成到 Home Assistant 中。

支持通过串口（RS485）或 telnet 终端服务器直接连接。串口线必须连接到控制单元的端口 25（该端口通常用于独立的控制终端）。

由于该串口协议是专有且封闭的，目前仅支持大部分温度传感器和少数控制继电器，其余部分仍在开发中（参见[这个 mikrocontroller.net 论坛帖子](https://www.mikrocontroller.net/topic/274137)）。

要启用 KWB Easyfire {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

通过串口直接连接：

```yaml
# Example configuration.yaml entry
- platform: kwb
    name: kwb
    device: "/dev/ttyUSB0"
    type: serial
    raw: false
```

带串口-以太网转换器的 telnet 终端服务器：

```yaml
# Example configuration.yaml entry
  - platform: kwb
    name: kwb
    host: <ip>
    port: 23
    type: tcp
    raw: false
```

请仔细查看哪些配置变量用于 `TCP`，哪些用于 `serial`。

{% configuration %}
raw:
  description: 是否将原始串口输出显示为传感器。
  required: false
  default: false
  type: boolean
name:
  description: 在前端中使用的设备名称。
  required: false
  default: KWB
  type: string
device:
  description: （用于串口）机器的串口设备。
  required: true
  type: string
host:
  description: （用于 TCP）串口服务器的 IP 地址。
  required: true
  type: string
port:
  description: （用于 TCP）串口服务器的 TCP 端口。
  required: true
  type: integer
type:
  description: "传感器类型，可以选择：`serial` 和 `tcp`。"
  required: true
  type: string
{% endconfiguration %}
