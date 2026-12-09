---
title: "Home Assistant 与 The Things Network（TTN）"
description: "如何将 The Things Network（TTN）的 MQTT 消息传输到本地 broker。"
date: 2017-11-10 14:00:00 +0200
date_formatted: "November 10, 2017"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2017-11-mqtt-ttn/social-ha-ttn.png
---

Home Assistant 针对 [The Things Network（TTN）](https://www.thethingsnetwork.org/)的集成使用其[存储（Storage）](https://www.thethingsnetwork.org/docs/applications/storage/)功能来获取传感器数据。观察 TTN 传感器最简单的方式是使用 [MQTT](https://www.thethingsnetwork.org/docs/applications/mqtt/)，因为它不需要任何额外的配置。

目前 Home Assistant 只支持一个 [MQTT broker](/home-assistant/docs/mqtt/)。这意味着你无法订阅位于不同 broker 上的主题。

<!--more-->

## 订阅 TTN Broker

要查看你的设备发送了什么，请使用像 `mosquitto_sub` 这样的命令行工具订阅主题 `+/devices/+/up`。`<Region>` 是你**应用概览（Application overview）**中 **Handler** 条目的后缀。`<AppID>` 是**应用 ID（Application ID）**，`<AppKey>` 是你的访问密钥。

```bash
$ mosquitto_sub -v -h <Region>.thethings.network -t '+/devices/+/up' -u '<AppID>' -P '<AppKey>'
{
    "app_id": "ha-demo",
    "dev_id": "device01",
    "hardware_serial": "AJDJENDNHRBFBBT",
    "port": 1,
    [...]
```

负载（payload）中包含设备本身的详细信息以及传感器数据。传感器数据存储在 `payload_fields` 中。根据设备的配置，它可能包含单个值或多个值。

## 中继

为了能够在本地处理从连接到 TTN 的设备接收到的 MQTT 数据，我们需要将其传输到本地 broker。使用下面这个简单的脚本，来自指定设备的所有消息在接收后都会重新发布到你的本地 MQTT broker 上。按照上一节所述，用你自己的信息修改该脚本。

```python
"""Relay MQTT messages from The Things Network to a local MQTT broker."""
import paho.mqtt.client as mqtt
import paho.mqtt.publish as publish

DEVICE_NAME = '<DeviceID>'

TTN_BROKER = '<Region>.thethings.network'
TTN_USERNAME = '<AppID>'
TTN_PASSWORD = '<AppKey>'
TTN_TOPIC = '+/devices/{}/up'.format(DEVICE_NAME)

LOCAL_BROKER = '192.168.0.2'
LOCAL_TOPIC = 'home/ttn/garden_temp'


def on_connect(client, userdata, flags, rc):
    """Subscribe to topic after connection to broker is made."""
    print("Connected with result code", str(rc))
    client.subscribe(TTN_TOPIC)


def on_message(client, userdata, msg):
    """Relay message to a different broker."""
    publish.single(
        LOCAL_TOPIC, payload=msg.payload, qos=0, retain=False,
        hostname=LOCAL_BROKER, port=1883, client_id='ttn-local',
        keepalive=60, will=None, auth=None, tls=None, protocol=mqtt.MQTTv311)


client = mqtt.Client()
client.username_pw_set(TTN_USERNAME, password=TTN_PASSWORD)
client.on_connect = on_connect
client.on_message = on_message
client.connect(TTN_BROKER, 1883, 60)

client.loop_forever()
```

保存并运行它。只要你订阅了 `#` 或上面脚本中给出的主题 `home/ttn/garden_temp`，一旦从你的设备接收到 MQTT 消息，你就应该能在本地 broker（此处为 192.168.0.2）上看到它。

```bash
mosquitto_sub -h 192.168.0.2 -t "#" -d
```

## 传感器

现在我们只需要一个带有 `value_template` 的 [`mqtt` 传感器](/home-assistant/integrations/sensor.mqtt/)。通过一个精心编写的自定义传感器，可以显示比状态更多的一点信息。该设备只发送温度 `{"temperature": 7.5}`，但还有其他可用的细节，传感器应该将其显示出来。

```python
"""Support for The Things Network MQTT sensors."""
import asyncio
from datetime import timedelta
import json
import logging

import voluptuous as vol

import homeassistant.components.mqtt as mqtt
from homeassistant.components.mqtt import CONF_STATE_TOPIC
from homeassistant.const import CONF_NAME, CONF_UNIT_OF_MEASUREMENT
from homeassistant.core import callback
import homeassistant.helpers.config_validation as cv
from homeassistant.helpers.entity import Entity

_LOGGER = logging.getLogger(__name__)

DEFAULT_NAME = 'MQTT TTN Sensor'
DEFAULT_FORCE_UPDATE = False
DEPENDENCIES = ['mqtt']

PLATFORM_SCHEMA = mqtt.MQTT_RO_PLATFORM_SCHEMA.extend({
    vol.Optional(CONF_NAME, default=DEFAULT_NAME): cv.string,
    vol.Optional(CONF_UNIT_OF_MEASUREMENT): cv.string,

})


@asyncio.coroutine
def async_setup_platform(hass, config, async_add_devices, discovery_info=None):
    """Set up the TTN MQTT Sensor."""
    async_add_devices([MqttTtnSensor(
        config.get(CONF_NAME), config.get(CONF_STATE_TOPIC),
        config.get(CONF_UNIT_OF_MEASUREMENT))
    ])


class MqttTtnSensor(Entity):
    """Representation of a sensor."""

    def __init__(self, name, state_topic, unit_of_measurement):
        """Initialize the sensor."""
        self._state = None
        self._name = name
        self._unit_of_measurement = unit_of_measurement
        self._attributes = {}
        self._state_topic = state_topic

    def async_added_to_hass(self):
        """Subscribe to MQTT events."""
        @callback
        def message_received(topic, payload, qos):
            """Handle new MQTT messages."""

            try:
                data = json.loads(payload)
            except json.JSONDecodeError:
                _LOGGER.error("Invalid JSON data received: %s", data)

            self._state = data['payload_fields'][next(
                iter(data['payload_fields']))]
            self._attributes = data
            del self._attributes['payload_fields']
            del self._attributes['metadata']
            self.async_schedule_update_ha_state()

        return mqtt.async_subscribe(
            self.hass, self._state_topic, message_received, 0)

    @property
    def should_poll(self):
        """No polling needed."""
        return False

    @property
    def name(self):
        """Return the name of the sensor."""
        return self._name

    @property
    def unit_of_measurement(self):
        """Return the unit this state is expressed in."""
        return self._unit_of_measurement

    @property
    def state_attributes(self):
        """Return the attributes of the entity."""
        return self._attributes

    @property
    def state(self):
        """Return the state of the entity."""
        return self._state
```

将其保存到 `<config_dir>/custom_components/sensor/mqtt_ttn.py`，它就会处理这些消息。

## 配置

现在为你的设备创建 [`mqtt_ttn` 传感器](/home-assistant/integrations/sensor.mqtt/)条目。

```yaml
sensor:
  - platform: mqtt_ttn
    name: TTN Sensor
    state_topic: "home/ttn/garden_temp"
```

这个方案并非生产级、可扩展或稳定的，但在 Home Assistant 能够连接多个 MQTT broker 之前，它可以填补这一空缺。如果你有多个设备，可以将所有消息中继到你的本地 broker，并为 `mqtt_ttn` 传感器添加一个配置变量，以便选择设备。
