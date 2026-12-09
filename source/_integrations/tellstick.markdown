---
description: 将您的 TellStick 集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: tellstick
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**TellStick** {% term integration %} 可将 [TellStick][tellstick-gateway] 设备集成到 Home Assistant 中。此集成允许用户添加通过 433 MHz 通信的开关、灯和传感器。有多家厂商（Capidi Elro、Intertechno、Nexa、Proove、Sartano 和 Viking）销售与 TellStick 兼容的产品。更多详情，请查看 TellStick [协议列表](http://developer.telldus.com/wiki/TellStick_conf)。

目前 Home Assistant 支持以下设备类型：

- [配置](#configuration)
- [卷帘（Cover）](#cover)
- [灯](#light)
- [传感器](#sensor)
- [示例](#examples)
  - [完整配置](#full-configuration)
- [开关](#switch)

## 配置

要开始使用，请将该 {% term integration %} 添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
tellstick:
```

在 Home Assistant 应用商店中有一个 [适用于 Home Assistant 的 TellStick 应用](/home-assistant/addons/tellstick/)（以前称为 TellStick 附加组件）。

```yaml
# Example configuration.yaml entry with the TellStick app
tellstick:
  host: core-tellstick
  port: [50800, 50801]
```

{% configuration %}
signal_repetitions:
  description: 由于 TellStick 通过无线电发送其动作，而且大多数接收器无法得知信号是否已被接收，因此您可以配置开关和灯尝试重复发送每个信号。
  required: false
  type: integer
  default: 1
host:
  description: 如果您在另一台服务器上运行 TellStick，或使用适用于 Home Assistant 的 TellStick 应用。
  required: inclusive
  type: string
port:
  description: 需要与 `host` 配置变量一起使用。必须是端口对，例如 `[50800, 50801]`。
  required: inclusive
  type: list
{% endconfiguration %}

## 卷帘（Cover）

此 `tellstick` 卷帘平台允许您控制 [TellStick][tellstick-gateway] 卷帘。

要使用您的 TellStick 设备，您首先必须设置您的 [Tellstick 中心](#configuration)，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
cover:
  - platform: tellstick
```

## 灯

此 `tellstick` 灯平台允许您控制 [TellStick][tellstick-gateway] 调光器。

要使用您的 TellStick 设备，您首先必须设置您的 [Tellstick 中心](#configuration)，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
light:
  platform: tellstick
```

## 传感器

`tellstick` 传感器平台允许您从 [TellStick][tellstick-gateway] 设备获取当前气象数据。

要使用您的 TellStick 设备，您首先必须设置您的 [Tellstick 中心](#configuration)，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: tellstick
```

{% configuration %}
sensor:
  description: "传感器的条目，包含其 ID 和名称，例如 ID: 名称。"
  required: false
  type: string
only_named:
  description: 仅添加并包含指定的传感器。如果未指定此项，则将导入所有传感器，并且名称将基于每个传感器的 ID 编号。
  required: false
  default: false
  type: list
  keys:
    id:
      description: 要包含的传感器的 ID 编号。
      required: true
      type: integer
    name:
      description: 指定所选传感器的名称。
      required: true
      type: string
    protocol:
      description: 传感器使用的协议。当 id 不够唯一时可以使用。
      required: false
      type: string
    model:
      description: 传感器使用的型号。当 id 和 protocol 不够唯一时可以使用。
      required: false
      type: string
temperature_scale:
  description: 温度值的单位。
  required: false
  default: °C
  type: string
datatype_mask:
  description: 用于确定显示哪些传感器值的掩码。详情请查看 [TellCore tellcore.constants 文档](https://tellcore-py.readthedocs.org/en/v1.1.2/constants.html#module-tellcore.constants)。
  required: false
  default: 127
  type: integer
{% endconfiguration %}

## 示例

在本节中，您可以找到一些如何使用此传感器的实际示例。

### 完整配置

```yaml
# Example configuration.yaml entry
sensor:
  - platform: tellstick
    temperature_scale: "°C"
    datatype_mask: 1
    only_named:
      - id: 135
        name: Outside
      - id: 21
        name: Inside
        protocol: mandolyn
      - id: 44
        name: In between
        protocol: fineoffset
        model: temperaturehumidity
```

## 开关

此 `tellstick` 开关平台允许您控制 [TellStick][tellstick-gateway] 设备。

要使用您的 TellStick 设备，您首先必须设置您的 [Tellstick 中心](#configuration)，然后将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: tellstick
```

[tellstick-gateway]: https://telldus.com
