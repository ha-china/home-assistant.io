---
description: 关于如何在 Home Assistant 中使用平台演示的说明。
ha_release: 0.7
ha_domain: demo
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Demo** {% term integration %} 允许您使用那些提供实现演示的集成。演示实体是虚拟的，但会向您展示实际平台的外观。这样，您可以运行自己的演示实例，就像在线的 [Home Assistant 演示](/demo/) 一样，同时还可以结合您自己真实的/可用的平台。

可用的演示平台：

- [空气质量](/integrations/air_quality/) (`air_quality`)
- [警报控制面板](/integrations/alarm_control_panel/) (`alarm_control_panel`)
- [二进制传感器](/integrations/binary_sensor/) (`binary_sensor`)
- [按钮](/integrations/button/) (`button`)
- [日历](/integrations/calendar/) (`calendar`)
- [摄像头](/integrations/camera/) (`camera`)
- [温控](/integrations/climate/) (`climate`)
- [卷帘](/integrations/cover/) (`cover`)
- [设备追踪器](/integrations/device_tracker/) (`device_tracker`)
- [风扇](/integrations/fan/) (`fan`)
- [地理位置](/integrations/geo_location/) (`geo_location`)
- [加湿器](/integrations/humidifier/) (`humidifier`)
- [图像处理](/integrations/image_processing/) (`image_processing`)
- [割草机](/integrations/lawn_mower/) (`lawn_mower`)
- [灯](/integrations/light/) (`light`)
- [锁](/integrations/lock/) (`lock`)
- [媒体播放器](/integrations/media_player/) (`media_player`)
- [通知](/integrations/notify/) (`notify`)
- [数字](/integrations/number/) (`number`)
- [遥控器](/integrations/remote/) (`remote`)
- [选择](/integrations/select/) (`select`)
- [传感器](/integrations/sensor/) (`sensor`)
- [警报器](/integrations/siren/) (`siren`)
- [开关](/integrations/switch/) (`switch`)
- [文本](/integrations/text/) (`text`)
- [文本转语音](/integrations/tts/) (`tts`)
- [更新](/integrations/update/) (`update`)
- [吸尘器](/integrations/vacuum/) (`vacuum`)
- [阀门](/integrations/valve/) (`valve`)
- [热水器](/integrations/water_heater/) (`water_heater`)
- [天气](/integrations/weather/) (`weather`)

要在 Home Assistant 中集成演示平台，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下部分。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
demo:
```

{% configuration %}
"[component]":
  description: 集成的名称，如配置示例上方的列表中所示。
  required: true
  type: string
{% endconfiguration %}
