---
description: 使用红外发射器控制 Dyson 风扇的集成。
ha_release: '2026.8'
ha_domain: dyson_infrared
---

**Dyson Infrared** {% term integration %}（集成）让您可以使用之前在 Home Assistant 中配置的任意红外发射器来控制 Dyson 设备。

由于该集成通过红外线通信，它以单向、即发即忘的方式工作：命令会发送到设备，但没有反馈通道来确认设备的当前状态。因此，该集成使用假定状态。

## 前提条件

{% include integrations/infrared_controlled.md %}

例如，您可以使用一个 ESPHome 设备，将其红外 LED 对准您的 Dyson 设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device type:
  description: 要控制的 Dyson 设备类型。目前仅支持**风扇**。
Infrared transmitter:
  description: 用于发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的实体，且该集成已设置了红外发射器。
{% endconfiguration_basic %}

## 支持的设备

该集成支持可通过标准 Dyson 红外协议控制的风扇。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
