---
description: 将 Emoncms feed 集成为 Home Assistant 传感器的说明。
ha_release: 0.29
ha_domain: emoncms
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Emoncms** {% term integration %} 会为您本地或云端版本的 [Emoncms](https://emoncms.org) 中可用的 feed 创建传感器。

要将信息从 Home Assistant 写入 Emoncms，您可以使用 [`emoncms_history`](/home-assistant/integrations/emoncms_history) {% term integration %}。

## 前提条件

要使用此服务，您需要一个 Emoncms 账户和一个 API 密钥。您可以在本地或云端 Emoncms 的账户设置中找到 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: Emoncms 服务器的 URL，需以协议（`http` 或 `https`）开头。对于云端安装，请使用 <https://emoncms.org>（末尾斜杠可选）。对于本地安装，请使用您的本地服务器地址（例如 `http://localhost:8080`）。请确保您的 Home Assistant 实例可以访问该服务器。
API key:
  description: 身份验证所需的 32 位只读 API 密钥，可在 Emoncms 的 "My Account > Read Only API Key" 下找到。该密钥应为十六进制字符串。此集成只从 Emoncms 读取数据，因此不需要读写 API 密钥。如果您收到身份验证错误，请检查是否正确复制了完整的密钥。
{% endconfiguration_basic %}

{% include integrations/option_flow.md %}

## 传感器

- **energy**（能量），单位为 Wh、kWh
- **power**（功率），单位为 W
- **voltage**（电压），单位为 V
- **current**（电流），单位为 A
- **apparent power**（视在功率），单位为 VA
- **temperature**（温度），单位为 °C、°F 或 K
- **frequency**（频率），单位为 Hz
- **pressure**（气压），单位为 hPa

## 数据更新

此集成每 60 秒从 Emoncms 获取一次数据。

## 故障排除

Emoncms 集成依赖活动的本地网络或互联网连接来与您本地或云端版本的 Emoncms 通信。如果遇到问题，请检查您的连接是否稳定。

## 移除集成

可以按照以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
