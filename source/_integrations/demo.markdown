---
description: 关于如何在 Home Assistant 中使用平台演示的说明。
ha_release: 0.7
ha_domain: demo
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Demo** {% term integration %} 允许您使用那些提供实现演示的集成。演示实体是虚拟的，但会向您展示实际平台的外观。这样，您可以运行自己的演示实例，就像在线的 [Home Assistant 演示](/home-assistant/demo/) 一样，同时还可以结合您自己真实的/可用的平台。

可用的演示平台：

- [空气质量](/home-assistant/integrations/air_quality/) (`air_quality`)
- [警报控制面板](/home-assistant/integrations/alarm_control_panel/) (`alarm_control_panel`)
- [二进制传感器](/home-assistant/integrations/binary_sensor/) (`binary_sensor`)
- [按钮](/home-assistant/integrations/button/) (`button`)
- [日历](/home-assistant/integrations/calendar/) (`calendar`)
- [摄像头](/home-assistant/integrations/camera/) (`camera`)
- [温控](/home-assistant/integrations/climate/) (`climate`)
- [卷帘](/home-assistant/integrations/cover/) (`cover`)
- [设备追踪器](/home-assistant/integrations/device_tracker/) (`device_tracker`)
- [风扇](/home-assistant/integrations/fan/) (`fan`)
- [地理位置](/home-assistant/integrations/geo_location/) (`geo_location`)
- [加湿器](/home-assistant/integrations/humidifier/) (`humidifier`)
- [图像处理](/home-assistant/integrations/image_processing/) (`image_processing`)
- [割草机](/home-assistant/integrations/lawn_mower/) (`lawn_mower`)
- [灯](/home-assistant/integrations/light/) (`light`)
- [锁](/home-assistant/integrations/lock/) (`lock`)
- [媒体播放器](/home-assistant/integrations/media_player/) (`media_player`)
- [通知](/home-assistant/integrations/notify/) (`notify`)
- [数字](/home-assistant/integrations/number/) (`number`)
- [遥控器](/home-assistant/integrations/remote/) (`remote`)
- [选择](/home-assistant/integrations/select/) (`select`)
- [传感器](/home-assistant/integrations/sensor/) (`sensor`)
- [警报器](/home-assistant/integrations/siren/) (`siren`)
- [开关](/home-assistant/integrations/switch/) (`switch`)
- [文本](/home-assistant/integrations/text/) (`text`)
- [文本转语音](/home-assistant/integrations/tts/) (`tts`)
- [更新](/home-assistant/integrations/update/) (`update`)
- [吸尘器](/home-assistant/integrations/vacuum/) (`vacuum`)
- [阀门](/home-assistant/integrations/valve/) (`valve`)
- [热水器](/home-assistant/integrations/water_heater/) (`water_heater`)
- [天气](/home-assistant/integrations/weather/) (`weather`)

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
