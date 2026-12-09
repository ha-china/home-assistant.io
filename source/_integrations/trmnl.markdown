---
description: 如何将 TRMNL 集成到 Home Assistant 的说明。
ha_release: 2026.4
ha_domain: trmnl
---

**TRMNL** {% term integration %} 允许您在 Home Assistant 中监控您的 [TRMNL](https://usetrmnl.com/) 电子纸（e-ink）显示屏。TRMNL 设备是低功耗的电子墨水屏，可以一目了然地显示日历、天气和自定义仪表盘等内容。

通过此集成，您可以跟踪 TRMNL 设备的电池电量，并围绕它们实现家庭自动化。例如，您可以在电池电量不足时收到通知，或者让显示屏的休眠计划与您自己的作息保持一致。

## 支持的设备

支持以下 TRMNL 硬件设备：

- TRMNL (OG)
- TRMNL (X)

## 前提条件

要使用此集成，您需要一个 TRMNL 开发者许可证。

1. 打开[您的 TRMNL 账户设置](https://trmnl.com/account)。
2. 复制您的 API 密钥。它以 `user_` 开头。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
    description: "您的 TRMNL 账户的 API 密钥。"
{% endconfiguration_basic %}

## 支持的功能

**TRMNL** 集成为您账户中的每台 TRMNL 设备提供以下实体（entity）。

### 传感器

- **Battery**：设备的当前电池电量，以百分比表示。
- **Battery voltage**：设备的当前电池电压，以伏特（V）为单位。此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Signal strength**：设备的原始 Wi-Fi 接收信号强度指示（RSSI），以 dBm 为单位。此实体默认禁用。
- **Wi-Fi strength**：设备的 Wi-Fi 连接质量，以根据 RSSI 值计算出的百分比显示。此实体默认禁用。

### 开关

- **Sleep mode**：启用或禁用设备上的休眠计划。启用后，设备将在 **Sleep start time** 和 **Sleep end time** 之间休眠。

### 时间

- **Sleep start time**：设备进入休眠模式的时间。
- **Sleep end time**：设备从休眠模式唤醒的时间。

## 示例

### 电池电量不足时发送通知

当您的 TRMNL 设备电池电量低于 20% 时，此自动化会向您的手机发送通知。

{% details "Example YAML configuration" %}

```yaml
alias: "Notify when TRMNL battery is low"
description: >
  Send a notification when the TRMNL battery level
  drops below 20%.
triggers:
  - trigger: numeric_state
    entity_id: sensor.your_trmnl_battery
    below: 20
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "TRMNL battery low"
      message: "Your TRMNL battery is below 20%. Time to charge it."
```

{% enddetails %}

## 数据更新

该集成每小时{% term polling "polling 轮询" %}一次 TRMNL API，以更新设备和实体状态，包括传感器读数和 **Sleep mode** 开关。

## 已知限制

- 该集成不支持向显示屏发送自定义内容。它仅允许您监控设备状态和控制休眠计划。

## 故障排除

### 设置时出现身份验证错误而失败

#### 症状："Invalid authentication"

添加集成时，设置因身份验证错误而失败。

##### 描述

这种情况最常见的原因是使用了错误的 API 密钥。该集成需要您的_账户_ API 密钥（以 `user_` 开头），而不是在单个设备设置中显示的设备级令牌。

##### 解决方法

1. 打开[您的 TRMNL 账户设置](https://trmnl.com/account)。
2. 复制其中显示的 API 密钥。确保它以 `user_` 开头。
3. 在集成设置中重新输入此密钥。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
