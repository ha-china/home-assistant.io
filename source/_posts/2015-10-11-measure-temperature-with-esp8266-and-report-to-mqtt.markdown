---
title: "使用 ESP8266 将温度上报到 MQTT"
description: "使用 ESP8266 和 HDC1008 的分步教程。"
date: 2015-10-11 12:10:00 -0700
date_formatted: "October 11, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories: How-To MQTT ESP8266
og_image: /images/blog/2015-10-esp8266-temp/ha-sensor.png
---

{::options coderay_line_numbers="table" /}

我最近了解到了 ESP8266，这是一款售价 5 美元、自带 WiFi 且与 Arduino 兼容的芯片。这意味着你所有的 DIY 项目现在都可以用极低的价格完成。

在本教程中，我将介绍如何上手 ESP8266，获取温度和湿度，并将其上报到 MQTT，以便 Home Assistant 读取。

<p class='img'>
<img src='/home-assistant/images/blog/2015-10-esp8266-temp/setup.png' />
最终搭建完成的照片（外加 2 个 LED 作装饰）
</p>

<p class='img'>
<img src='/home-assistant/images/blog/2015-10-esp8266-temp/ha-sensor.png' />
Home Assistant 会记录历史数值，并允许你将其集成到自动化中。
</p>

<!--more-->

### 组件

我的采购都是在 Adafruit 完成的：

 - [Adafruit HUZZAH ESP8266 Breakout](http://www.adafruit.com/product/2471)（[组装说明](https://learn.adafruit.com/adafruit-huzzah-esp8266-breakout/assembly)）
 - [Adafruit HDC1008 温湿度传感器扩展板](http://www.adafruit.com/product/2635)（[组装说明](https://learn.adafruit.com/adafruit-hdc1008-temperature-and-humidity-sensor-breakout/assembly)）
 - [MQTT 服务器](/home-assistant/integrations/mqtt/#picking-a-broker)

_除此之外，你还需要常用的硬件原型设备：面包板、一些导线、电烙铁 + 焊锡、串口 USB 线。_

### 替代方案

自本文发布以来，HDC1008 已经停产。以下是替代方案的更新版 sketch：

 - [DHT22 传感器](https://www.adafruit.com/product/385)及[更新版 sketch](https://gist.github.com/balloob/1176b6d87c2816bd07919ce6e29a19e9)。
 - [BME280 传感器](https://www.adafruit.com/product/2652)及[更新版 sketch](https://gist.github.com/mtl010957/9ee85fb404f65e15c440b08c659c0419)。

### 连接

在面包板上，将 ESP8266 与 HDC1008 按以下方式连接：

| ESP8266 | HDC1008 |
| ------- | ------- |
| GND | GND
| 3V | Vin
| 14 | SCL
| #2 | SDA

_`#2` 和 `14` 是我自己选的，你可以在 sketch 中进行配置。_

### 准备你的 IDE

按照[这些说明](https://github.com/esp8266/Arduino#installing-with-boards-manager)安装并配置用于 ESP8266 开发的 Arduino IDE。

安装完成后，打开 Arduino IDE，在菜单中点击 `sketch` -> `include library` -> `manage libraries`，并安装以下库：

- PubSubClient by Nick 'O Leary
- Adafruit HDC1000

### Sketch

如果你已经完成了前面的步骤，那么一切就绪了。

 - 打开 Arduino IDE 并新建一个 sketch（`File` -> `New`）
 - 将下面的 sketch 复制粘贴到 Arduino IDE 中
 - 调整第 6 - 14 行的值以匹配你的设置
 - 可选：如果你想连接没有用户名或密码的 MQTT 服务器，请调整第 62 行。
 - 要让 ESP8266 接受我们的新 sketch，必须将其置于上传模式。在 ESP8266 设备上，按住 GPIO0 按钮的同时按下复位按钮。红色 LED 将以半亮度发光，表示已进入上传模式。
 - 按下 Arduino IDE 中的上传按钮
 - 打开串口监视器（`Tools` -> `Serial Monitor`）查看设备的输出

这个 sketch 会连接到你的 WiFi 网络和 MQTT 代理（broker）。它每秒从传感器读取一次温度和湿度。如果与上次上报的值相差大于 1，就会将其上报到 MQTT 服务器。上报到 MQTT 代理的消息会以 retain 设置为 `True` 的方式发送。这意味着任何连接到该 MQTT 主题的客户端都会自动收到最后上报的值。

```cpp
#include <ESP8266WiFi.h>
#include <Wire.h>
#include <PubSubClient.h>
#include <Adafruit_HDC1000.h>

#define wifi_ssid "YOUR WIFI SSID"
#define wifi_password "WIFI PASSWORD"

#define mqtt_server "YOUR_MQTT_SERVER_HOST"
#define mqtt_user "your_username"
#define mqtt_password "your_password"

#define humidity_topic "sensor/humidity"
#define temperature_topic "sensor/temperature"

WiFiClient espClient;
PubSubClient client(espClient);
Adafruit_HDC1000 hdc = Adafruit_HDC1000();

void setup() {
  Serial.begin(115200);
  setup_wifi();
  client.setServer(mqtt_server, 1883);

  // Set SDA and SDL ports
  Wire.begin(2, 14);

  // Start sensor
  if (!hdc.begin()) {
    Serial.println("Couldn't find sensor!");
    while (1);
  }
}

void setup_wifi() {
  delay(10);
  // We start by connecting to a WiFi network
  Serial.println();
  Serial.print("Connecting to ");
  Serial.println(wifi_ssid);

  WiFi.begin(wifi_ssid, wifi_password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("");
  Serial.println("WiFi connected");
  Serial.println("IP address: ");
  Serial.println(WiFi.localIP());
}

void reconnect() {
  // Loop until we're reconnected
  while (!client.connected()) {
    Serial.print("Attempting MQTT connection...");
    // Attempt to connect
    // If you do not want to use a username and password, change next line to
    // if (client.connect("ESP8266Client")) {
    if (client.connect("ESP8266Client", mqtt_user, mqtt_password)) {
      Serial.println("connected");
    } else {
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again in 5 seconds");
      // Wait 5 seconds before retrying
      delay(5000);
    }
  }
}

bool checkBound(float newValue, float prevValue, float maxDiff) {
  return !isnan(newValue) &&
         (newValue < prevValue - maxDiff || newValue > prevValue + maxDiff);
}

long lastMsg = 0;
float temp = 0.0;
float hum = 0.0;
float diff = 1.0;

void loop() {
  if (!client.connected()) {
    reconnect();
  }
  client.loop();

  long now = millis();
  if (now - lastMsg > 1000) {
    lastMsg = now;

    float newTemp = hdc.readTemperature();
    float newHum = hdc.readHumidity();

    if (checkBound(newTemp, temp, diff)) {
      temp = newTemp;
      Serial.print("New temperature:");
      Serial.println(String(temp).c_str());
      client.publish(temperature_topic, String(temp).c_str(), true);
    }

    if (checkBound(newHum, hum, diff)) {
      hum = newHum;
      Serial.print("New humidity:");
      Serial.println(String(hum).c_str());
      client.publish(humidity_topic, String(hum).c_str(), true);
    }
  }
}
```

### 配置 Home Assistant

最后一步是将传感器数值集成到 Home Assistant 中。这可以通过设置 Home Assistant 连接到 MQTT 代理并订阅传感器主题来实现。

```yaml
mqtt:
  broker: YOUR_MQTT_SERVER_HOST
  username: your_username
  password: your_password

sensor:
  platform: mqtt
  name: "Temperature"
  state_topic: "sensor/temperature"
  qos: 0
  unit_of_measurement: "ºC"

sensor 2:
  platform: mqtt
  name: "Humidity"
  state_topic: "sensor/humidity"
  qos: 0
  unit_of_measurement: "%"
```
