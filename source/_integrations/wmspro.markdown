---
description: 有关如何在 Home Assistant 中通过 WMS WebControl pro 集成 WAREMA 设备的说明。
ha_release: '2024.10'
ha_domain: wmspro
related:
  - url: https://www.warema.com/en/smart-home/wms-webcontrol-pro/
    title: 关于 WMS WebControl pro 的消费者信息
  - url: https://smartbuildings.warema.com/en/control-systems/radio-systems/wms/wms-webcontrolpro/
    title: WMS WebControl pro 的技术文档
---

**WMS WebControl pro** {% term integration %} 集成允许您将 WAREMA 设备集成到 Home Assistant 中。

此集成使用本地 API，该 API 自固件容器版本 11H 起可用。

有关支持信息，请参阅设备部分：[按钮](#buttons)、[卷帘/窗帘](#covers)、[灯](#lights)、
[数字](#numbers)、[场景](#scenes)和[开关](#switches)。

{% include integrations/config_flow.md %}

WMS WebControl pro 也*可能*会通过 DHCP 在您的本地网络中被发现。

{% include integrations/actions.md %}

## 支持的功能

**WMS WebControl pro** 集成提供以下实体。

### 按钮

- 所有支持识别活动的设备（例如，遮阳篷摆动或灯光闪烁）都可以被触发执行此类活动。

### 卷帘/窗帘

- *遮阳篷*、*垂帘遮阳篷*（垂直下落的遮阳帘）和*卷帘/百叶帘*可以打开、关闭、设置到特定位置以及停止。
- *百叶式窗帘*还可以将叶片旋转至打开、关闭或特定的旋转角度。

#### 旋转支持

Home Assistant 将叶片旋转视为从完全打开到完全关闭的线性刻度。此集成使用最大旋转角度作为完全关闭的位置，但最小（相反）角度并不被视为完全打开。相反，当您在 Home Assistant 中将叶片设置为打开位置时，它们会按预期移动到叶片与地面平行的位置。您可以通过配置[数字](#numbers)实体或[自动学习](#automatic-learning)来更改最小和最大旋转角度。

### 灯

- 调光器（带亮度控制）和开关均完全受支持。

### 数字

- *百叶式窗帘*具有配置实体，可用于覆盖最小和最大旋转角度。
  这是必需的，因为 WMS WebControl pro 目前报告的最小和最大旋转值无效。
- *支持旋转的叶片驱动器*还具有一个诊断实体，用于控制原始旋转角度。
  这对于*百叶式屋顶*尤其有用，因为目前没有其他方式可以控制它们。
- *仅具有旋转而没有位置控制的百叶式卷帘/窗帘*（如屋顶）仅具有此实体。
  对于仅支持旋转的卷帘/窗帘，此实体将作为主控制显示。

#### 自动学习

数字实体会跨 Home Assistant 重启持久保存。它们会在叶片旋转时自动更新，以便根据当前旋转角度自动学习有效的旋转范围。对于学习，只需在 Home Assistant 连接时将*百叶式窗帘*旋转到两个端点位置，然后等待位置更新即可。

### 场景

- 场景可以被激活，但不能更改或监控。
- 场景可通过每个房间的虚拟设备进行访问。

### 开关

- 负载开关（例如，连接的加热器）可以打开和关闭。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
