---
description: 将 IOmeter 集成到 Home Assistant 中的说明。
ha_release: 2025.3
ha_domain: iometer
---

**IOmeter** {% term integration %} 集成通过本地 HTTP API 从您的 [IOmeter](https://iometer.de/produkt/) 设备获取数据。

IOmeter 是一家德国公司，提供用于读取电表的 IOmeter 设备。

{% important %}
要让 Home Assistant 使用 IOmeter，Core/Bridge 固件版本应至少为 62/69。
{% endimportant %}

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
IP address:
  description: 您的 IOmeter 的 IP 地址。
{% endconfiguration_basic %}

## 数据更新

该集成将每十秒轮询一次 IOmeter Bridge 以获取新值，从而更新其传感器。我们建议为 IOmeter Core 使用 USB-C 供电，而不是电池。

## 可用传感器

支持以下传感器：

- Power (W)：有功功率
- Total energy usage (kWh)：电表使用了多少电能
- Total energy usage T1 (kWh)：电表在费率 T1 下使用了多少电能
- Total energy usage T2 (kWh)：电表在费率 T2 下使用了多少电能
- Total energy returned (kWh)：电表向电网回馈了多少电能
- Meter number：电表编号
- Pin status：电表 PIN 状态
- Core battery level：IOmeter Core 的电池电量（百分比）
- Core power status：IOmeter Core 使用电池还是 USB-C 供电
- Signal strength WiFi：Bridge 的 WiFi 连接强度
- Signal strength Core/Bridge：Core 与 Bridge 之间的 Sub-GHz 连接强度
- Core/Bridge connection status：Core 与 Bridge 是否已连接
- Core attachment status：IOmeter Core 是否已安装到电表上

## 故障排除

此集成没有常见的已知问题。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
