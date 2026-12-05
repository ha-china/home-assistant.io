---
description: 将 Lightwave 设备与 Home Assistant 集成的说明。
ha_release: 0.84
ha_domain: lightwave
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Lightwave** {% term integration %} 将 Home Assistant 与您的 Lightwave Connect 系列 WiFi 链接相连，用于控制 Lightwave 的灯具、开关和 TRV（温控阀）。

此 {% term integration %} 仅适用于 Connect 系列 WiFi 链接，不支持 Smart 系列设备，更多信息请参阅 [Smart 和 Connect 系列](https://support.lightwaverf.com/knowledge/about-smart-and-connect-series)。


要将您的 Lightwave 设备添加到 Home Assistant 安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
lightwave:
  host: IP_ADDRESS
  lights:
    R1D3:
      name: Wall lights
    R1D4:
      name: Ceiling lights
  switches:
    R1D2:
      name: Tree socket
    R2D1:
      name: Radio socket
    R2D2:
      name: Light socket
    R2D3:
      name: Phone socket
    R2D4:
      name: Torch socket
```

{% configuration %}
host:
  description: 您的 Lightwave 集线器的 IP 地址
  required: true
  type: string
lights:
  description: 您希望配置的灯具列表
  required: false
  type: map
  keys:
    name:
      description: 灯具的名称
      required: true
      type: string
switches:
  description: 您希望配置的开关列表
  required: false
  type: map
  keys:
    name:
      description: 开关的名称
      required: true
      type: string
trv:
  description: TRV 配置
  required: false
  type: map
  keys:
    proxy_ip:
      description: 用于 TRV 集成的代理的 IP 地址。
      required: false
      type: string
      default: "127.0.0.1"
    proxy_port:
      description: 用于 TRV 集成的代理的 IP 端口地址。
      required: false
      type: integer
      default: 7878
    trvs:
      description: 您希望配置的 TRV 列表
      required: false
      type: map
      keys: 
        name: 
          description: TRV 的名称
          required: true
          type: string
        serial: 
          description: TRV 的序列号
          required: true
          type: string
{% endconfiguration %}


其中 IP_ADDRESS 是您的 Lightwave 集线器的 IP 地址。
每个 `switch` 或 `light` 都需要一个 `id` 和一个 `name`。`id` 的格式为 `R#D#`，其中 `R#` 是房间编号，`D#` 是设备编号。

`lights` 和 `switches` 是可选的，但必须提供其中之一。

首次使用灯具或开关时，会尝试向您的 Lightwave WiFi Link 集线器注册。如果该集线器尚未注册，集线器上会显示一条消息，要求您配对设备。您有 12 秒的时间按下集线器上的按钮以接受配对。完成后，您就可以通过 Home Assistant 控制您的灯具和开关了。只有在集线器尚未注册时才需要执行此操作。

# TRV

支持 Lightwave 恒温散热器阀（Thermostatic Radiator Valve，TRV）。

早期的集成需要一个代理 - 参见 [LWProxy](https://github.com/ColinRobbins/Homeassistant-Lightwave-TRV)。
此功能仍然受支持，但已不再必需。

```yaml
# Example TRV configuration.yaml for TRVs
lightwave:
  host: IP_ADDRESS
  lights:
    R99D1:
      name: Bedroom Light
  trv:
      trvs:
        R1Dh:                       # The ID of the TRV.
          name: Bedroom TRV
          serial: E84902            # Serial number of the TRV - found in the Lightwave App, or website
```
