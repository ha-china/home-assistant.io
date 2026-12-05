---
description: 如何在 Home Assistant 中集成 Danfoss Air HRV。
ha_release: 0.87
ha_domain: danfoss_air
---

**Danfoss Air** {% term integration %} 集成允许您访问 Danfoss Air HRV 设备的信息。

*注意*：Danfoss Air CCM 一次只接受一个 TCP 连接。因此，当您打开 HRV PC-Tool 时，该集成将无法工作。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)

要启用 Danfoss Air，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
danfoss_air:
  host: IP_ADDRESS_OF_CCM
```

{% configuration %}
host:
  description: Danfoss Air CCM 的 IP 地址。
  required: true
  type: string
{% endconfiguration %}

## 二进制传感器

支持以下二进制传感器。

- **旁通激活（Bypass active）：**指示热回收当前是否被旁通。

## 传感器

支持以下传感器。

- **室外温度：**室外空气温度。
- **送风温度：**送入房屋的空气温度。
- **回风温度：**从房屋中抽取的空气温度。
- **排风温度：**排出的空气温度。
- **滤网剩余寿命：**以百分比表示的滤网剩余寿命。
- **湿度：**以百分比表示的相对湿度。
- **风扇档位：**风扇档位。
- **排风扇速度：**排风扇速度。
- **送风扇速度：**送风扇速度。
- **控制面板电池：**以百分比表示的控制面板电池电量。

## 开关

支持以下开关。

- **Boost（增强）：**手动激活增强模式的开关。
- **Bypass（旁通）：**手动激活旁通的开关。
- **自动旁通：**启用自动旁通的开关。
