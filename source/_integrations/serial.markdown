---
description: 如何将来自串口连接传感器的数据集成到 Home Assistant 的说明。
ha_release: 0.56
ha_domain: serial
related:
  - docs: /connectivity/serial/
    title: 关于串口连接
  - docs: /docs/templating/where-to-use/#processing-incoming-data
    title: 使用模板处理传入数据
---

{% warning %}
**Raw Serial** {% term integration %} 从串口读取原始文本。要获得有用的值，通常需要用模板处理该文本。大多数带串口的设备已经有相应的集成来为你处理连接。在使用此集成之前，请先在[集成](/home-assistant/integrations/)中搜索你的设备或其品牌。
{% endwarning %}

**Raw Serial** {% term integration %} 使用连接到串口、且 Home Assistant 可访问的设备的提供的数据。该端口可以位于运行 Home Assistant 的系统上，也可以通过网络共享，例如通过串口代理。

本页介绍 **Raw Serial** 集成。要详细了解串口连接，请参阅[串口](/home-assistant/connectivity/serial/)。

要查看你的串口上到达的是何种数据，请使用串口终端程序。在 Linux 上，使用 `minicom` 或 `picocom`。在 macOS 上，使用 `screen`。在 Windows 上，使用 `PuTTY`。

```bash
sudo minicom -D /dev/ttyACM0
```

## Raw Serial 传感器

**Raw Serial** 传感器从串口读取原始数据，并使其作为传感器{% term entity %}可用。当你的设备没有可用的集成时，请使用它。

要添加 Raw Serial 传感器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: serial
    serial_port: /dev/ttyACM0
```

{% configuration %}
serial_port:
  description: "要读取的串口的[设备路径](/home-assistant/connectivity/serial/#device-path)。在有可用链接的地方，请使用 `/dev/serial/by-id/...` 链接。避免使用 `/dev/ttyUSB0` 和 `/dev/ttyACM0` 之类的路径，因为它们的映射可能会发生变化；换句话说，哪个设备显示为 `ttyACM0` 会有所不同。对于 Home Assistant 通过网络访问的端口，请改用其 URL，例如 `socket://192.168.1.10:4001`。"
  required: true
  type: string
name:
  description: 传感器的名称。
  required: false
  default: Serial Sensor
  type: string
baudrate:
  description: "串口的[波特率](/home-assistant/connectivity/serial/#baud-rate)，单位为比特每秒。"
  required: false
  default: 9600
  type: integer
bytesize:
  description: "数据位数。可能的值：`5`、`6`、`7`、`8`。"
  required: false
  default: 8
  type: integer
parity:
  description: "奇偶校验。可能的值：`N`（无）、`E`（偶）、`O`（奇）、`M`（标记）、`S`（空格）。"
  required: false
  default: "N"
  type: string
stopbits:
  description: "停止位数。可能的值：`1`、`1.5`、`2`。"
  required: false
  default: 1
  type: float
xonxoff:
  description: 启用软件流控制。
  required: false
  default: false
  type: boolean
rtscts:
  description: 启用硬件（RTS/CTS）流控制。
  required: false
  default: false
  type: boolean
dsrdtr:
  description: 启用硬件（DSR/DTR）流控制。
  required: false
  default: false
  type: boolean
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)，用于从串口数据中提取值。"
  required: false
  type: template
{% endconfiguration %}

## 用于 Template 传感器的 `value_template`

### TMP36

```yaml
"{{ (((states('sensor.serial_sensor') | float * 5 / 1024 ) - 0.5) * 100) | round(1) }}"
```

## 查找串口的设备路径

要查找用于 `serial_port` 选项的设备路径，请前往**设置** > **连接** > **串口**。在你的端口旁边，选择**端口信息** {% icon "mdi:information-outline" %} 并复制**设备**字段。有关此面板的更多详细信息，请参阅[查看你的串口](/home-assistant/connectivity/serial/#viewing-your-serial-ports)。

如果 Home Assistant 检测到某个串口，但它仅被 {% term "`configuration.yaml`" %} 中配置的串口传感器使用，或仅被 Modbus 使用，则该端口不会被记录为具有使用者。因此，它会出现在面板的**可用**部分，而不是**已连接**部分。

## 示例

### Arduino

对于 Arduino 系列的控制器，一个读取温度和湿度的可行示例草图可能如下所示。返回的数据为 JSON 格式，可以使用[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)将其拆分为各个传感器值。

```c
#include <ArduinoJson.h>

void setup() {
  Serial.begin(115200);
}

void loop() {
  StaticJsonDocument<100> jsonBuffer;

  jsonBuffer["temperature"] = analogRead(A0);
  jsonBuffer["humidity"] = analogRead(A1);

  serializeJson(jsonBuffer, Serial);
  Serial.println();
  
  delay(1000);
}
```

### 以文本字符串形式返回多个传感器的设备

对于以带分隔符的拼接值字符串返回多个传感器的设备（即返回的字符串不是 JSON 格式），你可以创建多个模板传感器，全部使用相同的串口响应。例如，来自 [Sparkfun USB Weather Board](https://www.sparkfun.com/products/retired/9800) 的数据流在其返回的文本字符串中包含温度、湿度和气压。示例返回数据：

```c
$,24.1,50,12.9,1029.83,0.0,0.00,*
$,24.3,51,12.8,1029.76,0.0,0.00,*
```

要将此解析为各个传感器，请使用逗号分隔符进行拆分，然后为每个关注的项目创建一个模板传感器。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: serial
    serial_port: /dev/ttyUSB0
    baudrate: 9600

template:
  sensor:
    - name: Temperature
      unit_of_measurement: "°C"
      state: "{{ states('sensor.serial_sensor').split(',')[1] | float(default=0) }}"
    - name: Humidity
      unit_of_measurement: "%"
      state: "{{ states('sensor.serial_sensor').split(',')[2] | float(default=0) }}"
    - name: Barometer
      unit_of_measurement: "mbar"
      state: "{{ states('sensor.serial_sensor').split(',')[4] | float(default=0) }}"
```

### Digispark USB Development Board

这篇[博客文章](/home-assistant/blog/2017/10/23/simple-analog-sensor/)介绍了使用 Digispark USB Development Board 进行设置的方法。

## 故障排查

对于串口连接本身的问题，例如端口未列出或设备无响应，请参阅[串口连接故障排查](/home-assistant/connectivity/serial/#troubleshooting)。
