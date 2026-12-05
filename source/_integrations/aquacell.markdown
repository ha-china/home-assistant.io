---
description: 将 AquaCell 与 Home Assistant 集成的说明。
ha_release: 2024.7
ha_domain: aquacell
---

AquaCell 是由 [Culligan](https://culliganinternational.com) 制造的软水设备。[AquaCell](https://www.aquacell-waterontharder.nl/) {% term integration %} 允许您在 Home Assistant 中监控您的 AquaCell 设备。
您需要使用在 **AquaCell** 应用中所使用的 Aquacell 账户信息。

此集成还支持其他 [Culligan 品牌](https://culliganinternational.com/brands)的软水机，例如 [Harvey](https://www.harveywatersofteners.co.uk/) 和 [TwinTec](https://www.twintec.com/)（由 Harvey 制造）软水机。

## 支持的设备

此集成仅适用于配备 **i-Lid** 并通过 'Mijn AquaCell' 或 'myHarvey' 移动应用进行配置的软水机型号。
这些型号也可以通过所需的弧形盐块来识别。

- [AquaCell](https://www.aquacell-waterontharder.nl/aquacell)
- [HarveyArc Water Softener](https://www.harveywatersofteners.co.uk/products/water-softeners/harveyarc-water-softener)
- [TwinTec Cobalt](https://www.twintec.com/our-products/tt-cobalt/)

Mijn AquaCell 应用可以在 [Apple App Store](https://apps.apple.com/app/id1632415201) 或 [Google Play](https://play.google.com/store/apps/details?id=com.aquacell.sws) 上找到。

myHarvey 应用可以在 [Apple App Store](https://apps.apple.com/app/id1551338436) 或 [Google Play](https://play.google.com/store/apps/details?id=com.harvey.sws) 上找到。

## 前提条件

在将软水机集成到 Home Assistant 之前，需要先使用官方应用对其进行设置。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email address:
  description: 用于登录监控软水机的移动应用的电子邮件地址。
  required: true
  type: string
Password:
  description: 用于登录监控软水机的移动应用的密码。
  required: true
  type: string
{% endconfiguration_basic %}

## 传感器

此集成为软水机设备的以下信息提供 {% term sensors %}：

- 剩余盐量百分比。
- 达到 0% 盐位前的剩余时间。
- i-Lid 电池电量。
- Wi-Fi 信号强度。
- 上次更新时间。软水机上次向云端报告数据的时间。

## 使用场景

该集成提供用于监控软水机盐位的传感器。您可以使用这些信息创建自动化，例如，在盐位过低需要补充时通知您。

您还可以轻松绘制盐位传感器随时间变化的历史记录，从而更深入地了解使用情况。

## 示例

以下示例展示了如何在 Home Assistant 自动化中使用此集成。

### 盐量即将耗尽时发送通知

以下示例在任一侧的盐量即将耗尽时向您的移动设备发送通知。

```yaml
automation:
  - alias: "Notify when salt is running low"
    triggers:
      - trigger: numeric_state
        entity_id:
          - sensor.my_softener_salt_left_side_percentage
          - sensor.my_softener_salt_right_side_percentage
        below: 10

    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          title: "Softener is almost out of salt"
          message: > 
            Place new salt blocks in the softener.
```

## 数据更新

该设备不会频繁更新，此集成每天从云端{% term polling %}一次新数据。

## 已知限制

此集成没有已知的限制。

## 故障排除

此集成没有常见问题。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
