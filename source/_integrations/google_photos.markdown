---
description: 关于如何在 Home Assistant 中使用 Google Photos 的说明。
ha_release: '2024.10'
ha_domain: google_photos
api: Google Photos Library API
api_link: https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com
related:
  - docs: /integrations/media_source
    title: 媒体来源集成文档
  - url: https://photos.google.com/
    title: Google Photos
  - url: https://console.cloud.google.com/apis/library/photoslibrary.googleapis.com
    title: Google Cloud 控制台
---

**Google Photos** {% term integration %}（集成）允许您使用 Home Assistant 将照片上传到 [Google Photos](https://photos.google.com/)。该集成添加了一个用于上传照片的动作（action），以及一个[媒体来源](/home-assistant/integrations/media_source)，用于查看或投屏 Home Assistant 上传的内容。此集成不会让 Home Assistant 访问您的整个 Google Photos 媒体库。

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Tasks](/home-assistant/integrations/google_tasks) 和 [Google Mail](/home-assistant/integrations/google_mail) 所使用的凭据相同。
它们与之前为 [Google 日历](/home-assistant/integrations/google) 推荐的*设备授权（Device Auth）*凭据不同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

接下来，集成设置会指导您输入[应用凭据](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Photos。

{% details "OAuth 和设备授权步骤" %}

1. 继续执行选择您要授权的账户的步骤。

2. **注意**：您可能会收到一条消息，告知您该应用尚未通过验证，您需要确认后才能继续。

3. 现在，您可以看到您授权 Home Assistant 访问的内容的详细信息，底部有两个选项。选择**继续**。请记住，这将授予对您的私人照片库的敏感访问权限。

4. 页面现在将显示**是否将账户链接到 Home Assistant？**，请记下**您的实例 URL**。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切正常，请选择**链接账户**。

5. 您可以关闭窗口，返回 Home Assistant，在那里您应该会看到来自 Home Assistant 的**成功！**消息。

{% enddetails %}


{% include integrations/actions.md %}


## 故障排除

如果您的凭据出现错误，您可以在[应用凭据](/home-assistant/integrations/application_credentials/)用户界面中删除它们。
