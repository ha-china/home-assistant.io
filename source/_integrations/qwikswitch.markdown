---
description: 将 QwikSwitch QSUSB Hub 集成到 Home Assistant 的说明。
ha_release: '0.20'
ha_domain: qwikswitch
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**QwikSwitch QSUSB** {% term integration %} 是将各种 [QwikSwitch](https://www.qwikswitch.co.za/) 设备与 Home Assistant 集成的主要集成。该集成需要 QSUSB Modem 设备，并连接到 QS Mobile 应用程序。

目前 Home Assistant 中支持以下设备类型：

- 二进制传感器
- 灯
- [传感器](#qwikswitch-sensors)
- [开关](#switch)

`qwikswitch` 集成会从 QS Mobile 发现所有设备。目前，Home Assistant 中会发现继电器和 LED 调光器。继电器设备默认为灯，也可以配置为[开关](#switch)。

## 配置

要在你的安装中使用 QwickSwitch 集成，请将其添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
qwikswitch:
   url: http://127.0.0.1:2020
```

{% configuration %}
url:
  description: 包含 QwikSwitch hub 端口的 URL。
  required: true
  type: string
dimmer_adjust:
  description: 用于以指数方式调整调光器亮度的十进制数值。增大此值可以让那些在 QS Mobile 中以较低数值就达到全亮度的调光器在 Home Assistant 中表现得更线性。推荐值在 1 到 2 之间，默认值为 1。
  required: false
  type: float
  default: 1
button_events:
  description: 将生成事件的按钮类型列表，以逗号分隔。详情参见 [QwikSwitch Events]。
  required: false
  default: TOGGLE,SCENE EXE,LEVEL
  type: string
switches:
  description: 应作为开关而非灯的设备 QS_id 列表（例如，`['@0dev01', '@0dev02']`）
  required: false
  type: list
sensors:
  description: 传感器的字典。
  required: false
  type: list
  keys:
    name:
      description: 传感器名称，entity_id 将由此派生。
      required: true
    id:
      description: 一个 QS_Id
      required: true
      type: string
    type:
      description: |
        Qwikswitch 传感器类型。可以包括：
        - imod（binary_sensor，最多 6 个通道）
        - door（binary_sensor，单通道）
        - qwikcord（通道 1 = CTavg，通道 2 = CTsum）
      required: true
      type: string
    channel:
      description: 感兴趣的通道。参见上面的 type。
      required: false
      default: 1
      type: integer
    invert:
      description: 反转开/关状态。仅适用于 binary_sensor。
      required: false
      default: false
      type: string
    class:
      description: binary_sensor 的[类别](/home-assistant/integrations/binary_sensor/#device-class)。仅适用于 binary_sensor。
      required: false
      default: door
      type: string
{% endconfiguration %}

### QwikSwitch 事件

QwikSwitch 设备（即发射器按钮）会在 Home Assistant 总线上触发事件。这些事件随后可以用作任何 `automation` 动作的触发器，如下所示：

```yaml
automation:
  - alias: "Action - Respond to A button press"
    triggers:
      - trigger: event
        event_type: qwikswitch.button.@12df34
```

`event_type` 名称的格式应为 **qwikswitch.button.@_QS_id_**，其中 **@_QS_id_** 会在按下按钮时被记录到 Home Assistant 日志中。或者，你也可以从 QS Mobile 应用程序获取设备 ID，或者通过浏览到 `http://127.0.0.1:2020/&listen` 并使用 listen API 调用，然后按下按钮来获取。

来自 QSUSB API 的完整数据包将作为 `data` 传递。

默认情况下，当 listen 数据包中命令（cmd）字段的值等于以下内容时会触发事件：

- `TOGGLE` - 普通 QwikSwitch 发射器按钮
- `SCENE EXE` - QwikSwitch 场景发射器按钮
- `LEVEL` - QwikSwitch OFF 发射器按钮

可以通过 **button_events** 配置选项为遥控钥匙、门传感器和 PIR 发射器扩展可识别命令的列表。**button_events** 可以是列表或以逗号分隔的附加命令列表，这些命令将触发 Home Assistant 事件。默认值为：TOGGLE,SCENE EXE,LEVEL。

在某些 QS Mobile 服务器上，只有添加到 QS Mobile 应用程序的开关才会生成按钮事件，因此最好通过 `/&listen` API 测试按钮按下。

### Qwikswitch 传感器

传感器配置是一个传感器列表。根据传感器的类型，它将是一个传感器或 binary_sensor。

传感器配置示例：

```yaml
qwikswitch:
  ...
  sensors:
    - name: door sensor
      id: "@id03"
      type: door
    - name: Imod 1 sensor
      id: "@id02"
      channel: 1
      type: imod
    - name: Imod 2 sensor
      id: "@id02"
      channel: 2
      type: imod
```

### 开关

`qwikswitch` 平台允许你在 Home Assistant 中将 [QwikSwitch](https://www.qwikswitch.co.za/) 继电器作为开关进行控制。

如果设备在 QS Mobile 应用程序中的名称以 `Switch` 结尾，它将被创建为开关，否则创建为灯。
