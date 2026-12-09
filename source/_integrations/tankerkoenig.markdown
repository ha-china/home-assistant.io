---
description: 在 Home Assistant 中集成 Tankerkoenig 传感器的说明。
ha_release: 0.107
ha_domain: tankerkoenig
related:
  - docs: /common-tasks/general/#defining-a-custom-polling-interval
    title: 定义自定义轮询间隔
---

**Tankerkoenig** {% term integration %} 集成允许您在 Home Assistant 中通过 [tankerkoenig.de](https://www.tankerkoenig.de/) 监控燃油价格，并根据这些信息设置自动化。

## 前提条件

要使用此集成，您需要一个来自 tankerkoenig 的 API 密钥。
1. 前往 [tankerkoenig API](https://creativecommons.tankerkoenig.de)，在右上角选择 **API-KEY**。
2. 填写表单并申请一个免费的 API 密钥。

{% important %}
tankerkoenig.de 的条款与条件规定该 API 不适用于大规模数据抓取，但并未明确提及数量限制。建议最多监控 10 个加油站，否则将发出警告。
如果您考虑[定义自定义轮询间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)，请记住请求频率应限制为每 5 分钟少于一次。
{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Region name:
    description: "要添加的特定区域的名称。"
API Key:
    description: "要使用的 tankerkoenig API-KEY（_参见[前提条件](#prerequisites)_）。"
Location:
    description: "选择搜索加油站的位置（_默认为在[入门设置](/home-assistant/getting-started/onboarding)期间设置的家庭位置_）"
Search radius:
    description: "在所选位置周围搜索加油站的半径，单位为公里（_默认：2 公里_）"
Stations:
    description: "选择要添加到 Home Assistant 的加油站。"
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Stations:
    description: "选择要添加到 Home Assistant 的加油站。"
Show stations on map:
    description: "是否在地图上显示加油站传感器。"
{% endconfiguration_basic %}

## 数据更新

此集成每 30 分钟从 [tankerkoenig API](https://creativecommons.tankerkoenig.de) 获取一次数据。

## 提供的实体

此集成为每个选定的加油站提供一组 {% term "Binary sensor" %}（二进制传感器）和 {% term Sensor %}（传感器）实体。

| 传感器 | 描述 |
| --- | --- |
| Status | 指示加油站当前是营业中还是已关闭。 |
| Diesel | 柴油的当前价格。 |
| Super | Super 汽油的当前价格。 |
| Super E10 | Super E10 汽油的当前价格。 |

{% note %}
由于 [tankerkoenig.de](https://www.tankerkoenig.de/) 的数据基于德国燃料市场透明办公室（_[Markttransparenzstelle für Kraftstoffe](https://www.bundeskartellamt.de/DE/Aufgaben/MarkttransparenzstelleFuerKraftstoffe/MTS-K_Infotext/mts-k_node.html) MTS-K_）的数据，因此仅提供 `Diesel`、`Super` 和 `Super E10` 这三种基础燃料类型。
{% endnote %}

{% include integrations/actions.md %}

## 使用示例

### 仅在加油站营业时显示当前燃油价格

下面的示例在 {% term frontend %} 中使用常见的[传感器卡片](/home-assistant/dashboards/sensor/)，并添加了一个可见性条件。

```yaml
graph: line
type: sensor
entity: sensor.my_favorite_gas_station_super
detail: 1
name: Favorite Gas Station
visibility:
  - condition: state
    entity: binary_sensor.my_favorite_gas_station_status
    state: "on"
```

## 故障排除

在报告问题之前，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并重启该集成。一旦问题再次出现，请停止调试日志记录（_调试日志文件将自动开始下载_）。此外，_如果仍然可能_，请下载 {% term diagnostics %} 数据。如果您已收集了调试日志和诊断数据，请将它们包含在问题报告中。

## 移除集成

{% include integrations/remove_device_service.md %}
