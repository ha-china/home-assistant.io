---
description: 有关如何将 D-Link 开关集成到 Home Assistant 的说明。
ha_release: 0.14
ha_domain: dlink
---

**D-Link Wi-Fi 智能插座** {% term integration %} 允许您控制 [D-Link Wi-Fi 智能插座](https://us.dlink.com/en/consumer/smart-home) 的状态。

{% include integrations/config_flow.md %}

## 支持的设备

以下设备已经过测试：

- DSP-W215
- DSP-W110

密码：默认密码是配置卡上或设备背面的 PIN 码。

如果 D-Link Wi-Fi 智能插座无法正常工作，请使用旧版协议。这会启用对旧版固件协议的有限支持（已使用 v1.24、v1.26 测试）。功耗等数据将不可用。温度也会显示为冰点水平。

## 支持的功能

**D-Link Wi-Fi 智能插座** {% term integration %} 提供以下实体。

### 开关

该集成为每个 D-Link Wi-Fi 智能插座创建一个开关实体。

开关实体公开以下属性。使用旧版协议时这些属性不可用：

- **温度**：插座的内部温度。
- **总耗电量**：使用的总能量，单位为 kWh。
- **当前耗电量**：当前的功率消耗，单位为 W。
