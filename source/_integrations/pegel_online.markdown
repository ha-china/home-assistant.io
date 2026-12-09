---
description: 如何将 PEGELONLINE 测量数据集成到 Home Assistant 的说明。
ha_release: 2023.8
ha_domain: pegel_online
---

此{% term integration %}使用德国联邦水道与航运管理局（_Wasserstraßen- und Schifffahrtsverwaltung des Bundes_）的 [PEGELONLINE](https://www.pegelonline.wsv.de/) 数据，根据所选测量站的可用数据提供不同的[传感器](#sensors)。

## 数据获取与限制

数据每 5 分钟轮询一次。您可以添加任意数量的测量站，无需身份验证，也没有官方的使用限制，但请牢记“合理使用”原则。

{% include integrations/config_flow.md %}

### 步骤 1 - 位置选择

选择您想要搜索可用水位测量站的区域

{% configuration_basic %}
Latitude:
  description: "搜索区域中心的纬度（_由位置选择器自动填充_）。"
Longitude:
  description: "搜索区域中心的经度（_由位置选择器自动填充_）。"
Radius:
  description: "搜索半径（_单位为 km_）"
{% endconfiguration_basic %}

### 步骤 2 - 测量站选择

{% configuration_basic %}
Station:
  description: "选择您想要添加的测量站。"
{% endconfiguration_basic %}

## 传感器

根据所选测量站的功能，将创建以下{% term sensors %}：

| 传感器名称 | 常用计量单位 |
| --- | --- |
| Air temperature | °C |
| Clearance height（_仅适用于桥梁_） | cm |
| Oxygen level | mg/l |
| pH | `None` |
| Water flow speed | m/s |
| Water level | cm |
| Water temperature | °C |
| Water volume flow | m³/s |

## 使用示例

### 洪水警戒水位通知

创建一个自动化，当您当地的河流达到特定的洪水警戒水位时收到通知。

```yaml
mode: single
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.dresden_elbe_water_level
    above: 500
actions:
  - action: notify.persistent_notification
    metadata: {}
    data:
      message: Flood alert level 2 reached!
```

## 故障排除

无论如何，在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，并在问题再次出现时立即停止调试日志（_调试日志文件将自动开始下载_）。此外，_如果仍然可行_，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

{% include integrations/remove_device_service.md %}
