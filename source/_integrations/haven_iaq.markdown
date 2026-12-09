---
description: 在 Home Assistant 中设置 HAVEN IAQ 设备的说明。
ha_release: 2026.11
ha_domain: haven_iaq
---

**HAVEN IAQ** {% term integration %} 通过本地网络将受支持的 [HAVEN IAQ](https://haveniaq.com/) 空气质量监测仪连接到 Home Assistant。根据设备的不同，该集成（integration）提供室内空气质量和气流测量数据。

## 支持的设备

该集成支持以下 HAVEN IAQ 产品：

- Room Air Monitor（房间空气监测仪）
- Central Air Monitor（中央空气监测仪）

## 前提条件

- 将 HAVEN IAQ 设备和 Home Assistant 连接到同一本地网络。
- 安装支持 HAVEN 本地 API 的固件：
  - Room Air Monitor：固件 19 或更高版本。
  - Central Air Monitor：固件 2.4.2 或更高版本。
- 在 HAVEN 应用中，为每台设备启用 Home Assistant。这会启用设备默认关闭的本地 HTTP API。

Home Assistant 会自动发现兼容的设备。如果未发现设备，您可以通过输入其主机名或 IP 地址手动添加。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "HAVEN IAQ 设备的主机名或 IP 地址。"
{% endconfiguration_basic %}

## 支持的功能

对于两种型号，颗粒物计数传感器默认[处于禁用状态](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)。如果您需要颗粒物计数测量数据，可以启用它们。

### Room Air Monitor

Room Air Monitor 提供以下测量数据：

- 温度
- 湿度
- 露点
- 二氧化碳
- 总挥发性有机化合物指数
- 氮氧化物指数
- PM1.0、PM2.5、PM4.0 和 PM10 质量浓度
- PM0.5、PM1.0、PM2.5、PM4.0 和 PM10 颗粒物计数

### Central Air Monitor

Central Air Monitor 提供以下测量数据：

- 温度
- 湿度
- 气压
- 二氧化碳
- 总挥发性有机化合物浓度
- PM2.5 和 PM10 质量浓度
- PM2.5 和 PM10 颗粒物计数
- 气流
- 气流持续时间

## 数据更新

该集成使用本地 {% term polling %}。Home Assistant 每分钟向设备请求一次更新数据。

## 已知限制

- 通信使用本地网络上未加密的 HTTP。请勿将设备的 HTTP 端口暴露到互联网上。

## 故障排除

### 未发现设备

1. 确认 Home Assistant 和 HAVEN IAQ 设备连接到同一本地网络。
2. 确认在 HAVEN 应用中已为该设备启用 Home Assistant。
3. 确认设备运行的是受支持的固件版本。
4. 手动添加该集成，并输入设备的主机名或 IP 地址。

### 实体（entity）不可用

1. 确认 HAVEN IAQ 设备已通电并连接到 Wi-Fi。
2. 确认在 HAVEN 应用中仍为该设备启用 Home Assistant。
3. 确认 Home Assistant 仍能通过其配置的主机名或 IP 地址访问该设备。
4. 如果手动输入的 IP 地址发生更改且设备未被自动重新发现，请使用新地址移除并重新添加该集成。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
