---
description: 将 Somfy MyLink 设备与 Home Assistant 集成的说明。
ha_release: 0.92
ha_domain: somfy_mylink
---

**Somfy MyLink** {% term integration %} 集成通过 `Synergy` API 作为兼容的 Somfy MyLink 网关的接口。它允许将 Somfy MyLink 平台中的卷帘（cover）添加到 Home Assistant。

## 前提条件

在设置集成之前，请先找到您的 Somfy MyLink 网关的 **System ID**（系统 ID）。

查找 System ID 的方法：

1. 打开 MyLink 手机应用。
2. 打开 **Integration**（集成）。
3. 选择任意一个非云服务的集成。
4. 记下其中显示的 **System ID**。在将集成添加到 Home Assistant 时需要用到此值。

{% include integrations/config_flow.md %}

如果您的任何设备方向反了，可以在 **设置** > **设备与服务** > **Somfy MyLink** > **选项** 中进行调整。
