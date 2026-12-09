---
description: 有关如何将 Swisscom Internet-Box 集成到 Home Assistant 的说明。
ha_release: 0.32
ha_domain: swisscom
related:
  - docs: /integrations/device_tracker/
    title: 设备追踪器
---

**Swisscom Internet-Box** {% term integration %} 集成通过查看连接到您的 [Internet-Box](https://www.swisscom.ch/en/residential/help/device/internet-router.html) 路由器的设备来提供在线状态检测。Internet-Box 是由瑞士互联网服务提供商 [Swisscom](https://www.swisscom.ch) 提供的路由器。

通过此集成，您可以使用家庭网络中手机、平板电脑和其他设备的在线状态来触发自动化。例如，当所有人都离开家时关闭灯光，或在有人到家时发送通知。

## 支持的设备

支持以下 Internet-Box 型号：

- Internet-Box light
- Internet-Box standard
- Internet-Box plus

所有型号都使用相同的网页界面，因此它们与此集成的工作方式相同。

## 前提条件

要设置此集成，您需要以下内容：

- 您的 Internet-Box 的 IP 地址。默认为 `192.168.1.1`。
- 管理员用户名。默认为 `admin`。
- 您的 Internet-Box 的管理员密码。这是您登录路由器网页界面时使用的密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Internet-Box 的 IP 地址。默认为 `192.168.1.1`。"
Username:
  description: "您的 Internet-Box 的管理员用户名。默认为 `admin`。"
Password:
  description: "您的 Internet-Box 的管理员密码。这是您登录路由器网页界面时使用的密码。"
{% endconfiguration_basic %}

## 从 YAML 配置迁移

如果您之前通过 `configuration.yaml` 配置了 Swisscom Internet-Box：

1. 通过 UI 设置集成，以提供您的管理员凭据。
2. 从您的 `configuration.yaml` 文件中移除 `device_tracker` 的 Swisscom 条目。
3. 重启 Home Assistant。

{% my integrations title="**Settings** > **Devices & services**" %} 中的修复问题将引导您完成相同的步骤。

## 支持的功能

此集成会为您的 Internet-Box 已知的每台设备创建一个 {% term "device tracker" %} 实体（entity）。每个实体都会报告该设备当前是否连接到您的网络，以及以下属性：

- 主机名
- IP 地址
- MAC 地址

您可以使用这些实体来追踪家中人员的在线状态。有关如何将追踪的设备分配给人员的更多信息，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

Home Assistant 每 30 秒{% term polling polls %}一次您的 Internet-Box，以获取已连接设备的列表并更新它们的连接状态。

## 故障排除

如果设置失败或集成停止工作，请检查以下内容：

- 确保您的 Internet-Box 的 IP 地址正确，并且可以从 Home Assistant 访问。
- 确保管理员密码正确。此集成会登录您的 Internet-Box 以读取已连接设备的列表，因此需要有效的管理员凭据。


## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
