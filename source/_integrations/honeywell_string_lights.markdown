---
description: 有关如何将 Honeywell String Lights 集成到 Home Assistant 的说明。
ha_release: 2026.5
ha_domain: honeywell_string_lights
---

**Honeywell String Lights** {% term integration %}（集成）允许您从 Home Assistant 控制通过 Honeywell 射频（RF）遥控的灯串套装。

## 前提条件

{% include integrations/radio_frequency_controlled.md %}

发射器必须支持 433.92&nbsp;MHz OOK 传输。例如，您可以使用带有 OOK 发射器的 ESPHome 设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Radio frequency transmitter:
  description: "选择 Home Assistant 应用于控制灯光的射频发射器。仅显示支持 433.92&nbsp;MHz OOK 传输的发射器。"
{% endconfiguration_basic %}

## 假定状态

由于射频传输是单向广播，Home Assistant 无法确认灯光是否真的被打开或关闭。因此该集成采用[假定状态](/home-assistant/integrations/light#assumed-state)模式：状态为 Home Assistant 最后设置的状态，并会在重启后恢复。

## 支持的设备

该集成已使用随附 433.92&nbsp;MHz OOK 遥控器出售的 Honeywell String Lights 进行过测试。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
