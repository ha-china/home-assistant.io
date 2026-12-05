---
description: 将 Swing2Sleep Smarla 连接到 Home Assistant 的说明。
ha_release: 2025.6
ha_domain: smarla
---

**Swing2Sleep Smarla** {% term integration %} 集成（integration）让 Home Assistant 能够集成 [Swing2Sleep](https://swing2sleep.de)（Smarla）电动摇篮。此集成将允许您控制您的 Smarla 设备。

## 前提条件

- Swing2Sleep Smarla 设备，版本为 1.6.X 或更高。
- Swing2Sleep 应用程序。
- 互联网连接。

## 注册

1. 按照 Swing2Sleep 应用程序中的说明操作。
2. 将设备连接到您的 Wi-Fi 网络。
3. 按照**配置**的步骤操作，直到出现访问令牌字段。
4. 在 Swing2Sleep 应用程序中，在**设置**下生成一个访问令牌。
5. 复制该访问令牌，然后继续进行**配置**。

{% include integrations/config_flow.md %}

## 提供的实体

**Swing2Sleep Smarla** 集成为每个已配置的 Smarla 设备提供一个 `switch` 实体（entity）作为其主要功能，允许您切换摇篮的摆动。
每个设备的固件可以通过设备页面上的 `update` 实体进行监控和更新。

此外，该集成还会创建以下实体：

- **开关（Switches）**
  - `Smart mode`：启用或禁用自动强度控制。
- **数字（Numbers）**
  - `Intensity`：设置强度级别（范围：`0` 到 `100`）。
- **传感器（Sensors）**
  - `Amplitude`：显示当前测量的摆动幅度。
  - `Period`：显示当前测量的摆动周期。
  - `Activity`：显示当前测量的活动水平。
  - `Spring status`：显示摇篮上已安装弹簧组的当前状态。
  - `Swing count`：显示摆动的总次数。
  - `Total swing time`：显示总摆动时间（以秒为单位）。
- **按钮（Buttons）**
  - `Send diagnostics`：触发一次性事件，将诊断数据发送给制造商。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

删除集成后，请前往 Swing2Sleep 应用程序，在**设置** > **已连接的设备**下同样移除“Home Assistant”条目。
