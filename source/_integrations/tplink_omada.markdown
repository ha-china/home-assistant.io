---
description: 将 TP-Link Omada SDN 网络设备集成到 Home Assistant 的说明。
ha_release: 2023.3
ha_domain: tplink_omada
---

**TP-Link Omada** {% term integration %} 允许您控制 [TP-Link Omada SDN 设备](https://www.tp-link.com/omada-sdn/)，例如网络交换机、接入点和互联网网关。

该集成提供由控制器管理的 Omada 设备的基本配置和状态。所有连接到控制器的受支持设备都将被添加到 Home Assistant 中。

## 前提条件

- 您需要一个本地 TP-Link Omada SDN 基础设施
- 一个本地 Omada 控制器
  - 不支持 TP-Link Omada 云管理 SaaS 平台
- 建议为 Home Assistant 创建一个专用账户
  - 该用户需要具有查看和配置您要管理的站点的权限

{% note %}
必须使用本地账户登录。请勿为本地账户开启双因素认证，否则集成将无法登录。
{% endnote %}

### 支持的控制器

TP-Link Omada 控制器：

- OC200
- OC220
- OC300
- 软件控制器

支持 5.1.0 及更高版本的控制器。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "输入 Omada 管理界面的 URL，例如 `https://192.168.1.10` 或 `https://omada.example.com`。如果您的控制器使用自定义端口，请在地址后加上端口，例如 `https://192.168.1.10:8043`。仅使用地址，不要包含页面路径，例如 `/login`。如果省略 `http://` 或 `https://`，Home Assistant 将使用 `https://`。您可以从 Omada Web 管理界面获取此地址。"
Verify SSL Certificates:
    description: "如果您使用 HTTPS URL 且尚未为 Omada 控制器安装匹配的设备证书，请取消勾选此框。"
Username:
    description: "输入供 Home Assistant 连接的 Omada 控制器用户的用户名。请确保该用户具有管理 Omada 网络的足够权限。"
Password:
    description: "输入该用户的密码。"
Site:
    description: "如果您的控制器管理多个站点，您需要从下拉菜单中选择要管理的站点。"
{% endconfiguration_basic %}

### 多站点

该集成管理一个 Omada 站点中的所有设备。如果您的控制器管理多个站点，您可以根据需要为每个站点设置一个集成实例。

## 支持的 Omada 设备

所有被采用的 Omada 设备都会提供：

- 设备状态传感器
- CPU 和内存百分比传感器
- 固件更新

### 网络交换机

- 支持按端口启用/禁用以太网供电（Power over Ethernet）

### 互联网网关

- WAN/LAN 端口连接传感器
- WAN 端口在线检测传感器
- WAN 端口连接/断开开关
- LAN 端口 PoE 活动传感器
- VPN 策略开关

### VPN 策略开关

如果您的站点有 Omada 网关，则在控制器上配置的每个 VPN 策略都会作为开关 {% term entity %} 添加到网关设备上。这包括 VPN 服务器、VPN 客户端和站点到站点策略。打开或关闭开关会在控制器上启用或禁用该 VPN 策略。

VPN 策略每 5 分钟轮询一次。在控制器上添加的新策略会被自动获取，已删除策略的开关将变为不可用。

## 设备追踪器

该集成可以追踪连接到由 TP-Link Omada 控制器管理的接入点的 Wi-Fi 设备。所有已知的 Wi-Fi 客户端最初都会以禁用状态创建。然后您需要启用要追踪的实体。

### 数据更新

TP-Link Omada 集成默认每 5 分钟从 Omada 控制器获取一次数据。如果您想提高客户端更新的轮询频率，请按照[这些说明](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)操作。您只需要请求刷新其中一个被追踪的设备，所有被追踪的设备都会同时刷新。

注意：即使有更频繁的轮询更新，TP-Link Omada 控制器也需要几分钟才能检测到客户端从 Wi-Fi 网络断开。

{% include integrations/actions.md %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

如果您在 Omada 控制器上为该集成创建了用户账户，可以将其删除。
