---
title: "使用 NodeMCU 和 Home Assistant 打造洗衣房传感器"
description: "Nolan 介绍了他如何在洗衣完成时收到通知。"
date: 2016-08-03 10:22 -0700
date_formatted: "August 2, 2016"
author: Nolan Gilley
categories: User-Stories
og_image: /images/blog/2016-07-laundry-automation/protoboard.jpg
---

_这是 Home Assistant 用户兼贡献者 [Nolan Gilley](https://github.com/nkgilley) 的客座文章。_

今天我将向你展示如何使用 Home Assistant、一块 NodeMCU（ESP8266）和两个加速度计来自动化我们的洗衣房。这是对[一篇旧文章](/home-assistant/blog/2015/08/26/laundry-automation-with-moteino-mqtt-and-home-assistant/)的重写，当时我使用 Moteino 和 Raspberry Pi 实现了同样的功能。而这个版本只需要一块 NodeMCU。

我们有一台较旧的洗衣机和烘干机，它们在任何洗涤程序完成时都没有任何形式的通知。Home Assistant 显然是解决方案，我只需要为洗衣机和烘干机创建传感器。我尝试过使用声音传感器，但发现它们不可靠。最终我在每台电器的背面安装了一个加速度计。我还在洗衣机和烘干机的门上安装了磁簧开关，用于检测门是开着还是关着。我将加速度计和磁簧开关连接到一块 NodeMCU 上，它会把数据转发到我的 MQTT 服务器。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-laundry-automation/block-diagram.png' />
  电路原理框图
</p>

<!--more-->

在每台电器运行时从加速度计采集了一些样本数据后，我决定将数据绘制成图，以帮助确定设备运行或停止的合适阈值。我必须这样做才能获得精确的范围，以免烘干机传感器被洗衣机误触发，反之亦然。在下面的图表中，你可以看到连接到烘干机的加速度计在各个方向上的加速度。很容易看出烘干机何时在运行。我对洗衣机的加速度计使用了同样的方法。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-laundry-automation/data-graph.png' />
  显示加速度计数据的图表
</p>

接下来就是将所有东西与 Home Assistant 集成。我能够使用 [MQTT 组件](/home-assistant/integrations/mqtt/)从 Moteino 读取洗衣机和烘干机的状态，并在 Home Assistant 中显示。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-laundry-automation/screenshot-ha.png' />
  Home Assistant 中烘干机和洗衣机的状态
</p>

接着我编写了[脚本](/home-assistant/integrations/script/)，每当洗衣机或烘干机完成一次洗涤时就会运行。这是由[自动化组件](/home-assistant/getting-started/automation/)触发的。当洗衣完成时，我会让家里的灯光变红，并[通过 Join 通知我](/home-assistant/integrations/joaoapps_join)。一旦门被打开、衣物被取出，另一个脚本就会运行，将灯光恢复为正常。到目前为止，它一直非常有用且非常可靠。

<p class='img'>
  <a href='/home-assistant/images/blog/2016-07-laundry-automation/protoboard.jpg'>
    <img src='/home-assistant/images/blog/2016-07-laundry-automation/protoboard.jpg' />
  </a>
  连接到 MPU-6050 加速度计的 NodeMCU。
</p>

所用材料：

 - [NodeMCU](https://www.amazon.com/dp/B010O1G1ES)
 - [2 个加速度计](https://www.amazon.com/dp/B008BOPN40)
 - [2 个磁簧开关](https://www.amazon.com/dp/B01IU7NWMM)

[NodeMCU 的 Sketch 可在此处获取。](https://github.com/nkgilley/nodemcu-laundry/blob/master/nodemcu-laundry.ino)

Home Assistant 配置：

```yaml
mqtt:
  broker: 192.168.1.100
  port: 1883
  keepalive: 60
  qos: 0

sensor:
  - platform: mqtt
    name: "Dryer Status"
    state_topic: "sensor/dryer"
    unit_of_measurement: ""

  - platform: mqtt
    name: "Washer Status"
    state_topic: "sensor/washer"
    unit_of_measurement: ""

automation:
  - alias: "Washer complete"
    trigger:
      platform: state
      entity_id: sensor.washer_status
      from: "Running"
      to: "Complete"
    action:
      service: script.turn_on
      target:
        entity_id: script.washer_complete

  - alias: "Washer emptied"
    trigger:
      platform: state
      entity_id: sensor.washer_status
      from: "Complete"
      to: "Empty"
    action:
      service: scene.turn_on
      target:
        entity_id: scene.normal

script:
  washer_complete:
    alias: "Washer Complete"
    sequence:
      - alias: "Join Notification"
        service: notify.join
        data:
          message: "The washing machine has finished its cycle, please empty it!"
      - alias: "Living Room Lights Blue"
        service: scene.turn_on
        target:
          entity_id: scene.blue
```

所用资源：

 - [Arduino 代码的灵感与帮助](http://www.instructables.com/id/Uber-Home-Automation-w-Arduino-Pi/step13/Washer-Dryer-Smartifier-Water-Leak-Sensor/)
