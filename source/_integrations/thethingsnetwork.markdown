---
description: 在 Home Assistant 中读取 The Things Network 存储的设备数据。
ha_release: 0.55
ha_domain: thethingsnetwork
---

**The Things Network (Cloud Storage)** {% term integration %} 集成会根据 [The Things Network](https://www.thethingsnetwork.org/) 存储的已解码数据字段创建传感器。

要通过 LoRaWAN 设备集成连接实时设备流量，请使用 [The Things Network](/home-assistant/integrations/thethingsnetwork_lorawan/)。

The Things Network 支持多种集成方式来提供数据：

| The Things Network 集成 | Home Assistant 平台 |
|---|---|
| [MQTT](https://www.thethingsindustries.com/docs/integrations/mqtt) | [`MQTT`](/home-assistant/integrations/mqtt) |
| [Storage](https://www.thethingsindustries.com/docs/integrations/storage) | [`thethingsnetwork`](#setup) |
| [HTTP](https://www.thethingsindustries.com/docs/integrations/webhooks) | |

Home Assistant 目前支持以下设备类型：

- [前提条件](#prerequisites)
- [传感器](#sensor)


## 前提条件


1. 访问 [The Things Network Console](https://console.thethingsnetwork.org/) 网站，使用您的 The Things Network 凭据登录，然后从 **Applications** 中选择您的应用程序。
   - **Application ID** 用于标识您的数据范围。

   ![Application overview](/home-assistant/images/integrations/thethingsnetwork/applications.png)

2. 在集成菜单下，启用存储集成：

   ![Storage Integration](/home-assistant/images/integrations/thethingsnetwork/storage_integration.png)

3. 确保您的设备已配置 [Uplink Payload Formatter](https://www.thethingsindustries.com/docs/integrations/payload-formatters/)。

   ![Payload Formatters](/home-assistant/images/integrations/thethingsnetwork/payload_formatters.png)

4. 您需要一个 API 密钥才能读取应用程序中的数据。
   - 所需的最低权限为 `Read Application Traffic (uplink and downlink)`。

   ![API keys](/home-assistant/images/integrations/thethingsnetwork/apis_key.png)


{% include integrations/config_flow.md %}


## 传感器

The Things Network 解码的所有上行消息（包含 `decoded_payload` 条目）都将由此集成处理。`decoded_payload` 中的每个字段都会被添加为一个 Home Assistant 传感器实体。
