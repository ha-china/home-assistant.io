---
description: 有关如何在 Home Assistant 中集成 Tailscale 的说明。
ha_release: 2021.12
ha_domain: tailscale
---

**Tailscale** {% term integration %} 集成可从 Home Assistant 监控您的 [Tailscale](https://www.tailscale.com) 网络（Tailnet）中的设备。Tailscale 是一项 VPN 服务，它使用 WireGuard 在您的设备之间创建安全连接。

对于 Tailnet 中的每台设备，该集成会显示诸如设备最后在线时间、其 Tailscale IP 地址、密钥到期时间以及是否有客户端更新可用等详细信息。您可以用它来关注您的网络状况，或在设备需要关注时（例如需要更新或密钥即将到期）收到通知。

{% important %}
此集成仅监控您的 Tailscale 网络。它不会使 Home Assistant 本身可以通过 Tailscale 访问。

要通过 Tailscale 远程访问 Home Assistant，请按照 [Tailscale 安装指南](https://tailscale.com/blog/remotely-access-home-assistant) 在您的 Home Assistant 设备上安装 Tailscale。
{% endimportant %}

## 前提条件

要设置此集成，您需要 Tailnet 名称以及来自 [Tailscale 管理控制台](https://login.tailscale.com/admin) 的 OAuth 客户端：

- **Tailnet 名称**：您的 Tailscale 网络的名称。您可以在管理控制台的左上角、Tailscale 标志旁边找到它。它通常是一个电子邮件地址或组织名称。
- **OAuth 客户端**：在管理控制台中打开 [**Trust credentials** 页面](https://console.tailscale.com/admin/settings/trust-credentials)，然后选择 **Credential** > **OAuth**。为其授予 **Devices** > **Core** > **Read** 权限范围，选择 **Generate credential**，然后复制客户端 ID 和客户端密钥。客户端密钥只显示一次。OAuth 客户端不会过期，因此您无需定期更换它们。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Tailnet:
  description: "您的 Tailnet 的名称，例如电子邮件地址或组织名称。"
OAuth client ID:
  description: "您的 Tailscale OAuth 客户端的客户端 ID。"
OAuth client secret:
  description: "您的 Tailscale OAuth 客户端的客户端密钥。"
{% endconfiguration_basic %}


## 支持的功能

该集成会为 Tailnet 中的每台设备在 Home Assistant 中创建一个设备，并带有以下实体。

### 传感器

- **Last seen**：设备最后在您的 Tailnet 上在线的日期和时间。
- **IP address**：设备的 Tailscale IP 地址。
- **Expires**：设备密钥到期的日期和时间。

### 二进制传感器

- **Client**：该设备是否有 Tailscale 客户端更新可用。
- **Connected to control**：设备最近是否连接到 Tailscale 的协调服务器（控制平面）。
- **Key expiry disabled**：该设备是否已关闭密钥到期功能，即其密钥不会过期。
- **Supports IPv6**：设备的客户端是否支持 IPv6。
- **Supports UDP**：设备的客户端是否支持 UDP。
- **Supports UPnP**：设备的客户端是否支持 UPnP。
- **Supports NAT-PMP**：设备的客户端是否支持 NAT-PMP。
- **Supports PCP**：设备的客户端是否支持 PCP。

## 示例

### 当 Tailscale 客户端更新可用时发送通知

当您的某台设备有更新可用时发送通知，以便您保持 Tailscale 客户端为最新版本：

```yaml
alias: "Tailscale update available"
triggers:
  - trigger: state
    entity_id: binary_sensor.work_laptop_client
    to: "on"
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Tailscale"
      message: "A Tailscale client update is available for the work laptop."
```

## 数据更新

该集成每分钟通过 {% term polling "polling 轮询" %} Tailscale API 获取最新的设备和网络信息。

## 已知限制

- 该集成是只读的。您无法从 Home Assistant 更改设备或您的 Tailnet。
- **Connected to control** 二进制传感器表示最近的控制平面连接情况，而 **Last seen** 传感器表示最近在线情况。两者都不能保证点对点的可达性或流量。

## 故障排除

### 集成连接失败

如果设置因连接或身份验证错误而失败：

1. 确保正确复制了 OAuth 客户端 ID 和密钥，没有多余的空格。
2. 检查 OAuth 客户端是否具有 **Devices** > **Core** > **Read** 权限范围。没有它，Tailscale 会拒绝该请求。
3. 确认 Tailnet 名称与管理控制台左上角显示的名称一致。
4. 确保您的 Home Assistant 实例可以访问互联网。

### 更新后 Home Assistant 要求您重新进行身份验证

该集成使用 OAuth 客户端连接到 Tailscale。如果您是使用 Tailscale API 访问令牌设置的，Home Assistant 会要求您重新进行身份验证。

按照[前提条件](#prerequisites)中的说明创建一个 OAuth 客户端，并输入其客户端 ID 和客户端密钥。您只需执行一次此操作，因为 OAuth 客户端不会过期。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

移除集成不会撤销您的 Tailscale 凭据。如果您不再需要该 OAuth 客户端，请在 Tailscale 管理控制台中打开 [**Trust credentials** 页面](https://console.tailscale.com/admin/settings/trust-credentials)，并在其旁边选择 **Revoke**。如果您之前在此集成中使用了 API 访问令牌，并且不再需要它，请在 [**Keys** 页面](https://console.tailscale.com/admin/settings/keys) 的 **API access tokens** 部分中撤销该令牌。迁移到 OAuth 不会撤销旧版 API 访问令牌。
