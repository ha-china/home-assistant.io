---
description: 有关如何将 Ruckus Networks 设备集成到 Home Assistant 的说明。
ha_release: 0.117
ha_domain: ruckus_unleashed
---

**Ruckus** {% term integration %} 允许您连接到 [Ruckus](https://www.ruckusnetworks.com/) 接入点。

支持 [Ruckus Unleashed](https://www.ruckusnetworks.com/products/network-control-and-management/controller-less/)、
[Ruckus ZoneDirector](https://support.ruckuswireless.com/products/73)、
[Ruckus SmartZone](https://www.ruckusnetworks.com/products/network-control-and-management/network-controllers/)
和 [Ruckus One](https://www.ruckusnetworks.com/products/network-control-and-management/cloud-managed/)
接入点。运行 Standalone/Solo 固件的接入点不受支持。

目前 Home Assistant 中支持以下设备类型：

- **在线检测** - 该平台会查看连接到接入点的设备，并为每个发现的设备创建一个 `device_tracker`。

## 前提条件

- 用于连接 Ruckus 控制器 Web 仪表盘的 **IP 地址 / 主机名**、**用户名** 和 **密码**。

### Ruckus Unleashed

您可以输入任意接入点的 **IP 地址 / 主机名** 作为主机。
如果您已配置 Unleashed 管理接口，则应改用它。

### Ruckus One

您需要使用 Ruckus One 仪表盘创建一个应用令牌（Application Token）。前往
**Administration** > **Settings** 屏幕底部，选择 **Add Token** 链接。可以随意填写
**Application Name**，例如 `Home Assistant`。**Token Scope** 可以选择 **Read Only**。

当 Home Assistant 提示输入 Ruckus 连接详情时，请使用 Ruckus One
仪表盘页面的完整 URL 作为主机（例如 `https://asia.ruckus.cloud/5dd1000334cc2a01fcf28a740a6c95cf/t/dashboard`），
使用令牌的 **Client ID** 作为用户名，令牌的 **Shared Secret** 作为密码。

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

{% configuration_basic %}
Clients to track:
  description: "选择要跟踪的特定客户端。如果未选择任何客户端，则跟踪所有客户端。之前选择但当前处于离线状态的客户端仍会保留在列表中。"
{% endconfiguration_basic %}

## 已知限制

您可以通过集成选项筛选要跟踪的客户端。但是，目前无法按 Venue 或 Zone 进行筛选，因此该集成可能不适用于大型的多 Venue SmartZone 或 Ruckus One 网络。

如果您为接入点配置了较长的客户端不活动超时时间（Client Inactivity Timeout），那么设备需要等待这么长时间才会被检测为 `not_home`。

## 故障排除

要使该平台正常工作，Ruckus 控制器或 Unleashed 接入点必须能够通过 HTTPS 访问。
如果 Home Assistant 无法连接，请确保您指定的用户能够登录 Web 仪表盘并查看 AP、WLAN 和客户端信息。
