---
title: Sony 红外
description: 使用红外发射器控制 Sony 电视。
ha_release: 2026.12
ha_domain: sony_infrared
---

**Sony Infrared** {% term integration %} 集成允许您使用已在 Home Assistant 中设置好的任意红外发射器来控制 Sony 电视。

红外只能单向传输。命令会发送到电视，但电视不会反馈任何信息，因此 Home Assistant 无法得知电视是否开启或音量大小。该集成使用假定状态（assumed states）。

如果您的 Sony 电视已连接到网络，[Sony Bravia TV](/home-assistant/integrations/braviatv/) 集成可以读取电视的真实状态，通常是更好的选择。本集成适用于未联网的电视，或者您不想使用网络 API 的情况。

## 支持的设备

该集成适用于使用标准 Sony 红外命令集（地址 1 上的 12 位 SIRC）的 Sony 电视。这涵盖了从较旧的 KDL 型号到当前的 Android TV 和 Google TV 型号的 Bravia 电视，以及更早的许多旧款 Sony 电视。

## 前提条件

{% include integrations/infrared_controlled.md %}

您需要一个对准电视的红外发射器。例如，带有红外 LED 的 ESPHome 设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device type:
  description: "要控制的 Sony 设备类型。请选择 **TV**。"
Infrared emitter:
  description: "用于向电视发送命令的红外发射器实体。它必须来自已设置好红外发射器的硬件集成（例如 ESPHome）。"
{% endconfiguration_basic %}

## 支持的功能

### 媒体播放器

- **Sony TV**
  - **描述**：代表该电视，并通过红外对其进行控制。
  - **支持的功能**：打开、关闭、音量增大、音量减小、静音、下一曲（频道加）和上一曲（频道减）。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
