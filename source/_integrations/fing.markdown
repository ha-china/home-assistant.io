---
description: 将 Fing Agent 与 Home Assistant 集成的说明
ha_release: '2025.11'
ha_domain: fing
---

**Fing** {% term integration %} 允许 Home Assistant 获取本地网络上设备的详细信息。[Fing](https://www.fing.com/) 通过直观的工具帮助家庭用户和 IT 专业人员监控、保护并了解他们的网络，使连接管理变得简单而高效。
通过 [Local API](https://www.fing.com/developers/local-api/) 进行连接后，Fing 会自动构建并同步设备清单，以检测在线状态并触发自动化。

## 前提条件
- 安装 [Fing](https://www.fing.com/) 并设置 Fing Agent（[Fing Agent](https://www.fing.com/agent/)、Fingbox 或 [Fing Desktop](https://www.fing.com/desktop/)）。
- 确保您的 Fing Agent 上已启用 [Local API](https://www.fing.com/developers/local-api/)。
- 您需要 Fing Agent 的 IP 地址、端口和 API 密钥才能完成设置。

{% include integrations/config_flow.md %}

## 故障排除

如果您在使用 **Fing 集成** 时遇到问题，请尝试以下操作：

- 确认 Fing Agent 正在运行，并且可以在您的网络上访问。
- 核对 Home Assistant 中配置的 IP 地址和端口是否与 Fing Agent 的实际设置一致。
- 确保您的 Local API 版本为 **1.1.0** 或更新版本。

## 移除集成

您可以按照标准的 Home Assistant 流程移除此集成。

{% include integrations/remove_device_service.md %}

删除集成后，如果您不再打算使用 Fing Local API，也可以在您的网络上将其禁用。
