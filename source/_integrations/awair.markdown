---
description: 在 Home Assistant 中设置 Awair 设备的说明。
ha_release: 0.84
ha_domain: awair
---

**Awair** {% term integration %} 将从您的 [Awair 设备](https://getawair.com)获取数据。

## 前提条件

### 本地连接（推荐）

本地连接时，集成将每 30 秒轮询一次设备。Awair 提供了一份支持本地 API 的[设备列表](https://support.getawair.com/hc/articles/360049221014#h_01F40FB3ETMR4TZKPVXJNE86HQ)。此 API 必须通过 Awair 应用按照[这些步骤](https://support.getawair.com/hc/articles/360049221014#h_01F40FBBW5323GBPV7D6XMG4J8)启用。如果您向家中添加了新的 Awair 设备，则必须重新执行这些步骤。

### 通过云端连接

通过云端连接时，数据按 5 分钟间隔汇总。支持所有设备。您需要申请 Awair API 的访问权限，并从 Awair [开发者控制台](https://developer.getawair.com/)获取访问令牌。这是免费的，但获取令牌可能需要长达 24 小时。

此集成每 5 分钟刷新一次，基于每天 300 次 API 调用的[默认每设备配额](https://docs.developer.getawair.com/?version=latest#tiers--quotas)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device:
  description: "仅在本地连接时。选择 Home Assistant 在您的网络上发现的 Awair 设备，或选择 **Manual** 手动输入 IP 地址。"
IP address:
  description: "仅在本地连接时。您的 Awair 设备的 IP 地址。当未发现设备时，或在您选择 **Manual** 后，表单会要求输入此项。"
Access token:
  description: "仅在通过云端连接时。您从 Awair [开发者控制台](https://developer.getawair.com/)获取的访问令牌。"
{% endconfiguration_basic %}

## 可用传感器

集成将从每台设备获取数据。支持以下传感器：

- 温度
- 湿度
- 绝对湿度
- 露点
- 二氧化碳
- 总挥发性有机化合物
- PM2.5 密度
- PM10 密度
- 声音级别
- 亮度

并非所有设备都支持所有传感器；请查阅 Awair 的文档以了解您的设备上有哪些传感器。对于带有“灰尘”传感器的第一代 Awair 设备，集成将创建相同的 PM2.5 和 PM10 传感器（这反映了该传感器的能力——它可以检测 PM2.5 到 PM10 之间的灰尘，但无法区分二者）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
