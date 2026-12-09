---
description: 将您的 PTLevel 集成到 Home Assistant 的说明。
ha_release: 2026.6
ha_domain: ptdevices
---

**PTDevices** {% term integration %} 允许您将 [PTLevel](https://paremtech.com/wireless-ptlevel/) 集成到 Home Assistant 中。
使用场景包括：

- 在水位过低或用水量过大时发送通知。
- 设置自动化（automation），在水位过低时关闭水泵。
- 设置自动化，在送水完成后运行电器。

## 支持的设备

- PTLevel Long Range Wireless
- PTLevel Long Range Wireless - Septic
- PTLevel Long Range Wireless - Deep Well
- PTLevel Wired Wifi
- PTLevel Wired Wifi - Septic
- PTLevel Wired Wifi - Temperature Probe

## 前提条件

如果您尚未创建，您需要为您的 PTDevices 账户创建一个令牌（token）。如果您已经生成过 Token API 令牌，则无需再次生成。

1. 登录包含您想要集成的设备的 PTDevices 账户。
2. 从左侧菜单进入 **My Account** 页面，或访问 [https://www.ptdevices.com/profile](https://www.ptdevices.com/profile)。
3. 从顶部菜单进入 **Settings** 页面。
4. 在该页面底部，选择 **Regenerate API Token** 按钮。
5. 将生成的 API 令牌复制到安全的位置。在 Home Assistant 中设置 PTDevices 集成时将使用此 API 令牌。

{% include integrations/config_flow.md %}

## 示例

### 水量不足时发送推送通知

```yaml
alias: "PTDevice - Low Level Notification"
description: "Notify when the level drops below a set level"
mode: single
triggers:
  - trigger: numeric_state
    entity_id:
      - sensor.TARGET_PTDEVICE_level_percent
    below: 15
conditions: []
actions:
  - action: notify.TARGET_MOBILE_DEVICE
    data:
      message: "Your PTDevice has dropped below 15%, its time to order water."
      title: "Your PTDevice is below 15%"
```

将 TARGET_PTDEVICE 和 TARGET_MOBILE_DEVICE 替换为您实际的设备。

## 支持的功能

PTDevices 集成提供以下实体（entity）。

{% note %}

某些传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，因为它们提供的信息仅对特定使用场景有用。您可以在 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}> 您想要启用的传感器实体 > **Advanced settings** > **Enabled** 中手动启用它们。

{% endnote %}

### 二进制传感器

- **Battery status**（电池状态）：
  - **Description**（描述）：指示机载电池电量是否过低。
  - **Available for models**（可用型号）：所有电池供电型号

- **External power**（外部电源）：
  - **Description**（描述）：指示是否存在外部电源。
  - **Available for models**（可用型号）：所有外部供电型号

### 传感器

- **Level depth**（液位深度）：
  - **Description**（描述）：剩余液体的深度。
  - **Available for models**（可用型号）：全部
  - **Unit**（单位）：米
- **Level percent**（液位百分比）：
  - **Description**（描述）：剩余液位的百分比。
  - **Available for models**（可用型号）：全部
  - **Unit**（单位）：%
- **Level volume**（液位体积）：
  - **Description**（描述）：剩余液体的体积。
  - **Available for models**（可用型号）：全部
  - **Unit**（单位）：升
- **Probe temperature**（探头温度）：
  - **Description**（描述）：外部温度探头测得的当前温度。
  - **Available for models**（可用型号）：PTLevel Wired Wifi With Temperature Probe
  - **Unit**（单位）：°C
- **Status**（状态）：
  - **Description**（描述）：设备的当前状态。例如，**Working**（工作中）或 **Not connected**（未连接）。
  - **Available for models**（可用型号）：全部
- **Battery voltage**（电池电压）：
  - **Description**（描述）：机载电池的当前电压读数。
  - **Available for models**（可用型号）：所有电池供电型号
  - **Remarks**（备注）：默认禁用。
  - **Unit**（单位）：伏特
- **Wi-Fi signal strength**（Wi-Fi 信号强度）：
  - **Description**（描述）：接收器/WiFi 设备处的 WiFi 信号强度。
  - **Available for models**（可用型号）：全部
  - **Remarks**（备注）：默认禁用。
  - **Unit**（单位）：dBm
- **LoRa signal strength**（LoRa 信号强度）：
  - **Description**（描述）：接收器与发射器之间的信号强度。
  - **Available for models**（可用型号）：仅限 PTLevel Long Range Wireless
  - **Remarks**（备注）：默认禁用。
  - **Unit**（单位）：dBm

## 数据更新

该集成默认每 60 秒从 PTDevices {% term polling "polling polls 轮询" %} 一次数据。

## 已知限制

- 此集成不允许您更改设备的设置。您必须前往 [PTDevices.com](https://ptdevices.com) 更改设备设置。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
