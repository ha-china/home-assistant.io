---
description: 在 Home Assistant 中使用 Google Sheets 的说明。
ha_release: '2022.10'
ha_domain: google_sheets
api: Google Drive API
api_link: https://console.cloud.google.com/apis/library/drive.googleapis.com
api2: Google Sheets API
api2_link: https://console.cloud.google.com/apis/library/sheets.googleapis.com
---

**Google Sheets** {% term integration %} 允许您将 [Google Drive](https://drive.google.com) 连接到 Home Assistant。该集成添加了一个动作，允许您向 Sheets 文档追加行。其理念是您可以在其中存储数据以供进一步处理。当您设置配置条目时，您的云端硬盘中将出现一个名为 Home Assistant 的新表格。您可以随后将其重命名为任意名称。

**注意**：
该集成目前只能访问设置过程中创建的那一个文档。

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Nest](/home-assistant/integrations/nest)、[YouTube](/home-assistant/integrations/youtube) 和 [Google Mail](/home-assistant/integrations/google_mail) 所使用的凭据相同。
它们与之前为 [Google Calendar](/home-assistant/integrations/google) 推荐的*设备授权*（Device Auth）凭据不同。


{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

{% include integrations/google_oauth.md %}

{% include integrations/actions.md %}

## 故障排除

如果您的凭据出现错误，可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。

### 视频教程

本视频教程讲解了如何设置 Google Sheets 集成，以及如何将 Home Assistant 中的数据添加到 Google Sheet。

<lite-youtube videoid="hgGMgoxLYwo" videotitle="How to use Google Sheets in Home Assistant - TUTORIAL" posterquality="maxresdefault"></lite-youtube>
