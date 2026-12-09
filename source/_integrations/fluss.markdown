---
description: 如何在 Home Assistant 中集成 Fluss+ 设备的说明。
ha_release: 2026.1
ha_domain: fluss
---

**Fluss+** {% term integration %} 允许您通过 Home Assistant 控制 [Fluss+](https://fluss.io/) 设备。Fluss 将您的手机变成一把远程钥匙，可以打开您的车库、大门、房门，甚至办公室的停车场——让您完全掌控。Home Assistant 集成允许您通过 Wi-Fi 触发 Fluss+ 设备，以打开或关闭已连接的电机设备。

## 先决条件

- 一个已[物理连接到您的电器](https://support.fluss.io/portal/en/kb/articles/fluss-installation-guide)的 Fluss+ 设备，例如车库门开门器。
- 一个已[认领](https://support.fluss.io/portal/en/kb/articles/claiming-a-fluss)并[连接到 Wi-Fi](https://support.fluss.io/portal/en/kb/articles/how-to-connect-the-fluss-to-wi-fi)的 Fluss+ 设备。
- 用于您的 Fluss+ 设备的 [API 密钥](https://support.fluss.io/portal/en/kb/articles/how-to-get-an-api-key-on-fluss-plus)。
- 一个已设置并运行的 [Home Assistant 实例](/home-assistant/installation/)。
- _（可选）_ [远程访问](/home-assistant/link/)，以便从任何地方访问您的 Fluss+ 设备。

{% important %}
为您的 Home Assistant 实例启用远程访问——无论是通过端口转发、隧道、DuckDNS 还是任何其他方法——都会将您的系统暴露到互联网。这会增加未经授权访问、安全入侵或已连接设备（包括您的 Fluss+ 控制装置）遭到入侵的风险。

对于因配置不当、漏洞、弱凭据或外部攻击而可能导致的任何安全问题、数据丢失、设备未经授权控制、财产损失、人身伤害或其他后果，我们概不负责。

只有在您完全了解风险并已实施强安全措施（例如 HTTPS、多因素认证、IP 封禁、定期更新，并且最好使用 VPN 或 [Home Assistant Link](/home-assistant/link/) 而不是直接暴露）时，才应设置远程访问。

请完全自行承担风险。如有疑问，请让 Home Assistant 仅在本地运行，避免将其暴露到远程。
{% endimportant %}

{% include integrations/config_flow.md %}

## 支持的功能

每个 Fluss+ 设备都会呈现为一个 [按钮](#button)。如果该设备还安装了开/关状态传感器，则会在按钮旁边添加一个 [cover](#cover) 实体。

### 按钮

Home Assistant 中的按钮代表您有权访问的 Fluss 设备。您可以通过 Wi-Fi 按下某个设备对应的按钮，然后它会向已连接的设备（例如车库门开门器）发送命令。

#### 示例

如果您在 Fluss+ 应用中有权访问三个设备，名称分别为“Home Garage Door”、“Front Gate”和“Office Park”，Home Assistant 将显示三个按钮，每个按钮都用对应的设备名称标注。按下“Home Garage Door”按钮会向连接到您的车库门开门器的 Fluss+ 设备发送命令，然后该设备会触发电机打开/关闭。其他设备也是如此。

### Cover

如果您的 Fluss+ 设备上报状态传感器（已连接电机的打开或关闭状态），Home Assistant 会为其创建一个带有 **Garage** 设备类别的 cover 实体。您可以从 Home Assistant UI 或自动化中打开和关闭该 cover，并查看其当前状态。

如果您尚未安装传感器，并希望查看设备的打开或关闭状态，请参阅 [Fluss+ 传感器安装指南](https://support.fluss.io/portal/en/kb/articles/sensor-set-up-instructions)。

## 数据更新

该集成 {% term polling polls %} Fluss+ 云 API，每 30 分钟获取一次更新的设备状态。在您打开或关闭某个 cover 后，该集成还会安排一次额外的状态刷新，因此实体状态无需等待下一次计划轮询即可跟上。这确保实体无需等待下一次计划轮询即可反映其新位置。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
