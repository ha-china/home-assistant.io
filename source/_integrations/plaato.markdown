---
description: 在 Home Assistant 中集成 Plaato Airlock 和 Keg 传感器的说明。
ha_release: 0.95
ha_domain: plaato
---

此{% term integration %}用于设置与 [Plaato](https://www.plaato.io/) Airlock 和 Keg 的集成。

### Plaato Airlock

一款为希望深入了解发酵过程的啤酒酿造者打造的工具。
通过此集成，您可以在 Home Assistant 中获取所有发酵数据！

### Plaato Keg

首款一体化系统，可追踪酒桶的重要信息，包括：

- 酒桶内的啤酒液位
- 倾倒状态
- 温度

## 配置

要配置 Plaato 设备，您必须通过 Home Assistant 前端的集成面板进行设置。

您有两种选择：webhook 和 `auth_token.` 目前 webhook 仅适用于 Airlock。

### Auth token

要查询 API，需要一个 `auth_token`，可按照[这些](https://intercom.help/plaato/en/articles/5004720-auth_token)说明获取。

### Webhook（仅限 Airlock）

配置步骤会为您提供在 PLAATO 移动应用中使用的 webhook URL。应将其粘贴到应用配置的“Webhook”标签页中。
更多信息请参见[这里](https://intercom.help/plaato/en/articles/5004719-webhook-plaato-airlock)。

此传感器平台并非由 Plaato 开发。它不是官方产品，未由 Plaato 开发，也不受 Plaato 支持。
