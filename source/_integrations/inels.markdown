---
description: 将 iNELS 与 Home Assistant 集成的说明。
ha_release: 2025.11
ha_domain: inels
---

**iNELS** {% term integration %}（集成）允许您控制和监控连接到控制单元（[BUS](https://www.elkoep.com/wired) 或 [eLAN](https://www.elkoep.com/wireless)）的设备。

目前 Home Assistant 支持以下设备类型：

- 开关

## 前提条件

- MQTT 代理（broker）。
- 刷入 `mqtt_1.0` 或更高版本固件的 eLAN 设备。
- 刷入 `mqtt_1.0` 或更高版本固件的 BUS 设备。
- 有关如何配置控制单元的说明，请参阅 [Wiki 页面](https://wiki.inels.com/)。

{% include integrations/config_flow.md %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

### 从 eLANRF 中移除设置

1. 启动 **IDM** 应用程序。
2. 从菜单中选择 **Configuration of the central unit**（中央单元配置）。
3. 选择 **MQTT settings**（MQTT 设置），然后在模式选项中选择 **Not Connect**（不连接），并点击 **Save to CU**（保存到 CU）。

### 从 CU3 中移除设置

1. 打开 eLANRF 的 **web** 界面。
2. 进入 **Settings**（设置），并在 **MQTT connection**（MQTT 连接）下禁用 MQTT。
