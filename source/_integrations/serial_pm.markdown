---
description: 如何将颗粒物（灰尘）传感器与 Home Assistant 集成的说明。
ha_release: 0.26
ha_domain: serial_pm
---

颗粒物传感器用于测量空气中非常细小颗粒物的含量。

廉价的基于 LED 的传感器通常使用难以连接到计算机的 GPIO 接口。不过，市场上有许多基于激光 LED 的传感器使用串行接口，可以通过 USB 转串口转换器轻松连接到你的 Home Assistant 系统。

## 支持的传感器

目前支持以下传感器：

- oneair,s3
- novafitness,sds021
- novafitness,sds011
- plantower,pms1003
- plantower,pms5003
- plantower,pms7003
- plantower,pms2003
- plantower,pms3003

## 配置

要在你的安装中使用 PM 传感器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
sensor:
  - platform: serial_pm
    serial_device: /dev/tty.SLAB_USBtoUART
    brand: oneair,s3
```

{% configuration %}
serial_device:
  description: 要使用的串口。在 *nix 系统上，通常可以通过 `$ ls /dev/tty*` 来识别。
  required: true
  type: string
name:
  description: 在前端显示的名称。
  required: false
  type: string
brand:
  description: 传感器的制造商和型号。（请使用支持传感器列表中的值。）
  required: true
  type: string
{% endconfiguration %}

### 命名传感器配置示例

```yaml
sensor:
  - platform: serial_pm
    serial_device: /dev/tty.SLAB_USBtoUART
    name: Nova
    brand: novafitness,sds011
```
