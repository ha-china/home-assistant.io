---
title: "ESP8266 与 MicroPython - 第 2 部分"
description: "在基于 ESP8266 的设备上使用 MicroPython 和 MQTT，并配合 Home Assistant。"
date: 2016-08-31 06:17:25 +0200
date_formatted: "August 31, 2016"
author: Fabian Affolter
categories: How-To MQTT ESP8266 Micropython
og_image: /images/blog/2016-07-micropython/social.png
---

<img src='/home-assistant/images/blog/2016-07-micropython/micropython.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />
好吧，[ESP8266 与 MicroPython](/home-assistant/blog/2016/07/28/esp8266-and-micropython-part1/) 的第 1 部分确实有点无聊，对吧？这次我们不再从 Home Assistant 中获取信息，而是更进一步，创建我们自己的传感器，并将其状态详情发送到 Home Assistant 实例。

<!--more-->

除了 [HTTP POST](https://en.wikipedia.org/wiki/POST_(HTTP)) 请求之外，MQTT 是（从作者的角度来看）使用 DIY 设备发布信息的最快方式。

你必须做出一个决定：你是想拉取还是[轮询](https://en.wikipedia.org/wiki/Polling_(computer_science))传感器的信息？对于像温度这样变化缓慢的数值，等待几秒钟来获取数值完全没有问题。但如果是运动探测器，状态变化就应该立即在 Home Assistant 中可用，否则可能会被错过。这意味着传感器必须主动将数据发送到 Home Assistant。

拉取的一个例子是 [aREST](/home-assistant/integrations/arest#sensor)。这是使用基于 ESP8266 的设备和 Arduino IDE 的一种绝佳方式。

## MQTT

你可以在 [MicroPython](https://github.com/micropython/micropython-lib) 库概览的 [umqtt](https://github.com/micropython/micropython-lib/tree/master/micropython/umqtt.simple) 部分找到使用 MQTT 进行发布和订阅的简单示例。

下面的示例改编自 [@davea](https://github.com/davea) 的成果，因为我们不想重复造轮子。其配置功能非常巧妙，通过使用一个名为 `/config.json` 的文件来存储配置细节，从而简化了代码。ESP8266 设备将每 5 秒发送一次引脚的值。

```python
import machine
import time
import ubinascii
import webrepl

from umqtt.simple import MQTTClient

# These defaults are overwritten with the contents of /config.json by load_config()
CONFIG = {
    "broker": "192.168.1.19",
    "sensor_pin": 0,
    "client_id": b"esp8266_" + ubinascii.hexlify(machine.unique_id()),
    "topic": b"home",
}

client = None
sensor_pin = None

def setup_pins():
    global sensor_pin
    sensor_pin = machine.ADC(CONFIG['sensor_pin'])

def load_config():
    import ujson as json
    try:
        with open("/config.json") as f:
            config = json.loads(f.read())
    except (OSError, ValueError):
        print("Couldn't load /config.json")
        save_config()
    else:
        CONFIG.update(config)
        print("Loaded config from /config.json")

def save_config():
    import ujson as json
    try:
        with open("/config.json", "w") as f:
            f.write(json.dumps(CONFIG))
    except OSError:
        print("Couldn't save /config.json")

def main():
    client = MQTTClient(CONFIG['client_id'], CONFIG['broker'])
    client.connect()
    print("Connected to {}".format(CONFIG['broker']))
    while True:
        data = sensor_pin.read()
        client.publish('{}/{}'.format(CONFIG['topic'],
                                          CONFIG['client_id']),
                                          bytes(str(data), 'utf-8'))
        print('Sensor state: {}'.format(data))
        time.sleep(5)

if __name__ == '__main__':
    load_config()
    setup_pins()
    main()
```

订阅主题 `home/#` 或创建一个 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/)，以检查传感器数值是否已发布。

```bash
mosquitto_sub -h 192.168.1.19 -v -t "home/#"
```

```yaml
sensor:
  - platform: mqtt
    state_topic: "home/esp8266_[last part of the MAC address]"
    name: "MicroPython"
```

[@davea](https://github.com/davea) 创建了 [sonoff-mqtt](https://github.com/davea/sonoff-mqtt)。这段代码同样可以在基于 ESP8622 的设备上运行，并展示了如何使用按钮来控制继电器。
