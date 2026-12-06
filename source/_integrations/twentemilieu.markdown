---
description: 将 Twente Milieu 集成到 Home Assistant 的说明。
ha_release: 0.97
ha_domain: twentemilieu
---

**Twente Milieu** {% term integration %} 集成让您可以监控由 [Twente Milieu](https://www.twentemilieu.nl/) 提供的即将到来的垃圾收集计划。Twente Milieu 是一家服务于荷兰特文特（Twente）地区各城市的垃圾收集公司，包括恩斯赫德（Enschede）、亨格洛（Hengelo）、阿尔梅洛（Almelo）、博尔讷（Borne）、霍夫范特文特（Hof van Twente）、奥尔登扎尔（Oldenzaal）和洛塞尔（Losser）。此集成帮助您随时了解不同类型垃圾（如有机垃圾、纸张、塑料和不可回收垃圾）的下一次收集日期，确保您不会错过任何收集日。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Postal code:
  description: 地址的邮政编码，例如 "7500AA"。
House number:
  description: 地址的门牌号。
House letter/additional:
  description: 地址的门牌字母或附加信息（如适用）。
{% endconfiguration_basic %}

## 使用场景

通过 Twente Milieu 集成，您可以：

- 监控不同垃圾类型即将到来的收集日期
- 创建自动化，在收集日前提醒您把垃圾桶放出去
- 在日历仪表盘中查看所有即将到来的垃圾收集
- 一目了然地查看下一次垃圾收集的时间

## 支持的功能

### 日历

该集成提供一个 {% term calendar %} 实体（entity），显示 Twente Milieu 所有即将到来的垃圾收集日期。您可以在 {% my calendar title="Calendar dashboard" %} 中查看此日历。

### 传感器

此集成为每种垃圾类型的下一次收集日期创建一个传感器：

- **有机垃圾收集**：有机垃圾的下一次收集日期。
- **包装垃圾收集**：包装垃圾（如塑料、金属和饮料纸盒）的下一次收集日期。
- **纸张垃圾收集**：纸张和纸板的下一次收集日期。
- **不可回收垃圾收集**：不可回收垃圾的下一次收集日期。
- **圣诞树收集**：圣诞树的下一次收集日期，仅在季节性收集期间才有日期。

每个传感器显示其对应垃圾类型的下一次计划收集日期，让您知道何时该放出哪个垃圾桶。

## 数据更新

该集成每小时通过 {% term polling %} Twente Milieu 服务来更新其信息。这确保您在 Home Assistant 中的垃圾收集计划保持最新。

## 示例

以下是在自动化中使用 Twente Milieu 集成的实用示例。

### 在垃圾收集日前一晚发送通知

此示例在收集日前一晚向您的移动设备发送通知，确保您记得放出正确的垃圾桶。

```yaml
automation:
  - alias: "Reminder to put out the bin"
    triggers:
      - trigger: calendar
        event: start
        entity_id: calendar.twente_milieu
        # Fire 12 hours before the calendar event starts,
        # so you get notified the evening before the pickup day.
        offset: "-12:00:00"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Garbage day!"
          message: >
            Reminder: Tomorrow is {{ trigger.calendar_event.summary }} pickup
            day. Don't forget to put out the bin!
```

### 在当天结束时发送通知以收回空垃圾桶

此示例发送通知，提醒您在收集完成后将空垃圾桶收回。

```yaml
automation:
  - alias: "Reminder to bring in the bin"
    triggers:
      - trigger: calendar
        event: end
        entity_id: calendar.twente_milieu
        # Fire 4 hours before the calendar event ends,
        # so you get notified in the evening of the pickup day.
        offset: "-4:00:00"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Bring in the bin!"
          message: >
            Reminder: The waste has been collected today. Don't forget to
            bring in your empty bin!
```

## 已知限制

- Home Assistant 目前不支持翻译日历条目。因此，无论您的语言设置如何，日历中的垃圾收集事件将始终以英文显示。

## 故障排除

此集成没有常见的已知问题。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
