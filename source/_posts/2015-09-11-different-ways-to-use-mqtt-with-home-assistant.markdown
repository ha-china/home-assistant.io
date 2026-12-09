---
title: "在 Home Assistant 中使用 MQTT"
description: "本文介绍了在 Home Assistant 中使用 MQTT 的三种不同方式。"
date: 2015-09-11 11:19:38 +0200
date_formatted: "September 11, 2015"
author: Fabian Affolter
categories: How-To MQTT
og_image: /images/blog/2015-09-mqtt/arduino.png
---

{::options coderay_line_numbers="table" /}

<img src='/home-assistant/images/supported_brands/mqtt.png' style='border:none; box-shadow: none; float: right;' height='80' /> [MQTT](https://en.wikipedia.org/wiki/MQTT) 支持最近已被添加到 Home Assistant 中。[MQTT 组件](/home-assistant/integrations/mqtt/)（component）能让你做各种各样的事情。你很可能会用它来与你的设备进行通信。但 Home Assistant 并不关心数据来自哪里，也不局限于真实的硬件，只要支持 MQTT 即可。这意味着无论数据是来自人类、网络服务还是设备，都没有关系。

本博客中的[洗衣自动化](/home-assistant/blog/2015/08/26/laundry-automation-with-moteino-mqtt-and-home-assistant/)文章展示了一个很好的例子。

本文将简要介绍在 Home Assistant 中使用 MQTT 的一些其他可能性。

<!--more-->

## 手动使用

作为人类，与 Home Assistant 传感器交互的最简单（但不是最酷）的方式是手动执行一条命令。让我们创建一个"Mood"（心情）传感器。为简单起见，Home Assistant 和 MQTT 代理（broker）都运行在同一台主机上。需要添加到 `configuration.yaml` 文件的配置片段由两部分组成：一部分用于代理，另一部分用于传感器。

```yaml
mqtt:
  broker: 127.0.0.1

sensor:
  - platform: mqtt
    name: "Fabian's Mood"
    state_topic: "home-assistant/fabian/mood"
```

重启 Home Assistant 后，"Mood"传感器将出现在前端界面中。有关 MQTT 本身和传感器配置的更多详细信息，请参阅 [MQTT 组件](/home-assistant/integrations/mqtt/)或 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/)文档。

现在我们可以设定心情了。这里使用随 `mosquitto` 附带的命令行工具（`mosquitto_pub`）来发送 MQTT 消息。

```bash
mosquitto_pub  -h 127.0.0.1 -t "home-assistant/fabian/mood" -m "bad"
```

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-mqtt/mood.png' />
  Mood 传感器
</p>

这是一个非常糟糕的例子。在现实世界中不要这样做，因为你将无法生成历史数据的图表。最好使用数值。

## Python MQTT 绑定

我知道上一节相当无聊。如果桌面上有电脑，没有人愿意手动发送 MQTT 消息。如果你正在买彩票，那么这一节就是为你准备的。即使不买，也请读一读，因为彩票只是一个例子 :-).

这个示例使用了 [Paho MQTT Python 绑定](https://eclipse.org/paho/clients/python/)，因为这些绑定应该已经安装在运行 Home Assistant 的主机上。如果你想在另一台机器上使用这个示例，请确保已安装这些绑定（`pip3 install paho-mqtt`）。

第一步是向 `configuration.yaml` 文件添加一个额外的 MQTT 传感器。该传感器将被称为"Lottery"（彩票），测量单位为"No."。

```yaml
  - platform: mqtt
    name: "Lottery"
    state_topic: "home-assistant/lottery/number"
    unit_of_measurement: "No."
```

别忘了重启 Home Assistant 以使配置生效。

要玩彩票，我们需要 1 到 49 之间可以在彩票上勾选的数字。这些数字应该是随机的，并显示在 Home Assistant 前端界面中。下面的 Python 脚本是另一个关于如何从命令行发送 MQTT 消息的简单示例；这次是在循环中发送。更多信息和示例请查看 [Paho MQTT](https://eclipse.org/paho/clients/python/docs/) 文档。

```python
#!/usr/bin/python3
#
import time
import random
import paho.mqtt.client as mqtt
import paho.mqtt.publish as publish

broker = '127.0.0.1'
state_topic = 'home-assistant/lottery/number'
delay = 5

# Send a single message to set the mood
publish.single('home-assistant/fabian/mood', 'good', hostname=broker)

# Send messages in a loop
client = mqtt.Client("ha-client")
client.connect(broker)
client.loop_start()

while True:
    client.publish(state_topic, random.randrange(0, 50, 1))
    time.sleep(delay)
```

每 5 秒就会有一条包含新数字的消息发送到代理，并被 Home Assistant 接收。顺便说一句，我现在的心情好多了。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-mqtt/lottery.png' />
  Lottery 传感器
</p>

只需几行 Python 代码和一个 MQTT 代理，你就可以创建自己的"智能设备"，或者向 Home Assistant 发送你从未想过的信息。当然，这并不局限于 Python。只要有可用的 MQTT 库，该设备现在就可以与 Home Assistant 一起使用了。

## Arduino

要开始使用能够发送 MQTT 消息的真实硬件，Arduino 平台是一种廉价的方式。本节使用了一块带有以太网扩展板和光敏电阻的 Arduino UNO。光敏电阻连接到模拟引脚 0（A0），输出范围为 0 到 1024。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-mqtt/arduino-shield.png' />
  带有以太网扩展板和光敏电阻的 Arduino UNO
</p>

Arduino 的 [MQTT 客户端](http://knolleary.github.io/pubsubclient/)需要在你的 Arduino IDE 中可用。下面你将找到一个可以作为起点的 sketch（程序草图）。请根据需要修改 IP 地址、MAC 地址和引脚，然后将 sketch 上传到你的 Arduino。

```c
/*
  This sketch is based on the basic MQTT example by
  http://knolleary.github.io/pubsubclient/
*/

#include <SPI.h>
#include <Ethernet.h>
#include <PubSubClient.h>

#define DEBUG 1 // Debug output to serial console

// Device settings
IPAddress deviceIp(192, 168, 0, 43);
byte deviceMac[] = { 0xAB, 0xCD, 0xFE, 0xFE, 0xFE, 0xFE };
char* deviceId  = "sensor01"; // Name of the sensor
char* stateTopic = "home-assistant/sensor01/brightness"; // MQTT topic where values are published
int sensorPin = A0; // Pin to which the sensor is connected to
char buf[4]; // Buffer to store the sensor value
int updateInterval = 1000; // Interval in milliseconds

// MQTT server settings
IPAddress mqttServer(192, 168, 0, 12);
int mqttPort = 1883;

EthernetClient ethClient;
PubSubClient client(ethClient);

void reconnect() {
  while (!client.connected()) {
#if DEBUG
    Serial.print("Attempting MQTT connection...");
#endif
    if (client.connect(deviceId)) {
#if DEBUG
      Serial.println("connected");
#endif
    } else {
#if DEBUG
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again in 5 seconds");
#endif
      delay(5000);
    }
  }
}

void setup() {
  Serial.begin(57600);
  client.setServer(mqttServer, mqttPort);
  Ethernet.begin(deviceMac, deviceIp);
  delay(1500);
}

void loop() {
  if (!client.connected()) {
    reconnect();
  }
  client.loop();

  int sensorValue = analogRead(sensorPin);
#if DEBUG
  Serial.print("Sensor value: ");
  Serial.println(sensorValue);
#endif
  client.publish(stateTopic, itoa(sensorValue, buf, 10));
  delay(updateInterval);
}
```

Arduino 将每秒发送一次传感器的数值。要在 Home Assistant 中使用这些数据，请向 `configuration.yaml` 文件添加一个额外的 MQTT 传感器。

```yaml
  - platform: mqtt
    name: "Brightness"
    state_topic: "home-assistant/sensor01/brightness"
    unit_of_measurement: "cd"
```

重启 Home Assistant 后，你的 Arduino 的数值就可以使用了。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-09-mqtt/arduino.png' />
  Brightness 传感器
</p>

我希望这篇文章能给你一些关于 Home Assistant 和 MQTT 用法的启发。如果你正在开发一个包含 Home Assistant 的酷炫项目，请告诉我们。
