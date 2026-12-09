---
title: "BUSY Bar"
description: 在 Home Assistant 中监控 BUSY Bar 的电池和 Wi-Fi 连接状态。
ha_categories:
  - sensors
ha_release: 2026.12
ha_iot_class: Local Polling
ha_codeowners:
  - '@truetug'
  - '@gornekich'
ha_domain: busybar
ha_config_flow: true
ha_zeroconf: true
ha_platforms:
  - sensor
ha_integration_type: device
---

**BUSY Bar** {% term integration "integration 集成" %} 用于监控您的 [BUSY Bar](https://busy.app) 的电池和 Wi-Fi 连接状态。它通过本地网络直接与该设备通信，无需云账户。

## 支持的设备

- BUSY Bar

## 前提条件

1. 通过 BUSY 应用设置您的设备，并将其连接到与 Home Assistant 相同的网络。
2. 通过 USB 将设备连接到电脑，并在浏览器中打开其网页界面 `http://10.0.4.20`。
3. 在 **Network** > **HTTP API** 下，启用通过 Wi-Fi 的 HTTP API 访问。如果启用了密码保护，请将该密码作为 API 密钥填入 Home Assistant。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "设备的 IP 地址或主机名。您可以在路由器中找到其 IP 地址。仅当手动添加设备时才需要填写此字段。"
API key:
  description: "在设备网页界面中 **Network** > **HTTP API** 下配置的密码。仅当启用了密码保护时才会显示此字段。Home Assistant 会用它换取访问令牌（access token），并在后续连接中使用该令牌。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

- **Battery（电池）**：剩余电量，以百分比表示。
- **Wi-Fi signal（Wi-Fi 信号）**：Wi-Fi 信号强度，单位为 dBm。

## 数据更新

该集成每 30 秒{% term polling "polling 轮询" %}一次设备的状态和 Wi-Fi 连接详情。

## 已知限制

该集成仅用于监控您的设备。它无法控制会话、显示通知或提供按钮事件。

## 故障排除

{% details "设备已被发现但无法添加" %}

即使 HTTP API 已禁用，设备仍会在网络上广播自身。请通过 USB 连接设备，打开 `http://10.0.4.20`，在 **Network** > **HTTP API** 下启用访问，然后重新添加。

{% enddetails %}

{% details "无法连接到设备" %}

请确保设备已通电，并与 Home Assistant 连接到同一网络。访客网络和独立子网可能会阻止发现或通信。如果自动发现未找到设备，请使用其 IP 地址或主机名手动添加。

{% enddetails %}

{% details "访问令牌失效" %}

如果您在设备上删除了 Home Assistant 令牌或重置了设备，该集成将无法进行身份验证。请移除该集成条目并重新添加设备，以获取新的令牌。

{% enddetails %}

## 移除集成

{% include integrations/remove_device_service.md %}

当您移除该集成时，Home Assistant 会尝试在设备上撤销其访问令牌。如果设备无法访问，您可以在设备的 Home Assistant 设置中删除该令牌。
