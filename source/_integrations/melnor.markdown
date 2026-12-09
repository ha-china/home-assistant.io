---
description: 在 Home Assistant 中设置 Melnor Bluetooth 设备的说明。
ha_release: 2022.9
ha_domain: melnor
---

**Melnor Bluetooth** {% term integration %}（集成）允许您控制 Melnor Bluetooth 浇水阀门。
这些设备通过 Bluetooth 进行设置，无需任何额外的网桥或网关。

支持 1 区、2 区和 4 区阀门。

这些设备至少曾以以下品牌销售：

- [Melnor](https://melnor.com/)
- [Eden](https://edengarden.com/)

{% include integrations/config_flow.md %}

一旦 [Bluetooth](/home-assistant/integrations/bluetooth/) 集成启用并正常工作，Melnor Bluetooth 集成将自动发现设备。

## 故障排除

### 网络上未找到设备

请确保没有其他设备连接到阀门。如果其他设备（例如您的手机）已连接，阀门将不会响应来自 Home Assistant 的 Bluetooth 发现请求。
