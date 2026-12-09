---
description: 如何在 Home Assistant 中集成 YouTube 的说明。
ha_release: '2023.6'
ha_domain: youtube
api: YouTube Data API v3
api_link: https://console.cloud.google.com/apis/library/youtube.googleapis.com
---

**YouTube** {% term integration %} 允许您将 YouTube 频道连接到 Home Assistant。

对于您添加的每个频道，它将创建以下传感器：

- 观看次数
- 订阅者数量
- 视频数量
- 最新上传（视频和 Shorts）
- 最新上传的 Short
- 最新上传的视频（不包括 Shorts）

## 前提条件

要能够配置该 {% term integration %}，您需要拥有一个 YouTube 频道。
要了解如何创建频道，请参阅 [YouTube 文档](https://support.google.com/youtube/answer/1646861)。

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Mail](/home-assistant/integrations/google_mail) 和 [Google Sheets](/home-assistant/integrations/google_sheets) 所使用的凭据相同。
它们与 [Google Calendar](/home-assistant/integrations/google) 所使用的凭据不同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

## 移除集成

该集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
