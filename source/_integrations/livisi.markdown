---
description: 访问并控制您的 LIVISI Smart Home Controller（SHC）及其连接的 RWE/innogy 设备。
ha_release: 2022.12
ha_domain: livisi
---

**LIVISI Smart Home** {% term integration %} 允许您将 LIVISI Smart Home Controller（SHC）连接到 Home Assistant。SHC 可以控制连接到它的 RWE/innogy 兼容设备。

目前该集成（integration）支持以下设备：

- 室内智能插座（Indoor Smart Plug，PSS）
- 嵌入式开关（Inwall Switch，ISSx）
- 室外智能插座（Outdoor Smart Plug，PSSO）
- 房间供暖控制（Room Heating Control，VRCC），包括对物理供暖设备的支持，例如散热器恒温器（Radiator Thermostat，RSTx）、房间恒温器（Room Thermostat，WRT）或地暖控制（Floor Heating Control，FSC8）
- 墙壁开关（Wall Switches，ISS、ISS2）
- 门窗传感器（Window-Door Sensor，WDS）

## 前提条件

此集成仅与 LIVISI SmartHome 的本地版本通信。

要激活本地 SmartHome 功能，请使用 LIVISI App，前往 **Settings**（设置）>> **General Settings**（常规设置）>> **Local SmartHome**（本地 SmartHome），然后点击 **Activate**（激活）。

更多信息请访问 [LIVISI Community](https://community.livisi.de)。

{% include integrations/config_flow.md %}

### 额外配置

当前集成无法自动发现您的 SHC，需要手动配置。您需要提供控制器的 IP 地址和本地密码。

## 设备发现

所有设备都会被集成自动发现并纳入。如果您在 LIVISI SmartHome 中添加了新设备，该设备将在几分钟后自动出现在 Home Assistant 中。
