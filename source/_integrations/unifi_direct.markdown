---
description: 有关如何使用 UniFi AP 作为设备追踪器的说明。
ha_release: 0.59
ha_domain: unifi_direct
related:
  - docs: /integrations/device_tracker/
    title: 设备追踪器
---

此 {% term integration %} 允许您通过查看连接到 [UniFi AP](https://www.ui.com/products/#unifi) 的设备来检测是否在家。此设备追踪器与 [Ubiquiti UniFi](/home-assistant/integrations/unifi) 不同，因为它不需要 UniFi Network 应用程序。

## 前提条件

要设置此集成，您需要以下内容：

- 您的 UniFi AP 的 IP 地址。
- SSH 设备用户名和密码。您可以在 UniFi Network 应用程序中的 **Device Updates and Settings** > **Device SSH Settings** 下进行设置。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 UniFi AP 的 IP 地址。"
Username:
  description: "SSH 设备用户名。"
Password:
  description: "SSH 设备密码。"
Port:
  description: "您的 UniFi AP 的 SSH 端口（默认：22）。"
{% endconfiguration_basic %}

## 从 YAML 配置迁移

如果您之前通过 `configuration.yaml` 配置了此集成：

1. 通过 UI 设置集成以提供您的凭据。
2. 从您的 `configuration.yaml` 文件中删除 `device_tracker:` 下的 `unifi_direct` 条目。
3. 重启 Home Assistant。

{% my integrations title="**Settings** > **Devices & services**" %} 中的修复问题将引导您完成相同的步骤。

## 支持的功能

此集成会为您的 UniFi AP 已知的每台设备创建一个 {% term "device tracker" %} 实体（entity）。
您可以使用这些实体来追踪家中人员的在家状态。有关如何将追踪的设备分配给人员的更多信息，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

Home Assistant 每 30 秒 {% term polling polls %} 一次您的 UniFi AP，以获取已连接设备的列表并更新它们的连接状态。

## 故障排除

如果设置失败或集成停止工作，请检查以下内容：

- 确保您的 UniFi AP 的 IP 地址正确，并且可以从 Home Assistant 访问。
- 确保 SSH 设备用户名和密码正确。此集成通过 SSH 登录到您的 UniFi AP 以读取已连接设备的列表，因此需要有效的凭据。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
