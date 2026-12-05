---
description: 将 Zehnder ComfoAir Q350/450/600 通风系统集成到 Home Assistant 的说明。
ha_release: 0.48
ha_domain: comfoconnect
---

**Zehnder ComfoAir Q** {% term integration %} 让您可以从 Home Assistant 控制 Zehnder ComfoAir [Q350](https://products.zehnder-systems.com/en/product/zehnder-comfoair-q350-tr)/[Q450](https://products.zehnder-systems.com/en/product/zehnder-comfoair-q450-tr)/[Q600](https://products.zehnder-systems.com/en/product/zehnder-comfoair-q600-st)
通风设备。您需要一个 [ComfoConnect LAN C](https://www.zehnder.co.uk/products-and-systems/comfortable-indoor-ventilation/ms-comfoair-q/ideal-control#node-21233)
网桥来将设备连接到您的本地网络。

有官方的 iPhone 和 Android 应用程序可用于配置和控制您的设备。此平台借助非官方的 [pycomfoconnect](https://github.com/michaelarnauts/comfoconnect) 库进行连接。

该集成包含一个风扇平台，用于查看和控制通风速度；还包含一个传感器平台，用于读取室外温度和湿度、室内温度和湿度，以及排风和送风流量（单位为立方米/小时）。

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
comfoconnect:
  host: IP_ADDRESS
```

{% configuration %}
host:
  description: ComfoConnect LAN C 网桥的 IP 地址或主机名。
  required: true
  type: string
name:
  description: 您希望在 Home Assistant 中看到的此设备名称。
  required: false
  default: ComfoAirQ
  type: string
token:
  description: 向设备注册时要使用的令牌。这是一个随机的 32 位十六进制字符串。
  required: false
  default: "`00000000000000000000000000000001`"
  type: string
user_agent:
  description: 向设备注册时要提供的名称。
  required: false
  default: "`Home Assistant`"
  type: string
pin:
  description: 注册时使用的 PIN 码。只有当您更改了出厂默认 PIN 码时才需要修改此项。
  required: false
  default: "`0000`"
  type: integer
{% endconfiguration %}

要注册传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
sensor:
  - platform: comfoconnect
    resources:
      - air_flow_exhaust
      - air_flow_supply
      - bypass_state
      - current_humidity
      - current_rmot
      - current_temperature
      - days_to_replace_filter
      - exhaust_fan_duty
      - exhaust_fan_speed
      - exhaust_humidity
      - exhaust_temperature
      - outside_humidity
      - outside_temperature
      - power_total
      - power_usage
      - preheater_power_total
      - preheater_power_usage
      - supply_fan_duty
      - supply_fan_speed
      - supply_humidity
      - supply_temperature
```

上面的列表列出了所有受支持的传感器。建议只包含您需要的那些。

{% note %}
请注意，只有版本 >= U1.2.6 的 ComfoConnect LAN C 网桥才支持多个连接。
在较旧的版本中，无法同时与网桥建立多个连接。此时该集成将保持连接打开，如果您打开应用程序，它会要求您断开 Home Assistant 的连接。如果您再次关闭应用程序，Home Assistant 将自动重新连接。
{% endnote %}
