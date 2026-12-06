---
description: 将您的 YouLess 设备集成到 Home Assistant 的说明。
ha_release: 2021.8
ha_domain: youless
---

Home Assistant 的 **YouLess** {% term integration %} 允许您读取由 [YouLess](https://www.youless.nl/home.html) 创建的传感器的电表数值。

该 {% term integration %} 已针对以下 YouLess 设备进行测试和验证：

- LS110
- 运行 PVOutput 固件的 LS120
- 运行 Enologic 固件的 LS120

{% include integrations/config_flow.md %}

该 {% term integration %} 将创建以下传感器供您显示：

- 当前用电功率
- 燃气表
- 水表
- 当前电表数值（包括高峰和低谷）
- 输出电表数值，用于太阳能发电

## 更改设备的 IP 地址

该 {% term integration %} 会存储您在设置时输入的主机名或 IP 地址，并且当设备获得不同的 IP 地址时不会自动更新：它没有重新配置选项，也不会在网络中发现设备。要使用新地址，请按照下述方法移除该集成条目，然后使用新地址重新添加该集成。传感器会保留其实体 ID，因为它们的唯一 ID 基于设备的 MAC 地址而非其网络地址。

为避免此问题，请在路由器中通过 DHCP 保留为 YouLess 设备分配固定的 IP 地址，或者在设置集成时输入其主机名而不是 IP 地址。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
