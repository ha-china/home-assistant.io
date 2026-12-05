---
description: 将 RaspyRFM 开关集成到 Home Assistant 的说明。
ha_release: 0.85
ha_domain: raspyrfm
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**RaspyRFM** {% term integration %} 通过受支持的网关之一，为廉价的 433 MHz RC 插座提供支持。

最初，此集成（integration）是为了支持已停产的 Simple Solutions `ConnAir` 网关而创建的。有一些自定义的替代方案重新实现了 ConnAir 网关所使用的协议，例如这个 [ConnAir 模拟器](https://github.com/Phunkafizer/RaspyRFM#connairpy)，它可以与适用于 Raspberry Pi 的 [RaspyRFM-II](https://www.seegel-systeme.de/produkt/raspyrfm-ii) RC 模块配合使用。

其他 433 MHz RC 插座厂商也创建了使用非常相似协议的网关，同样可以与此集成一起使用，例如 Intertechno 的 [ITGW-433 LAN Gateway](https://www.intertechno24.de/LAN-Gateway/Gateway-ITGW-433.html)。

## 配置

要在您的安装中使用 RaspyRFM {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  platform: raspyrfm
  switches:
    - controlunit_manufacturer: Intertechno
      controlunit_model: CMR 1000
      channel_config:  # Note that keys used here vary between control units
        master: A
        slave: 1
```

{% configuration %}
gateway_manufacturer:
  description: 网关的制造商。
  required: false
  default: Seegel Systeme
  type: string
gateway_model:
  description: 网关的型号。
  required: false
  default: RaspyRFM
  type: string
host:
  description: 网关的主机地址。
  required: false
  default: 127.0.0.1
  type: string
port:
  description: 网关的端口。
  required: false
  default: 取决于网关型号。
  type: integer
switches:
  description: 可以通过此网关控制的开关列表。
  required: true
  type: list
  keys:
    name:
      description: 设备的名称。
      required: false
      default: Unnamed Device
      type: string
    controlunit_manufacturer:
      description: 控制单元的制造商。
      required: true
      type: string
    controlunit_model:
      description: 控制单元的型号。
      required: true
      type: string
    channel_config:
      description: 控制单元的通道配置。所需的具体键取决于控制单元的制造商和型号。
      required: true
      type: map
{% endconfiguration %}

## 设备支持

请查看底层库 [raspyrfm-client](https://github.com/markusressel/raspyrfm-client)，以了解支持哪些网关和控制单元（插座）。

## 通道配置

根据控制单元的不同，通道配置可能有不同的格式。请查看底层库 [raspyrfm-client](https://github.com/markusressel/raspyrfm-client)，以了解特定型号的详细信息。

## 开关状态

初始状态下，开关的状态是未知的。当开关被打开或关闭（通过前端）后，状态即为已知，并会显示在前端中。

{% note %}
请注意，由于这些廉价的 RC 设备的工作方式，**无法查询它们的当前状态**。因此，要在 Home Assistant 中保持状态一致，唯一的方法是仅使用 Home Assistant 作为控制器。
{% endnote %}

## 完整示例

```yaml
switch:
  platform: raspyrfm
  gateway_manufacturer: Seegel Systeme
  gateway_model: RaspyRFM
  host: 127.0.0.1              # Optional
  port: 49880                  # Optional
  switches:
    - name: My Switch
      controlunit_manufacturer: Intertechno
      controlunit_model: CMR 1000
      channel_config:
        master: A
        slave: 1
    - name: My other Switch
      controlunit_manufacturer: Brennenstuhl
      controlunit_model: RCS 1000 N Comfort
      channel_config:
        1: 1
        2: 1
        3: 1
        4: 1
        5: 1
        CH: A
```
