---
description: 将 STIEBEL ELTRON 整体通风和热泵设备集成到 Home Assistant 的说明。
ha_release: 0.92
ha_domain: stiebel_eltron
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**STIEBEL ELTRON** {% term integration "integration 集成" %} 让您可以控制 [STIEBEL ELTRON](https://www.stiebel-eltron.com) 的整体通风或热泵设备。

它需要以下组件：

- 兼容的 STIEBEL ELTRON 设备（请参阅 [Software Documentation Modbus TCP/IP](https://www.stiebel-eltron.ch/content/dam/ste/ch/de/downloads/kundenservice/smart-home/Modbus/Modbus%20Bedienungsanleitung.pdf) 中的“兼容性概述”）
- [ISG web](https://www.stiebel-eltron.com/en/home/products-solutions/renewables/controller_energymanagement/internet_servicegateway/isg_web.html)，并启用 [Modbus 模块](https://www.stiebel-eltron.ch/de/home/service/smart-home/modbus.html)
- 连接到 ISG web 的 IP 网络连接

## 支持的设备

目前，以下设备已经过测试：

- LWZ 504e
- LWZ 404eco
- LWZ 304
- LWZ 304 Trend

## HVAC 模式

支持以下 HVAC 模式。STIEBEL ELTRON 模式的映射和配置如下：

- Auto（HVAC_MODE_AUTO）：自动模式
- Manual（HVAC_MODE_HEAT）：手动模式
- Off（HVAC_MODE_OFF）：生活热水模式（DHW 模式，供暖已关闭）

## 预设模式

支持以下预设模式。STIEBEL ELTRON 模式的映射和配置如下：

- 待机模式（PRESET_READY）
- 节能模式（PRESET_ECO）
- 日间模式（PRESET_COMFORT）
- 水加热模式（PRESET_WATER_HEATING）
- 自动模式（PRESET_AUTO）
- 手动模式（PRESET_MANUAL）
- 紧急模式（PRESET_EMERGENCY）

## 安装

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "ISG 的 IP 地址。您可以在路由器中找到它。"
  required: true
  type: string
Port:
  description: Modbus 的 TCP 端口。
  required: false
  default: 502
  type: integer
{% endconfiguration_basic %}

## 数据更新

该集成每 30 秒{% term polling "polling 轮询" %}一次 ISG。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
