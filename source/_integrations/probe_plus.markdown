---
description: 关于如何将 Probe Plus 食物温度探针集成到 Home Assistant 的说明。
ha_release: 2025.6
ha_domain: probe_plus
---

**Probe Plus** {% term integration %} 允许您通过 Home Assistant 查看 [Probe Plus](https://play.google.com/store/apps/details?id=com.yscoco.thermoex) 支持的食物温度探针的详细信息。

如果您的探针在 Home Assistant 主机的蓝牙范围内，并且 [Bluetooth](/home-assistant/integrations/bluetooth) 集成已完全加载，那么只要型号名称以 FM2 开头，探针就会被自动发现。如果您手动配置设备，则需要在设置过程中保持探针处于开启状态。

集成设置完成后，Home Assistant 将每 15 秒尝试连接一次您的探针。这意味着在您将探针从充电座中取出到 Home Assistant 连接上它之间，有时会有短暂的延迟。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device:
  description: "作为您探针的蓝牙设备。"
{% endconfiguration_basic %}

## 可用功能

### 传感器

- **电池电量**：中继器和探针的当前电池电量。
- **温度**：探针的当前温度读数。
- **探针信号强度**：探针与其充电座之间的信号强度。
- **中继器电压**：充电座内电池的电压（并非所有型号都支持）。
- **探针电压**：探针内部电池的电压。

## 支持的设备

以下设备已通过此集成成功测试：

- FMC210/FMC213

如果您已使用其他探针型号成功测试了此集成，请通过完善本文档或在 GitHub 上提交 issue 告诉我们。

## 可能的使用场景

此集成可用于监控食物温度，您可以将其与 Home Assistant Voice 结合使用，在食物烹饪完成时提醒您。此外，由于支持多个探针，如果您正在烹饪一顿丰盛的家庭大餐，您可以在一个仪表盘上查看所有食物的温度。

## 已知限制

- 当此集成为您的设备配置后，您将无法使用官方应用，因为一次仅支持一个连接。
- 此集成假定探针配置为以摄氏度读取温度。如果您使用的是华氏度，请确保在设置之前已在应用中更改此设置。可以使用模板辅助元素（helper）在单位之间进行转换。

## 故障排除

{% details "Device not discovered or found" %}

请确保您的探针已从充电座中取出，并且充电座在您的 Home Assistant 实例的蓝牙范围内。如果您的实例距离太远，[ESPHome 蓝牙代理](https://esphome.io/components/bluetooth_proxy/)是扩大范围的好方法。在 Probe Plus 集成中开启调试设置并检查您的日志。
{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
