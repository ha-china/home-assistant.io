---
description: 如何将 Numato GPIO 扩展器集成到 Home Assistant 的说明。
ha_release: '0.110'
ha_domain: numato
---

**Numato USB GPIO 扩展器**{% term integration %}是[Numato 32 端口 USB GPIO 扩展器](https://numato.com/product/32-channel-usb-gpio-module-with-analog-inputs)所有相关 GPIO 平台的基础：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)

所有 Numato 设备的全部配置都位于此集成的通用设置中。以下极简示例为 ID 为 0 的单个设备配置了几个 binary_sensor、switch 和 sensor 端口。

```yaml
numato:
  devices:
    - id: 0
      binary_sensors:
        ports:
          2: Window Livingroom Open
          3: Window Livingroom Glassbreak
          4: Doorbell
      sensors:
        ports:
          1:
            name: Soil Moisture Ficus
      switches:
        ports:
          5: Relay Light Outdoor
          6: Relay Circulation Pump
          7: Door Opener
```

{% configuration %}
discover:
  description: 发现过程中尝试使用的操作系统设备文件（/dev/...）列表
  required: false
  default: List of /dev/ttyACM0 .. /dev/ttyACM9
  type: list
devices:
  description: Numato 32 端口 USB GPIO 设备列表。
  required: true
  type: list
  keys:
    id:
      description: 在设备中配置的 ID（不是 Linux 设备，因为后者可能会变化）。
      required: true
      type: integer
    binary_sensors:
      description: "`binary_sensor` 平台的端口配置"
      type: map
      keys:
        invert_logic:
          description: 是否反转逻辑，使高电平被解释为 false。
          required: false
          default: false
          type: boolean
        ports:
          description: 端口号到名称的映射。
          required: true
          type: map
          keys:
            "port: name":
              description: 端口号及对应的名称。
              required: true
              type: string
    sensors:
      description: "`sensor` 平台的端口配置"
      type: map
      keys:
        ports:
          description: 端口号到 ADC 配置的映射。
          required: true
          type: map
          keys:
            "port: adc_config":
              description: 端口号及对应的 ADC 配置。
              required: true
              type: map
              keys:
                name:
                  description: ADC 传感器端口的名称。
                  required: true
                  type: string
                source_range:
                  description: ADC 分辨率内用于映射值的源范围。
                  required: false
                  default: [0, 1024]
                  type: list
                destination_range:
                  description: 将值从源范围线性映射到的目标范围。
                  required: false
                  default: [0.0, 100.0]
                  type: list
                unit:
                  description: 目标值的单位。
                  required: false
                  type: string
                  default: \%
    switches:
      description: "`sensor` 平台的端口配置"
      type: map
      keys:
        invert_logic:
          description: 是否反转逻辑，使 true 值导致输出为低电平。
          required: false
          default: false
          type: boolean
        ports:
          description: 端口号到名称的映射。
          required: true
          type: map
          keys:
            "port: name":
              description: 端口号及对应的名称。
              required: true
              type: string
{% endconfiguration %}

## 二进制传感器

`numato` 二进制传感器平台允许您以二进制输入模式操作[Numato](https://numato.com) 32 端口 USB GPIO 扩展器的 GPIO。

{% caution %}
由于 Numato 设备没有内部上拉或下拉电路，请小心不要因短路而损坏端口。有关如何将开关连接到输入端口的示例，请参阅[Numato 文档](https://numato.com/docs/32-channel-usb-gpio-module-with-analog-inputs/#gpio-with-switches-8)。
{% endcaution %}

## 传感器

`numato` 传感器平台允许您以模拟输入模式操作 USB GPIO 扩展器的部分 GPIO。

Numato 设备内置了多个模数转换器（ADC），可将 VCC 和 GND 之间的电压电平转换为 10 位整数值。有关可用端口的限制，请阅读[IO 端口](#io-ports)部分。

默认情况下，ADC 的整个 10 位范围将映射为 0.0 到 1.0 之间的浮点值。使用可选的 `source_range` 指定源范围，并使用 `destination_range` 指定用于表示实体状态的目标值范围。

## 开关

`numato` 开关平台允许您以输出模式操作[Numato](https://numato.com) 32 端口 USB GPIO 扩展器的 GPIO。

## IO 端口

此配置中使用的 IO 端口号是指印在 PCB 上的端口号。请注意，传感器平台只能在端口 1-7 上配置。这些是 32 端口设备上唯一配备 ADC 的端口。

有关 GPIO 布局的详细信息，请查看[Numato 32 GPIO 文档](https://numato.com/docs/32-channel-usb-gpio-module-with-analog-inputs)。

## 设备 ID

此集成使用内部设备 ID 来标识设备，这_不是_Linux 设备路径。Linux 设备路径（例如 `/dev/ttyACM0`）可能会变化，例如当您断开并重新连接设备，或将设备连接到不同的 USB 端口时。

内部设备 ID 默认为 0。如果您只有一个设备，则无需关心更改它。如果您有多个设备，它们的 ID 会在 Home Assistant 启动时显示在控制台日志中。

### 配置设备 ID

按照以下步骤配置您的 Numato 设备 ID。虽然您可以使用任何终端模拟器连接并与设备通信，但以下步骤基于使用_GNU Screen_。在基于 Debian 或 Ubuntu 的操作系统上，使用 `sudo apt install screen` 安装_Screen_。

1. 只插入要分配 ID 的那一个设备，以便它获得 /dev/ttyACM0
2. 等待几秒钟，因为您的 Linux 操作系统可能在插入后立即尝试将设备识别为调制解调器
3. 运行 `screen /dev/ttyACM0`
4. 输入 `id get` 查看当前 ID
5. 输入 `id set 00000005` 并按回车键以分配 ID 5
6. 输入 `id get` 进行验证，应收到 `00000005` 的回复
7. 使用 Ctrl-a + \ 退出 screen，并用 `y` 确认

请注意，在与设备通信时，ID 值是严格为 32 位的十六进制数（8 位十六进制数字），并带有前导 `0` 填充。

提示：建议在 PCB 上贴上带有 ID 的标签，以避免设备及其端口配置的混淆，因为这很容易损坏您的设备。

{% warning %}
Home Assistant 使用的 Numato 设备应专用于 Home Assistant，并保持永久连接。
{% endwarning %}
