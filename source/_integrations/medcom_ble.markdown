---
description: 集成 International Medcom 辐射监测仪
ha_release: '2023.10'
ha_domain: medcom_ble
---

将 International Medcom 支持蓝牙的辐射监测仪集成到 Home Assistant 中。

[International Medcom](https://medcom.com/) 是一家美国公司，生产用于专业环境、家庭和办公室以及全球社区项目的辐射检测仪器。

此集成通过低功耗蓝牙（Bluetooth low-energy）接口支持 Medcom [Inspector BLE](https://medcom.com/product/inspector-ble/)。

{% include integrations/config_flow.md %}

在 [Bluetooth](/home-assistant/integrations/bluetooth) 集成启用并正常工作后，Medcom 蓝牙集成将自动发现设备。它会使用每台检测到的 Inspector 的蓝牙 MAC 地址作为序列号进行列出。

为了减轻 Home Assistant 端蓝牙射频的负载，该集成每 5 分钟才轮询一次读数，这对于持续的后台监测来说应该足够了。Inspector BLE 的电池在连续使用的情况下应能维持数月才需要更换。

## 支持的设备

- Medcom Inspector BLE

## 传感器

此集成为每台检测到的 Inspector BLE 设备添加一个每分钟计数（"CPM"）传感器。如果需要，请参阅 Inspector BLE 手册了解如何将此 CPM 读数转换为其他单位，这可以通过自定义[模板传感器](/home-assistant/integrations/template)来实现。
