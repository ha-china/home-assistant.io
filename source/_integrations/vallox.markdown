---
description: 将 Vallox 新风设备集成到 Home Assistant 的说明。
ha_release: 0.96
ha_domain: vallox
---

**Vallox** {% term integration %} 集成可让您控制 [vallox_websocket_api](https://github.com/yozik04/vallox_websocket_api) 支持的任何 Vallox 新风设备（点击链接查看支持的设备列表）。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Vallox 设备的主机名或 IP 地址。"
{% endconfiguration_basic %}

## 平台

### 风扇

此集成的风扇平台允许您控制整个设备。您可以使用切换开关打开/关闭设备、调节风扇速度，以及选择通风配置文件。

### 传感器

传感器平台允许您监控各种指标，例如风扇速度、空气温度、湿度、剩余滤网寿命、热交换芯状态等。

### 二进制传感器

二进制传感器平台允许您监控后置加热器的状态。

### 开关

开关平台允许您锁定热回收旁通。

### 数字

数字平台允许您更改设备为 **Home**、**Away** 和 **Boost** 预设存储的设置。

- **Fan speed (Home)**、**Fan speed (Away)** 和 **Fan speed (Boost)**：预设的风扇速度，范围为 1 到 100%。
- **Supply air temperature (Home)**、**Supply air temperature (Away)** 和 **Supply air temperature (Boost)**：送风的目标温度，范围为 5 到 25 °C。

### 日期

日期平台允许您设置滤网更换日期。


## 风扇预设

**Vallox** 风扇 {% term entity %} 的预设即为您设备的通风模式。要在用户界面中切换它们，请选择风扇并选择一个预设。在自动化和脚本中，请使用 `fan.set_preset_mode` 动作并指定以下值之一：

- **Home**：`home`
- **Away**：`away`
- **Boost**：`boost`
- **Fireplace / Custom**：`fireplace`。此模式在固件 2.0.20 中更名为 **Custom**。
- **Extra**：`extra`
- **Auto**：`auto`。需要固件 3.1.4 或更新版本。

设备不会报告其支持哪些模式，因此风扇始终列出全部六个预设。

{% include integrations/actions.md %}

## 数据更新

此集成每 60 秒{% term polling polls %}一次 Vallox 设备。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
