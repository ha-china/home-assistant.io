---
description: 关于如何在 Home Assistant 中将 P5 FutureNow 继电器/调光器设备设置为灯的说明。
ha_release: 0.75
ha_domain: futurenow
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**P5 FutureNow** {% term integration %} 允许您将 [P5](https://www.p5.hu/) FutureNow 继电器/调光器设备用作灯。目前支持的设备：

- [FutureNow FNIP-6x2AD](https://www.p5.hu/index.php/products/ethernet-modules/265-fnip-6x2ad) 调光器设备（仅输出）
- [FutureNow FNIP-8x10A](https://www.p5.hu/index.php/products/ethernet-modules/263-fnip-8x10a) 继电器设备（仅输出）

### 配置示例

要使用您的 FutureNow 设备，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: futurenow
    driver: FNIP6x10ad
    host: 192.168.1.101
    port: 7078
    devices:
      5:
        name: Dimmer Channel 5
        dimmable: true
```

{% configuration %}
driver:
  description: "设备类型。目前为 `FNIP6x10ad` 或 `FNIP8x10a`。"
  required: true
  type: string
host:
  description: "设备的 IP 地址或主机名，例如 `192.168.1.101`。"
  required: true
  type: string
port:
  description: "TCP 端口，在设备设置中配置。默认为 `7078`。"
  required: true
  type: string
devices:
  description: "要设置为灯的输出通道列表。"
  required: true
  type: map
  keys:
    channel_number:
      description: "输出（灯）的属性。"
      required: true
      type: map
      keys:
        name:
          description: "灯的名称。"
          required: true
          type: string
        dimmable:
          description: "设置为 `true` 以启用调光（仅限 FNIP6x10ad）。"
          required: false
          type: boolean
          default: false
{% endconfiguration %}

### 扩展配置示例

以下示例 {% term "`configuration.yaml`" %} 包含两台具有多个通道的不同 FutureNow 设备：

```yaml
# Example configuration.yaml entry
light:
  - platform: futurenow
    driver: FNIP6x10ad
    host: 192.168.1.101
    port: 7078
    devices:
      5:
        name: Dimmer Channel 5
      6:
        name: Dimmer Channel 6
        dimmable: true

  - platform: futurenow
    driver: FNIP8x10a
    host: 192.168.1.102
    port: 7078
    devices:
      1:
        name: Relay Channel 1
      2:
        name: Relay Channel 2
```
