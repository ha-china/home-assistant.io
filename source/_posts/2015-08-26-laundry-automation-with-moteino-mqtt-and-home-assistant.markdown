---
title: "洗衣自动化：洞察与通知"
description: "Nolan 描述了他如何在洗衣完成时收到通知。"
date: 2015-08-26 08:12 -0700
date_formatted: "August 26, 2015"
author: Nolan Gilley
categories: User-Stories
og_image: /images/blog/2015-08-laundry-automation/moteino-and-sensors.jpg
---


_这是一篇由 Home Assistant 用户及贡献者 [Nolan Gilley](https://github.com/nkgilley) 撰写的客座文章。_

在我们家，洗衣服这件事已经困扰我们相当长一段时间了。我们的洗衣机和烘干机都没有蜂鸣器，这导致衣物常常被遗忘，进而变成需要重新清洗的臭烘烘的一团。我决定用一些廉价的电子元件自己来监控洗衣机和烘干机，以此打造一个解决方案。

作为 Home Assistant 的忠实用户，我认为它是管理界面和通知系统的完美应用。现在我只差一种监控洗衣机和烘干机的方法。我尝试过使用声音传感器，但发现它们不可靠。最终我选择在每台电器的背面安装一个加速度计。我还在洗衣机和烘干机的门上加了磁簧开关，用来检测门是开着还是关着。我把加速度计和磁簧开关连接到一个 [Moteino](https://lowpowerlab.com/moteino/) 上，这是一款带有射频收发器的 Arduino 兼容板。Moteino 可以执行逻辑来判断电器处于哪种状态，并通过无线方式将这些数据传给另一个通过串口连接到我的 Raspberry Pi 的 Moteino。Raspberry Pi 读取串口数据，并通过 MQTT 转发出去供 Home Assistant 使用。这很棒，因为我不必在 Raspberry Pi 上运行 Home Assistant。我可以把它运行在一台更快的机器上，并将 [MQTT 组件](/home-assistant/integrations/mqtt/) 指向我的 Raspberry Pi。

在每台电器运行期间采集了一些加速度计样本数据后，我决定把数据绘制成图，以帮助确定设备处于运行还是关闭状态时的合适阈值。我必须这样做才能得到精确的范围，从而避免烘干机传感器被洗衣机误触发，反之亦然。在下面的图表中，你可以看到连接到洗衣机的加速度计在 x 方向上的加速度。在这里很容易看出洗衣机何时在运行。我对烘干机的加速度计也采用了同样的方法。

<p class='img'>
  <a href='/home-assistant/images/blog/2015-08-laundry-automation/data-graph.png'>
    <img src='/home-assistant/images/blog/2015-08-laundry-automation/data-graph.png' />
  </a>
  显示加速度计数据的图表
</p>

<!--more-->

接下来就只是把所有东西与 Home Assistant 集成起来的问题了。我能够使用 [MQTT 组件](/home-assistant/integrations/mqtt/) 从 Moteino 读取洗衣机和烘干机的状态，并在 Home Assistant 中显示出来。

<p class='img'>
  <img src='/home-assistant/images/blog/2015-08-laundry-automation/screenshot-ha.png' />
  Home Assistant 中烘干机和洗衣机的状态
</p>

接着我编写了 [脚本](/home-assistant/integrations/script/)，每当洗衣机或烘干机完成一次洗涤周期时就会运行。这由 [自动化组件](/home-assistant/getting-started/automation/) 触发。当洗衣完成时，我会让屋里的灯变成红色，并[通过 PushBullet 通知我](/home-assistant/integrations/pushbullet)。一旦衣物得到处理，另一个脚本就会运行，把灯光恢复正常。到目前为止，它非常有用，也非常可靠。

<p class='img'>
  <a href='/home-assistant/images/blog/2015-08-laundry-automation/moteino-and-sensors.jpg'>
    <img src='/home-assistant/images/blog/2015-08-laundry-automation/moteino-and-sensors.jpg' />
  </a>
  左上：磁簧开关。左下：Moteino。右：加速度计。
</p>

使用的材料：

 - [Moteino](https://lowpowerlab.com/moteino/)
 - [2 个加速度计](https://www.amazon.com/dp/B008BOPN40)
 - [2 个磁簧开关](https://www.amazon.com/dp/B01IU7NWMM)
 - [Home Assistant](/home-assistant/)

[Moteino 的草图可在此处获取。](https://codebender.cc/sketch:144743)

Home Assistant 配置：

{% note %}
此处的自动化和脚本语法使用的是已弃用且不再支持的格式。
{% endnote %}

```yaml
mqtt:
  broker: 192.168.1.100
  port: 1883
  keepalive: 60
  qos: 0

sensor:
  platform: mqtt
  name: "Dryer Status"
  state_topic: "sensor/dryer"
  unit_of_measurement: ""

sensor 2:
  platform: mqtt
  name: "Washer Status"
  state_topic: "sensor/washer"
  unit_of_measurement: ""

automation:
  alias: "Dryer complete"

  platform: state
  state_entity_id: sensor.dryer_status
  state_from: "Running"
  state_to: "Complete"

  execute_service: script.turn_on
  service_entity_id: script.dryer_complete

automation 2:
  alias: "Dryer emptied"

  platform: state
  state_entity_id: sensor.dryer_status
  state_from: "Complete"
  state_to: "Empty"

  execute_service: script.turn_on
  service_entity_id: script.dryer_cleared

script:
  dryer_complete:
    alias: "Dryer Complete Script"
    sequence:
      - alias: "Pushbullet Notification"
        execute_service: notify.notify
        service_data:
          message: "The dryer has finished its cycle, please empty it!"
      - alias: "Living Room Lights Red"
        execute_service: scene.turn_on
        service_data:
          entity_id: scene.red
      - delay:
          seconds: 1
      - alias: "Living Room Lights Off"
        execute_service: light.turn_off
        service_data:
          entity_id: group.living_room
      - delay:
          seconds: 1
      - alias: "Living Room Lights Red"
        execute_service: scene.turn_on
        service_data:
          entity_id: scene.red

  dryer_cleared:
    alias: "Dryer Cleared Script"
    sequence:
      - alias: "Living Room Lights Off"
        execute_service: light.turn_off
        service_data:
          entity_id: group.living_room
      - delay:
          seconds: 1
      - alias: "Living Room Lights Normal"
        execute_service: scene.turn_on
        service_data:
          entity_id: scene.normal
```

使用的资源：

 - [Arduino 代码的灵感与帮助](http://www.instructables.com/id/Uber-Home-Automation-w-Arduino-Pi/step13/Washer-Dryer-Smartifier-Water-Leak-Sensor/)
 - [Moteino 代码](https://github.com/LowPowerLab/RFM69/)
