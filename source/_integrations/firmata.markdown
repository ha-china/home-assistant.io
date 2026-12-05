---
description: 在 Home Assistant 中连接兼容 Arduino 的开发板
ha_release: 0.114
ha_domain: firmata
---

[Firmata](https://github.com/firmata/protocol) 可用于为 Home Assistant 添加模拟和数字输入输出。这样可以支持按钮、开关、运动探测器、继电器控制、传感器、电位器和调光器。该集成目前可以通过串口或 USB 串口连接到 Firmata 开发板。

Firmata 协议是一种用于微控制器的标准协议。大多数这类开发板都支持数字和模拟输入输出。[Arduino](https://www.arduino.cc/) 及兼容 Arduino 的微控制器开发板是与 Firmata 配合使用的最流行的开发板。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary_sensors)
- [灯](#lights)
- [传感器](#sensors)
- [开关](#switches)

## 配置

您需要向开发板上传 [Firmata 固件](https://github.com/firmata/)。请向开发板上传任意 `StandardFirmata` 示例程序（sketch）；有关上传示例程序的更多信息，请参阅 [Arduino 文档](https://www.arduino.cc/en/Main/Howto)。Firmata 可在 Arduino IDE 的 Arduino Library Manager 中找到。您也可以使用 [Firmata Express](https://github.com/MrYsLab/FirmataExpress)。

要将 Arduino 开发板与 Home Assistant 集成，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下部分：

{% warning %}
Firmata 不会在断电后保存最后的状态。这意味着每次上电时引脚都会被设置为关闭/低电平，并且每次初始化后，它们都会被设置为您在 YAML 中配置的默认值。
{% endwarning %}

{% warning %}

Firmata 在初始化期间可能会将引脚在高/低电平之间循环切换。如果不希望引脚被意外切换，您可能需要修改您的 Firmata 示例程序，或者如果您使用的是继电器板，可以将一个输出引脚用作 VCC。详情请参阅此 issue：[Make initial pin value configurable](https://github.com/firmata/arduino/issues/166)。

{% endwarning %}

您可以配置多个 Firmata 开发板。每个开发板具有以下选项：

{% configuration %}
serial_port:
  description: 开发板连接到 Home Assistant 主机的端口。建议使用 `by-id` 引用（而不是像 `/dev/ttyACM0` 或 `/dev/ttyUSB0` 这样的数字形式），因为这些引用在重启后不会改变。如果您使用的是 Home Assistant Operating System，可以在 {% my hardware title="Settings > System > Hardware" %} 面板的硬件对话框中找到已连接串口设备的列表。
  required: true
  type: string
serial_baud_rate:
  description: Arduino 示例程序的波特率。如果您使用的是 Firmata Express，则无需设置此选项。**如果您使用的是默认的 StandardFirmata，则应将其设置为 `57600`。**
  required: false
  type: integer
arduino_instance_id:
  description: 如果您使用的是 Firmata Express，则此值应与您在示例程序中设置的实例编号一致。
  required: false
  type: integer
arduino_wait:
  description: 等待 Arduino 最初响应的时间（秒）。对于初次连接时响应较慢的开发板，可能需要使用此选项。
  required: false
  type: integer
sleep_tune:
  description: 发送命令后等待 Arduino 回复的时间（秒）。很少需要调整。
  required: false
  type: float
sampling_interval:
  description: 发送给 Firmata 的采样间隔（毫秒）。大多数 Firmata 示例程序会忽略小于 10 毫秒的间隔。
  required: false
  type: integer
switches:
  description: 要配置的数字高/低电平输出
  required: false
  type: list
  keys:
    name:
      description: 要在 Home Assistant 中创建的实体（entity）的名称
      required: true
      type: string
    pin:
      description: 开发板上的数字或模拟引脚编号。
      required: true
      type: [integer, string]
    pin_mode:
      description: 数字或模拟引脚的输出模式。对于开关，必须设置为 `OUTPUT`。目前未实现其他输出模式。
      required: true
      type: string
    initial:
      description: 初始化后引脚的初始输出。请注意，如果启用了 `negate`，则此值会被反转。
      required: false
      default: false
      type: boolean
    negate:
      description: 反转数字引脚的输出
      required: false
      default: false
      type: boolean
lights:
  description: 要配置的 PWM/模拟输出
  required: false
  type: list
  keys:
    name:
      description: 要在 Home Assistant 中创建的实体的名称
      required: true
      type: string
    pin:
      description: 开发板上的数字或模拟引脚编号。请注意，大多数开发板并不支持在所有数字和模拟引脚上进行模拟或 PWM 输出。
      required: true
      type: [integer, string]
    pin_mode:
      description: 数字或模拟引脚的输出模式。对于灯，必须设置为 `PWM`。目前未实现其他输出模式。
      required: true
      type: string
    initial:
      description: 初始化后引脚的初始输出。这应该是一个类似 Home Assistant 的 0 到 255 之间的值；该值随后会被代入 `minimum`/`maximum` 缩放（如果已配置）。
      required: false
      default: 0
      type: integer
    minimum:
      description: 要发送的最小 PWM/模拟值（含）。这是引脚允许输出的最低值。Home Assistant 的亮度值（0 到 255）将以此值作为范围下限进行缩放。
      required: false
      default: 0
      type: integer
    maximum:
      description: 要发送的最大 PWM/模拟值（含）。这是引脚允许输出的最高值。Home Assistant 的亮度值（0 到 255）将以此值作为范围上限进行缩放。
      required: false
      default: 255
      type: integer
binary_sensors:
  description: 要配置的数字或模拟高/低电平输入
  required: false
  type: list
  keys:
    name:
      description: 要在 Home Assistant 中创建的实体的名称
      required: true
      type: string
    pin:
      description: 开发板上的数字或模拟引脚编号。对于模拟引脚，必须使用对应的数字引脚编号。请使用与您的开发板对应的引脚图。例如，在 Arduino Uno 上，引脚 A2 对应数字引脚编号 16。
      required: true
      type: [integer, string]
    pin_mode:
      description: 数字或模拟引脚的输入模式。支持的模式为 `INPUT` 和 `PULLUP`。请查看您的开发板规格，了解哪些引脚具有可选的内部上拉电阻。
      required: true
      type: string
    negate:
      description: 反转数字或模拟引脚的输入
      required: false
      default: false
      type: boolean
sensors:
  description: 要配置的模拟输入
  required: false
  type: list
  keys:
    name:
      description: 要在 Home Assistant 中创建的实体的名称
      required: true
      type: string
    pin:
      description: 开发板上的模拟引脚编号。应采用 `A0` 或 `A1` 的形式。
      required: true
      type: string
    pin_mode:
      description: 模拟引脚的输入模式。对于传感器，必须设置为 `ANALOG`。目前未实现其他输入模式。
      required: true
      type: string
    differential:
      description: 触发更新的最小数值差。旧值与新值之差的绝对值必须大于或等于此选项，更新才会在 Home Assistant 中登记。**默认设置为 `40`，以防止未连接的引脚用更新堵塞 Home Assistant 的历史记录。** 将其设置为 `1` 可在 Home Assistant 中登记所有更新。更新的登记速度与开发板发送它们的速度一样快（非常快）。可设置的最小值为 `1`。
      required: false
      default: 40
      type: integer
{% endconfiguration %}

{% note %}
如果您对同一个引脚进行了重复配置，该集成将无法配置它尝试设置的第二个配置，并会记录一条错误日志。
{% endnote %}

{% note %}
要反转/取反一个灯，请将 `maximum` 设置为 `0`，将 `minimum` 设置为 `255`。
{% endnote %}

```yaml
# Example firmata configuration.yaml entry
firmata:
  - serial_port: /dev/serial/by-id/usb-Teensyduino_USB_Serial_358320-if00
    serial_baud_rate: 57600
    switches:
      - name: my_light
        pin_mode: OUTPUT
        pin: 4
        negate: true
      - name: my_other_output
        pin_mode: OUTPUT
        pin: 5
        initial: true
      - name: my_light2
        pin_mode: OUTPUT
        pin: A6
        initial: true
        negate: true
    lights:
      - name: my_dimmable_light
        pin_mode: PWM
        pin: 6
      - name: my_subset_light
        pin_mode: PWM
        pin: 10
        initial: 0
        minimum: 127
        maximum: 200
      - name: my_inverted_light
        pin_mode: PWM
        pin: 11
        minimum: 255
        maximum: 0
    binary_sensors:
      - name: my_motion
        pin_mode: INPUT
        pin: 2
      - name: my_door
        pin_mode: PULLUP
        pin: 3
        negate: true
      - name: my_other_door
        pin_mode: INPUT
        pin: 16   # A2
        negate: true
    sensors:
      - name: my_sensor
        pin: A0
        pin_mode: ANALOG
        differential: 40
```
