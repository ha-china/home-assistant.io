---
description: 如何将 Monoprice Blackbird 4k 8x8 HDBaseT 矩阵切换器集成到 Home Assistant 的说明。
ha_release: 0.68
ha_domain: blackbird
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Monoprice Blackbird 矩阵切换器** {% term integration %} 允许您通过串口或 IP 连接控制 [Monoprice Blackbird 矩阵切换器](https://www.monoprice.com/product?p_id=21819)（8x8），此集成不支持 4x4 矩阵切换器。

要将 Blackbird 8x8 设备添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: blackbird
    port: /dev/ttyUSB0
    zones:
      1:
        name: Living Room
    sources:
      3:
        name: BluRay
```

{% configuration %}
port:
  description: Blackbird 矩阵切换器所连接的串口。[`port`](#port) 和 [`host`](#host) 不能同时指定。
  required: exclusive
  type: string
host:
  description: Blackbird 矩阵切换器的 IP 地址。[`port`](#port) 和 [`host`](#host) 不能同时指定。
  required: exclusive
  type: string
zones:
  description: 这是可用区域的列表。有效的区域为 1、2、3、4、5、6、7、8。每个区域必须指定一个名称。
  required: true
  type: map
  keys:
    ZONE_NUMBER:
      description: 区域的名称。
      type: string
sources:
  description: 可用信号源的列表。有效的信号源编号为 1、2、3、4、5、6、7、8。每个信号源编号对应 Blackbird 矩阵切换器上的输入编号。与区域类似，每个信号源必须指定一个名称。
  required: true
  type: map
  keys:
    ZONE_NUMBER:
      description: 信号源的名称。
      type: string
{% endconfiguration %}

{% include integrations/actions.md %}
