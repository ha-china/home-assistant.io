---
description: 关于如何在 Home Assistant 中集成 GreenEye Monitor 的说明。
ha_release: 0.82
ha_domain: greeneye_monitor
related:
  - docs: /docs/configuration/
    title: 配置文件
---

适用于 Home Assistant 的 [GreenEye Monitor (GEM)](https://www.brultech.com/greeneye/) {% term integration %} 允许您为 GEM 的各个数据通道创建传感器。每个电流互感器（CT）通道、脉冲计数器和温度传感器都会在 Home Assistant 中显示为一个传感器，并可用于自动化（automation）中。

将您的 GEM 配置为产生二进制格式的数据包（例如，对于配置了部分通道进行净计量（net metering）的 32 通道 GEM，使用 "Bin32 NET"），并将其发送到 Home Assistant 机器上一个未使用的端口。（这些设置位于 GEM 界面的 "Packet Send" 和 "Network" 页面中。）然后在您的 {% term "`configuration.yaml`" %} 文件中指定该端口以及有关您的监测仪和希望监测的数据通道的信息。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
greeneye_monitor:
  port: 8000
  monitors:
    - serial_number: "YOUR_SERIAL_NUMBER"
      channels:
        - number: 1
          name: total_power
        - number: 2
          name: solar_panels_power
          net_metering: true
      pulse_counters:
        - number: 1
          name: sprinklers_water_usage
          counted_quantity: "gal"
          counted_quantity_per_pulse: 1
          time_unit: "min"
      temperature_sensors:
        temperature_unit: "C"
        sensors:
          - number: 1
            name: back_porch_temperature
      voltage:
        - number: 1
          name: house_volts
```

默认情况下，GEM 每 5 秒发送一次更新。这会产生大量数据，而 [`recorder`](/home-assistant/integrations/recorder) 集成用于存储历史记录的数据库无法很好地处理这么多数据，因此建议配置 [`influxdb`](/home-assistant/integrations/influxdb) 集成，并将 GEM 传感器从 `recorder` 中排除。

{% configuration %}
port:
  description: Home Assistant 应监听来自 GEM 数据包的端口。必须与 GEM 设置界面 "Network" 选项卡中设置的端口一致。
  required: true
  type: string
monitors:
  description: 应显示在 Home Assistant 中的监测仪列表。来自其他监测仪的数据将被忽略。
  required: false
  type: list
  keys:
    serial_number:
      description: 您的 8 位 GEM 序列号，与界面中显示的一致。
      required: true
      type: string
    channels:
      description: 此监测仪应显示在 Home Assistant 中的通道列表。来自其他通道的数据将被忽略。
      required: false
      type: list
      keys:
        number:
          description: 通道编号，与 GEM 界面中显示的一致。
          required: true
          type: integer
        name:
          description: 此通道的传感器在 Home Assistant 中应使用的名称。
          required: true
          type: string
        net_metering:
          description: 如果该通道在 GEM 中配置为净计量，则设置为 `true`，否则为 `false`。
          required: false
          type: boolean
          default: false
    voltage:
      description: 电压传感器的配置
      required: false
      keys:
        number:
          description: GEM 中存在的通道编号。当前型号的 GEM 上只有一个电压传感器。
          required: true
          type: integer
        name:
          description: 电压传感器在 Home Assistant 中应使用的名称。
          required: true
          type: string
    temperature_sensors:
      description: 温度传感器的配置
      required: false
      keys:
        temperature_unit:
          description: 温度使用的计量单位（F 或 C）
          type: string
          required: true
        sensors:
          description: 此监测仪应显示在 Home Assistant 中的温度传感器列表。来自其他传感器的数据将被忽略。
          required: true
          type: list
          keys:
            number:
              description: 传感器编号，与 GEM 界面中显示的一致。
              required: true
              type: integer
            name:
              description: 此传感器在 Home Assistant 中应使用的名称。
              required: true
              type: string
    pulse_counters:
      description: 此监测仪应显示在 Home Assistant 中的脉冲计数器列表。来自其他脉冲计数器的数据将被忽略。
      required: false
      type: list
      keys:
        number:
          description: 脉冲计数器编号，与 GEM 界面中显示的一致。
          required: true
          type: integer
        name:
          description: 此脉冲计数器在 Home Assistant 中应使用的名称。
          required: true
          type: string
        counted_quantity:
          description: 此脉冲计数器所计数的单位（例如，gal、L）
          required: true
          type: string
        counted_quantity_per_pulse:
          description: 每个脉冲所代表的被计数单位的数量。
          required: false
          type: float
          default: 1.0
        time_unit:
          description: 计算速率时使用的时间单位（s、min 或 h）
          required: false
          type: string
          default: s
{% endconfiguration %}
