---
title: "串口模拟传感器"
description: "在 Home Assistant 中使用 Digispark。"
date: 2017-10-23 08:00:00 +0200
date_formatted: "October 23, 2017"
author: Fabian Affolter
categories: How-To
og_image: /images/blog/2017-10-analog-sensor/analog-sensor.png
---


这篇博文介绍如何为 Home Assistant 构建一个超级简单的模拟传感器。物理传感器将通过其虚拟串口发送数据，因为它将通过 USB 连接。这个概念类似于 [TEMPer USB](/home-assistant/integrations/temper) 设备。连接到微控制器上的传感器可以是任何输出模拟信号的传感器，从亮度到土壤湿度再到温度都可以。

微控制器只会传输模拟输入引脚的电压值，该值介于 0 到 1024 之间。Home Assistant 将使用新的 [`serial`](/home-assistant/integrations/serial) 传感器平台来读取数据，并执行操作将原始读数转换为真实的测量值。这意味着，如果您更换了所连接的传感器类型，无需调整微控制器的代码。

<p class='img'>
  <img src='/home-assistant/images/blog/2017-10-analog-sensor/analog-sensor.png' />
  组装好的传感器
</p>

<!--more-->

本教程所需的所有零件从中国购买不到 2 欧元或 2 美元。我将使用以下物品，它们在我的工具箱里已经备有：

- [Digispark USB 开发板](http://digistump.com/category/1)
- 温度传感器 [TMP36](http://www.analog.com/media/en/technical-documentation/data-sheets/TMP35_36_37.pdf)（或任何其他输出模拟信号的传感器）
- 连接线（如果您不想将传感器直接连接到开发板上）

接线很简单。

| 传感器 | Digispark |
|--------|-----------|
| GND    | GND       |
| VCC    | 5V        |
| VOUT   | P4        |

还有其他相同尺寸的开发板可供选择，比如搭载性能强大得多的 Mega32U4 芯片的开发板。不过，只要调整下面提供的代码，它同样适用于 Arduino 系列的开发板。

这个草图（sketch）非常简单。我们将每 5 秒向虚拟[串口输出](https://digistump.com/wiki/digispark/tutorials/digicdc)发送一次读数。不需要任何逻辑。一个小小的加分项是，板载 LED 会闪烁，作为开发板正常工作的指示。将代码[上传](https://digistump.com/wiki/digispark)到您的 Digispark 开发板。请记住，上传过程与 Arduino 或 ESP8266 开发板不同。

```cpp
#include <DigiCDC.h>

#define LED_PIN 1
#define INPUT_PIN 2  // Physical pin P4 is analog input 2

void setup() {
  SerialUSB.begin();
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  if (SerialUSB.available()) {
    digitalWrite(LED_PIN, HIGH);
    SerialUSB.delay(250);

    int reading = analogRead(INPUT_PIN);
    SerialUSB.println(reading);

    digitalWrite(LED_PIN, LOW);
    SerialUSB.delay(5000);
  }
}
```

要让它适用于其他开发板，只需使用 [`Serial.begin(115200);`](https://www.arduino.cc/en/Reference/Serial) 和 [`Serial.println(reading);`](https://www.arduino.cc/en/Serial/Println)。

如果您使用 `minicom` 之类的工具连接到系统的串口 `/dev/ttyACM0`，就能获取到数据。要在 Home Assistant 中使用该传感器，需要设置 [`serial`](/home-assistant/integrations/serial) 传感器平台。

```yaml
sensor:
  - platform: serial
    port: /dev/ttyACM0
```

物理传感器读取引脚的当前电压。[模板传感器（template sensor）](/home-assistant/integrations/template)获取该读数并将其转换为测量值。传感器单元的数据手册中通常包含相关计算的详细信息。

{% raw %}
```yaml
  - platform: template
    sensors:
      temperature:
        friendly_name: Temperature
        unit_of_measurement: "°C"
        value_template: "{{ (((states('sensor.serial_sensor') | float * 5 / 1024 ) - 0.5) * 100) | round(1) }}"
```
{% endraw %}

如果您不想在前端看到原始数据，可以将串口传感器隐藏起来，这样就大功告成了。使用 Digispark 的整套方案并不十分可靠，因为它没有硬件 USB 支持。作为演示用途，只要您的自动化规则不依赖它，这个传感器就能以极小的成本完成它该做的工作。
