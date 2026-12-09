---
description: 如何将 Nest 集成到 Home Assistant 的说明。
ha_release: 0.7
ha_domain: nest
---

**Google Nest** {% term integration %} 允许您将一些[受支持的](https://developers.google.com/nest/device-access/supported-devices) Google [Nest](https://store.google.com/us/category/connected_home?) 设备集成到 Home Assistant 中。此集成使用 [Smart Device Management](https://developers.google.com/nest/device-access/api) API 和 Google 的 Cloud Pubsub 来高效地监听设备状态变化或其他事件。请参阅[受支持的设备](https://developers.google.com/nest/device-access/supported-devices)以了解 SDM API 支持的所有设备。

目前 Home Assistant 中支持以下设备类型：

- [气候](#climate)
- [传感器](#sensor)
- [摄像头](#camera)
- [事件](#event)

摄像头和门铃使用[自动化和设备触发器](#automation-and-device-triggers)来处理事件，并使用[媒体源](#media-source)在受支持的设备上捕获媒体图像。其他设备类型（如烟雾和一氧化碳报警器或安防系统）目前不受 SDM API 支持。

您可以控制向 Home Assistant 公开的信息和功能。您可以授权单个设备、多个设备，或为任何特定设备授权不同级别的功能，例如运动事件、实时视频流。该集成足够灵活，可以根据您的授权进行调整。

# 前提条件

- 自 2025 年 1 月 23 日起，Nest Device Access Console 的 Pub/Sub 设置流程已发生变化。**请确保您使用的是最新版本的 Home Assistant。**

- Nest Smart Device Management（SDM）API **需要支付 5 美元的费用**。在购买之前，请确保您的设备是[受支持的](https://developers.google.com/nest/device-access/supported-devices)。
- SDM API 还与某些 Google 账户类型或安全设置不兼容，包括 Google Workspace 和高级保护计划（Advanced Protection Program）。请参阅下方的[已知限制](#known-limitations)。

## 配置

{% details "重要提示：请先移除现有的 Google 凭据" %}

如果您之前设置过 Google 集成或 Nest 集成，应在继续之前移除任何现有的 Google 集成凭据。

要移除现有凭据：
1. 前往 **{% my integrations title="Settings > Devices & services" %}**。
2. 选择右上角的三点（⋮）菜单。
3. 检查列表中是否有之前的 Google 或 Nest 集成。
4. 通过选择并点击“删除”来移除任何现有的 Google/Nest 集成。

这可确保 Home Assistant 使用您最新的 Google 集成配置，并防止身份验证冲突。
{% enddetails %}

要将 **Nest** 集成添加到您的 Home Assistant，请使用此 My 按钮：
{% my config_flow_start badge domain=page.ha_domain %}

  ![设置提示的截图](/home-assistant/images/integrations/nest/setup_prompt.png)

{% details "手动配置步骤" %}

1. 浏览到您的 Home Assistant 实例。
2. 前往 **{% my integrations title="Settings > Devices & services" %}**。
3. 在右下角，选择
  **{% my config_flow_start icon domain=page.ha_domain %}** 按钮。
4. 从列表中选择 **Nest**，然后按照屏幕上的说明操作。

{% enddetails %}

集成设置步骤将引导您完成配置 Google Cloud 项目、Device Access 项目，最后将您的账户链接到 Home Assistant 的过程。请确保您运行的是最新版本的 Home Assistant。

{% details "创建并配置 Cloud 项目 [Cloud Console]" %}

完成本节后，您将拥有一个已启用必要 API 的 Cloud 项目

1. 前往 [Google Cloud Console](https://console.developers.google.com/apis/credentials)。

2. 如果这是您第一次访问，您可能需要创建一个新的 Google Cloud 项目。点击 **Create Project**，然后点击 **New
Project**。
    ![没有现有项目的 APIs and Services Cloud Console 截图](/home-assistant/images/integrations/nest/api_project_needed.png)

3. 为您的 Cloud 项目命名，然后点击 **Create**。

4. 您需要保留您的 *Cloud Project ID* 以启用订阅来接收设备的更新。访问 [Cloud Console](https://console.cloud.google.com/home/dashboard) 并复制 Home Assistant 所需的 *Project ID*。

    ![成功截图](/home-assistant/images/integrations/nest/console_project_id.png)

5. 前往 [APIs & Services > Library](https://console.cloud.google.com/apis/library)，您可以在其中启用 API。

6. 在 API 库中搜索 [Smart Device management](https://console.cloud.google.com/apis/library/smartdevicemanagement.googleapis.com) 并点击 **Enable**。

    ![搜索 SDM API 的截图](/home-assistant/images/integrations/nest/enable_sdm_api.png)

7. 在 Cloud Console 的 API 库中搜索 [Cloud Pub/Sub API](https://console.developers.google.com/apis/library/pubsub.googleapis.com) 并点击 **Enable**。

现在您已拥有一个云项目，可用于下一节配置 OAuth 身份验证。

{% enddetails %}

{% details "配置 OAuth 同意屏幕 [Cloud Console]" %}

完成本节后，您将配置好 OAuth 同意屏幕，这是让 Home Assistant 访问您的云项目所必需的。

1. 前往 Google Auth Platform Console 中的[品牌信息页面](https://console.cloud.google.com/auth/branding)。

2. 如果提示配置 OAuth，请点击 **Get started** 并按照设置向导操作。当向导询问用户类型时，选择 **External**，并且仅在 OAuth 同意配置创建完成后才继续。

3. 点击左侧边栏中的 **Branding**。填写必填字段：
   - **App name**：输入一个名称（例如 Home Assistant）。这将在 OAuth 登录流程中显示。
   - **User support email**：选择您的 Google 账户电子邮箱。
   - **Application home page**：输入一个占位符 URL，例如 `https://www.home-assistant.io`。
   - **Application privacy policy link**：输入一个占位符 URL，例如 `https://www.home-assistant.io/privacy`。
   - **Authorized domains**：选择 **Add Domain**，然后包含前两点中 URL 的域名，例如：`home-assistant.io`。
   - **Developer contact email**：在开发者联系信息下输入您的电子邮箱地址。
   
   将所有其他字段（App logo、Application terms of service）留空，以避免触发 Google 的验证流程。选择 **Save**。

4. 点击左侧边栏中的 **Audience**。
   - 在 **User type** 下，确认显示为 **External**。
   - 在 **Test users** 下，点击 **+ Add users** 并添加您的 Google 账户电子邮箱（例如您的 @gmail.com 地址）。点击 **Save**。

5. 仍在 **Audience** 页面上，在 **Publishing status** 下，点击 **Publish app** 并选择 **Confirm**，将状态设置为 **In production**。

   请确保状态不是 **Testing**，否则您将每 7 天被注销一次。

   警告提示您的应用将对任何拥有 Google 账户的用户可用。这指的是如果有人找到 URL 时，您在品牌信息页面上输入的字段。这不会暴露您的 Google 账户或 Nest 数据。

{% enddetails %}

{% details "配置 OAuth 应用凭据 [Cloud Console]" %}

完成本节后，您将获得应用凭据设置所需的 OAuth *Client ID* 和 *Client Secret*。

以下步骤使用 *Web Application Auth* 和 *My Home Assistant* 来处理 Google 严格的 URL 验证规则，例如要求 SSL 和可公开解析的重定向 URL。

1. 导航到[凭据](https://console.cloud.google.com/apis/credentials)页面并点击 **Create Credentials**。
    ![APIs and Services Cloud Console 截图](/home-assistant/images/integrations/nest/create_credentials.png)

2. 从下拉列表中选择 *OAuth client ID*。
    ![OAuth client ID 选择截图](/home-assistant/images/integrations/nest/oauth_client_id.png)

3. 在 Application type 中输入 *Web Application*。

4. 为您的凭据选择一个名称。

5. 添加 **Authorized redirect URIs** 并输入 `https://my.home-assistant.io/redirect/oauth`

6. 点击 *Create* 创建凭据。
    ![创建 OAuth 凭据的截图](/home-assistant/images/integrations/nest/oauth_redirect_uri.png)

7. 您现在应该会看到 *OAuth client created* 消息。

    ![OAuth Client ID 和 Client Secret 的截图](/home-assistant/images/integrations/nest/oauth_created.png)

8. 复制 *OAuth Client ID* 和 *OAuth Client Secret* 并在关闭此窗口之前安全地保存它们。Google 仅在创建时显示完整的客户端密钥，因此您以后无法检索它。如果您丢失了密钥，则需要生成一个新的。按照[应用凭据的说明](/home-assistant/integrations/application_credentials)在 Home Assistant 中添加凭据。

{% enddetails %}

{% details "创建 Device Access 项目 [Device Access Console]" %}

现在您已经配置好了身份验证，接下来将创建一个 Nest Device Access 项目，这*需要支付 5 美元的费用*。完成后，您将拥有一个 *Device Access Project ID*。

1. 前往 [Device Access Registration](https://developers.google.com/nest/device-access/registration) 页面。

{% note %}
在继续之前，请阅读页面上的警告，包括 Google 账户类型的限制。
{% endnote %}

2. 选择按钮 **[Go to the Device Access Console](https://console.nest.google.com/device-access/)**。
    ![Device Access Registration 的截图](/home-assistant/images/integrations/nest/device_access.png)

3. 勾选“接受服务条款”复选框，并选择 **Continue to Payment**，您需要支付费用（目前为 5 美元）。
    ![接受条款的截图](/home-assistant/images/integrations/nest/accept_terms.png)

4. 现在 [Device Access Console](https://console.nest.google.com/device-access/project-list) 应该可见了。选择 **Create project**。

5. 为您的 Device Access 项目命名并选择 **Next**。
    ![为项目命名的截图](/home-assistant/images/integrations/nest/project_name.png)

6. 接下来，系统会要求您提供在上一步中创建的 **OAuth client ID**，然后选择 **Next**。
    ![Device Access Console OAuth client ID 的截图](/home-assistant/images/integrations/nest/device_access_oauth_client_id.png)

7. 暂时保持 **Enable Events** 未勾选，然后 **Create project**。您需要一个 Pub/Sub 主题
  （在下一节中创建）来启用事件。这需要在
  Google Cloud Pub/Sub 控制台中进行额外的设置，所以我们暂时跳过这一步，在
  下一节中再回来处理。

8. 您现在已拥有 Home Assistant 所需的 *Device Access Project ID*。

{% enddetails %}

{% details "启用事件和 Pub/Sub 主题 [Device Access & Cloud Console]" %}

自 2025 年 1 月 23 日起，Nest Device Access Console 的 Pub/Sub 设置流程已发生变化。**请确保您使用的是最新版本的 Home Assistant。**。

本节介绍如何为您的 Device Access 项目配置 Pub/Sub 主题，
以发布您家中设备的事件。Home Assistant 和 Device Access 项目必须配置为使用 *Topic Name*，否则您将无法接收事件。

Home Assistant 可以在 **Link Google Account** 或 **Reconfigure** 步骤中自动在您的 Google Cloud 项目中创建 Pub/Sub 主题并为您配置权限。或者，如果您希望在链接账户之前在 Google Cloud Console 中手动创建和配置主题，请按照以下说明操作。

1. 前往 [Pub/Sub Google Cloud Console](https://console.cloud.google.com/cloudpubsub/topic/list)。

2. 选择 **Create Topic**。

3. 输入一个 **Topic ID**，例如 `home-assistant-nest`。您可以保留默认设置。

  ![OAuth 确认的截图](/home-assistant/images/integrations/nest/cloud_pubsub_create_topic.png)

4. 选择 **Create** 创建主题。

5. 您现在已拥有 Device Access Console 和 Home Assistant 所需的 **Topic Name**。包含您的 Cloud Project ID 和 **Topic ID** 的完整 **Topic Name**，例如 `projects/<cloud console id>/topics/home-assistant-nest`。

6. 接下来，您需要授予 Device Access Console 向您的主题发布的权限。从 [Pub/Sub 主题列表](https://console.cloud.google.com/cloudpubsub/topic/list)中，选择您刚创建的主题以打开它，然后打开 **Permissions** 标签页并选择 **Add principal**。

  ![向 Pub/Sub 主题添加 principal 的截图](/home-assistant/images/integrations/nest/cloud_pubsub_add_principal.png)

7. 在 **New principals** 中，输入 `sdm-publisher@googlegroups.com`。

8. 在 **Assign roles** 部分，选择 **Role** 下拉菜单。在 **Pub/Sub** 下，选择 **Pub/Sub Publisher**（或在搜索框中输入 `Pub/Sub Publisher` 来查找它）。选择 **Save**。

  ![选择 Pub/Sub Publisher 角色的截图](/home-assistant/images/integrations/nest/cloud_pubsub_add_principal_role.png)

  {% tip %}
  请在**主题**本身上授予该角色（使用主题的 **Permissions** 标签页），而不是在项目的 **IAM & Admin** 页面上。
  {% endtip %}

9. 接下来，您可以配置 Device Access Console 以使用此主题。访问 [Device Access Console](https://console.nest.google.com/device-access/)。

10. 选择您之前创建的 Device Access 项目。它应该显示 Pub/Sub 主题
   为已禁用。如果显示了现有主题，您可以将其删除并使用
   您刚创建的主题，以避免混淆。

  ![OAuth 确认的截图](/home-assistant/images/integrations/nest/device_access_topic_disabled.png)

11. 选择 **Pub/Sub topic** 旁边的 *...*，然后选择 **Enable events with PubSub topic**。

12. 输入完整的 Pub/Sub **Topic Name** 并选择 **Add & Validate**。如果您看到错误，请
   再次检查前面的步骤，并配置主题和权限。

  ![OAuth 确认的截图](/home-assistant/images/integrations/nest/device_access_validate_pubsub.png)

13. 您已成功配置了 Home Assistant 使用的事件和 Pub/Sub 主题。

  ![OAuth 确认的截图](/home-assistant/images/integrations/nest/device_access_complete.png)

{% enddetails %}

{% details "链接 Google 账户" %}

在本节中，您将通过生成*身份验证令牌*来授权 Home Assistant 访问您的账户。

请参阅下方的[故障排除](#troubleshooting)，了解解决常见配置错误的步骤，这些错误会导致来自 Google 的 *Can't link...* 或 *Error 400* 等错误。

1.  在 Home Assistant 中，您应该已经在进行设置流程。如果没有，请返回并点击上方的 *My: Add Integration* 按钮以开始设置。该集成将要求您提供所有必要的集成配置。

2.  在 Home Assistant 中输入所有配置信息后，会打开一个新标签页，允许您选择一个 Google 账户。这应该是您在上面配置的同一个开发者账户。

3. *Google Nest permissions* 屏幕将允许您选择要配置的设备，并让您从多个家庭中选择设备。您可能希望启用所有功能，但是，您可以不选择任何您不希望与 Home Assistant 一起使用的功能。

    ![Nest 权限授权的截图](/home-assistant/images/integrations/nest/oauth_approve.png)

4. 您将被重定向到另一个账户选择页面。

5. 您可能会看到一个警告屏幕，提示 *Google hasn't verified this app*，因为您设置了一个未经验证的开发者项目。选择 **Advanced**，然后选择 **Go to home-assistant.io (unsafe)** 以继续。

    ![OAuth 警告的截图](/home-assistant/images/integrations/nest/oauth_app_verification.png)

6. 查看 Home Assistant 请求的访问权限，然后选择 **Continue** 以允许它访问您的 Google 账户。

    ![授予访问您的 Google 账户权限的截图](/home-assistant/images/integrations/nest/oauth_grant1.png)

7. 您现在将看到一个由 *My Home Assistant* 托管的页面，询问您是否希望*将账户链接到 Home Assistant？*选择 **Link Account** 以继续。

8. 如果一切顺利，接下来您将配置事件和 Pub/Sub 主题。从您的 Google Cloud 项目中选择一个现有的 Pub/Sub 主题，或选择 **Create new topic** 让 Home Assistant 自动创建一个主题并授予 `sdm-publisher@googlegroups.com` 向其发布的权限。

     ![Pub/Sub 主题选择的截图](/home-assistant/images/integrations/nest/config_flow_with_topic.png)

9. 确认 Device Access Console 已配置为使用所选的 Pub/Sub **Topic Name**（如果您尚未这样做，请按照上方 **启用事件和 Pub/Sub 主题** 中的步骤 9–13 在 Device Access Console 中使用此主题名称启用事件），然后选择 **Submit** 以继续。

10. Home Assistant 使用*订阅（Subscription）*来订阅发布在主题上的设备事件。选择 **Create new subscription** 让 Home Assistant 自动创建一个订阅，或为该主题选择一个现有的订阅。
     ![Pub/Sub 订阅选择的截图](/home-assistant/images/integrations/nest/config_flow_subscription.png)


11.  如果一切顺利，您已准备就绪！

{% enddetails %}

## 气候
所有 Google Nest 温控器型号都会以 `climate` 实体的形式呈现，这些实体使用 SDM API 中的 [Thermostat Traits](https://developers.google.com/nest/device-access/traits/device/thermostat-hvac)。温控器的状态变化会通过 Cloud Pubsub 订阅者报告给 Home Assistant。

假设有一个名为 `Upstairs` 的温控器，则会创建一个类似 `climate.upstairs` 的 climate 实体。

{% note %}

此功能由以下权限启用：

- *允许 Home Assistant 访问和控制您的温控器*

{% endnote %}

## 传感器

所有 Google Nest 温控器型号都具有从 SDM API 公开的特性（trait）。传感器的初始值在启动时获取，然后通过 Cloud Pubsub 订阅者定期更新。以下特性支持传感器：

- [Temperature](https://developers.google.com/nest/device-access/traits/device/temperature)
- [Humidity](https://developers.google.com/nest/device-access/traits/device/humidity)
- [Fan](https://developers.google.com/nest/device-access/traits/device/fan)

如果您的温控器支持风扇定时器，Home Assistant 会基于 Fan 特性添加一个时间戳传感器，显示风扇将关闭的时间。该值表示特定的日期和时间，而不是倒计时或剩余时长。当风扇定时器未激活时，传感器状态为 `unknown`。

假设有一个名为 `Upstairs` 的温控器，则会创建类似 `sensor.upstairs_temperature`、`sensor.upstairs_humidity` 或 `sensor.upstairs_fan_timer_timeout`（如果支持）的传感器。

{% note %}

此功能由以下权限启用：

- *允许 Home Assistant 访问和控制您的温控器*

{% endnote %}

## 摄像头

Home Assistant 支持 SDM API 的所有功能。但是，每个摄像头或门铃设备都有一组不同的内置功能。摄像头设备具有以下一种实时流类型：

- **RTSP**：这些设备的 HLS 流由 Home Assistant Core 提供。这些摄像头支持服务器端的 `camera` 操作，例如流录制或图像预览。请参阅 [Low Latency HLS](/home-assistant/integrations/stream#ll-hls)，这是降低流延迟的一个很好的启用选项。
- **WebRTC**：这些设备支持浏览器与摄像头之间的直接通信以及超低延迟的流。[Picture Glance Card](/home-assistant/dashboards/picture-glance/) 可以在网格中显示实时流，并将 *Camera View* 设置为 `live`（不推荐用于电池供电的摄像头）。不支持流录制等 `camera` 操作。

假设有一个名为 `Front Yard` 的摄像头，则会创建一个类似 `camera.front_yard` 的摄像头。

{% note %}

此功能由以下权限启用：

- *允许 Home Assistant 查看和显示您摄像头的实时流*
- *Nest 或 Google Home 应用中的其他权限*。

{% endnote %}

所有摄像头还公开用于自动化的事件实体。某些摄像头型号还支持通过设备触发器捕获媒体（快照或片段）。下表总结了每个设备[支持的 SDM API 功能](https://developers.google.com/nest/device-access/supported-devices)。

| 设备                                                                           |    实时流    |         事件实体 / 触发器          | 触发器的<br>媒体来源 |
| -------------------------------------------------------------------------------- | :---------------: | :--------------------------------: | :------------------------------------: |
| Nest Cam (indoor, wired)<br>Nest Cam (outdoor, battery)                          |      WebRTC       |          移动<br>人员          |                  不适用                   |
| Nest Cam Indoor<br>Nest Cam IQ Indoor<br>Nest Cam IQ Outdoor<br>Nest Cam Outdoor | RTSP<br>录制 |     移动<br>人员<br>声音      |             快照 (jpg)             |
| Nest Cam with floodlight                                                         |      WebRTC       |          移动<br>人员          |                  不适用                   |
| Nest Doorbell (battery)                                                          |      WebRTC       |     移动<br>人员<br>门铃      |        片段预览 (mp4, gif)         |
| Nest Doorbell (wired, 1st gen)                                                   | RTSP<br>录制 | 移动<br>人员<br>声音<br>门铃 |             快照 (jpg)             |
| Nest Doorbell (wired, 2nd gen)                                                   |      WebRTC       |     移动<br>人员<br>门铃      |        片段预览 (mp4, gif)         |
| Nest Hub Max                                                                     | RTSP<br>录制 |   移动<br>人员<br>声音<br>    |             快照 (jpg)             |


## 事件

所有门铃和摄像头都支持事件实体。有关如何在自动化中使用事件实体的更多信息，请参阅[事件（Event）](/home-assistant/integrations/event/)集成文档。

根据上述摄像头功能，有两类可用的事件实体：

- `motion`：适用于支持 `camera_motion`、`camera_person` 或 `camera_sound` 中任意事件类型的摄像头
- `doorbell`：适用于所有作为门铃并支持 `ring` 事件的摄像头。在上面的摄像头功能表中，此功能列为“门铃”。

Nest 事件实体在收到事件消息时会立即更新，而无需等待任何媒体被获取。媒体支持请参阅设备触发器。

{% include integrations/actions.md %}

## 设备触发器

Nest 集成可与[设备触发器](/home-assistant/triggers/device/)配合使用，以在 Home Assistant 中启用自动化。您应查阅[教程：创建您的第一个自动化](/home-assistant/getting-started/automation/)或[自动化](/home-assistant/docs/automation/)文档以了解完整详情。

设备触发器会等待与事件关联的任何媒体下载完成后才触发。如需无需媒体的即时通知，请使用事件实体。

{% my automations badge %}

![Screenshot Device Triggers](/home-assistant/images/integrations/nest/device_triggers.png)

{% details "Example Device Trigger / Event payload" %}

这是一个设备触发器的 `nest_event` 载荷示例，您可以用它来驱动自动化。

门铃设备触发器载荷使用 `doorbell_chime` 事件，而不是 `ring`。

```json
{
    "event_type": "nest_event",
    "data": {
        "device_id": "EXAMPLE_DEVICE_ID",
        "type": "doorbell_chime",
        "timestamp": "2022-01-26T04:56:54.031000+00:00",
        "nest_event_id": "EXAMPLE_EVENT_ID",
        "attachment": {
          "image": "/api/nest/event_media/DEVICE_ID/EVENT_ID/thumbnail",
          "video": "/api/nest/event_media/DEVICE_ID/EVENT_ID",
        }
        "zones": ["Zone 1"],
    },
}
```

- `device_id`：摄像头的 Home Assistant 设备标识符
- `nest_event_id`：标识该事件的不透明标识符。
- `attachment`：如果设备支持快照或片段，则可能存在，具体取决于设备的功能。这是一个可以从媒体来源获取媒体的 URL。
- `zones`：触发事件的地理位置区域（zone）（如果可用）。区域在 Google Home 应用中配置，但并非所有摄像头都支持。命名区域之外区域中的事件的区域名称将为空。

{% enddetails %}

继续阅读下文的 *媒体来源附件*，了解如何在通知操作中使用媒体。

{% note %}

此功能由以下权限启用：

- *允许 Home Assistant 知道摄像头何时有事件*
- *允许 Home Assistant 知道门铃何时有事件*
- *Nest 或 Google Home 应用中的其他权限和通知设置*。
{% endnote %}

## Google Home 应用通知设置

Google Home 应用的通知设置不仅控制哪些通知发送到您的手机，还控制哪些内容发布到 Pub/Sub 订阅源。

例如，如果您启用了 *Away-only notifications*（仅离开时通知），Home Assistant 将只在您的手机离开家时才接收事件。

另一个可能不直观的事情是，在设备历史记录中看到事件并不意味着它已发布到订阅源。但是，如果您收到了推送通知，则设置很可能正常工作。

注意：具体设置及其对订阅源的影响可能因摄像头型号或应用版本而异。


如果您仍然没有收到通知，可以阅读这份[来自 Google 的故障排除指南]<!-- textlint-disable -->
(https://support.google.com/googlenest/answer/9230439#zippy=%2Cyour-camera-detected-something-but-you-didnt-get-a-camera-alert)
<!-- textlint-enable -->

{% details "Google Home App Notification Settings" %}

| Google Home 应用设置  |                                  说明                                  |
| ------------------------ | :---------------------------------------------------------------------: |
| 通知：推送      |            任何检测事件要发布所必需的             |
| 通知：仅离开时 | 仅在检测到用户离开家时才会发布事件 |
| 已查看：移动             |              `移动` 事件要发布所必需的               |
| 已查看：人员             |              `人员` 事件要发布所必需的               |

![Screenshot of Google Home App Notification Settings](/home-assistant/images/integrations/nest/google_home_notification_settings.png)

{% enddetails %}

## 媒体来源

Nest [媒体来源](/home-assistant/integrations/media_source)平台允许您浏览最近摄像头事件的片段。Home Assistant 并非旨在作为网络视频录像机（NVR）平台，但是，支持对最近事件的基本捕获。

上表描述了哪些设备支持图像快照或 10 帧 mp4 视频片段。

### 媒体附件

媒体来源 API 可用于[伴侣应用附件](https://companion.home-assistant.io/docs/notifications/notification-attachments)，作为上述设备触发器（如 *门铃按下*）的通知操作。您需要熟悉您的摄像头支持的媒体来源，以及伴侣应用的媒体功能。

- `/api/nest/event_media/DEVICE_ID/EVENT_ID`：事件的媒体，根据摄像头类型支持图像快照（jpg）或片段预览（mp4）。

- `/api/nest/event_media/DEVICE_ID/EVENT_ID/thumbnail`：媒体的缩略图预览，根据摄像头类型支持图像快照（jpg）或片段预览（gif）。

您可以在[自动化](/home-assistant/getting-started/automation/)中使用 Nest 设备触发器载荷字段 `attachment.image` 或 `attachment.video`，通过[动作](/home-assistant/getting-started/automation-action/)发送通知，如下面的示例所示。

{% details "Example Action: Clip Preview (mp4) attachment for Android or iOS" %}

适用于支持片段预览并配合 iOS 使用的摄像头示例，iOS 可以在通知中渲染视频。

```yaml
action: notify.mobile_app_iphone
data:
  message: Doorbell Pressed
  title: Someone pressed the doorbell
  data:
    image: "{{ trigger.event.data.attachment.image }}"
    video: "{{ trigger.event.data.attachment.video }}"
```

{% enddetails %}

{% details "Example Action: Clip Preview thumbnail (gif) for Android or iOS" %}

适用于支持片段预览但转码为动态 gif 的摄像头示例（Android 无法渲染视频通知）。

```yaml
action: notify.mobile_app_android
data:
  message: Doorbell Pressed
  title: Someone pressed the doorbell
  data:
    image: "{{ trigger.event.data.attachment.image }}"
```

{% enddetails %}

{% details "Example Action: Snapshot (jpg) attachment for Android or iOS" %}

适用于在 Android 或 iOS 上支持快照（jpg）的摄像头示例。

```yaml
action: notify.mobile_app
data:
  message: Doorbell Pressed
  title: Someone pressed the doorbell
  data:
    image: "{{ trigger.event.data.attachment.image }}"
```

{% enddetails %}

{% note %}

此功能由以下权限启用：

- *根据您选择从此设备共享的事件，允许 Home Assistant 访问摄像头视频片段*
- *根据您选择从此设备共享的事件，允许 Home Assistant 访问摄像头快照*
- *Nest 或 Google Home 应用中的其他权限*。

{% endnote %}

## 已知限制

### Google 账户类型

可以使用 SDM API 的 Google 账户存在限制。详情请参阅[设备访问注册](https://developers.google.com/nest/device-access/registration)文档。

主要限制如下：

- 不支持 Google Workspace 账户。只能使用消费者账户（例如 gmail.com）。
- 一旦 Google 账户与您的设备访问项目关联，就无法更改。在继续之前，请确保您已登录正确的 Google 账户。

请记住，5 美元的注册费不予退还。

### Google 高级保护计划

设备控制所需的“受限”API 范围会被自动阻止 [Google 高级保护计划](https://landing.google.com/intl/en_in/advancedprotection/)用户使用。

{% important %}
解决方法：如果您已启用 AP，请创建并使用一个次要的标准 Google 账户（非 AP）来托管设备：

1. 创建一个*没有*高级保护的新 Google 账户（如果您还没有的话）。

2. 使用这个新账户在 Google Home 应用中创建一个新的**家庭（Home）**。

3. 将您的 Nest 设备从主账户中移除，并重新添加到这个新的**家庭**中。请注意，这可能会删除某些设备已保存的视频历史记录或设置。

4. 邀请您的主账户（启用 AP 的账户）作为新**家庭**的**家庭成员**。这使您可以在手机上的 Google Home 应用中保留控制权。

5. 使用新的标准账户凭据连接 Home Assistant。
{% endimportant %}

*[AP]: Advanced Protection Program

### Google Home 应用迁移与摄像头

将摄像头迁移到 Google Home 应用会将摄像头从 RTSP 转换为 WebRTC，这会导致快照功能丢失。此外，还有一个已知问题，即这些事件的媒体目前不会发布；此问题已报告给 Nest SDM 团队，是其迁移过程中一个意外的副作用。

### 部分支持的温度传感器

SDM API 不支持额外的 Nest 温度传感器。API 报告的温度将从当前配置为活动传感器的设备中获取，可以通过手动选择或 Nest 应用中提供的日程进行调整。如果有多个传感器可用，则仅显示来自活动传感器的温度。

## 故障排除

### 无法关联 Google 账户

#### 症状：无法关联到 [Project Name]：如果问题仍然存在，请联系 [Project Name]

##### 描述

错误 *无法关联到 [Project Name]* 通常意味着所使用的 *OAuth Client ID* 在 Home Assistant 的[应用凭据](/home-assistant/integrations/application_credentials/)中不匹配。

##### 解决方法

最简单的方法是从 Home Assistant 中移除应用凭据，然后验证所使用的 *OAuth Client ID* 在以下三个位置必须保持一致：

- [Google Cloud Console](https://console.cloud.google.com/apis/credentials) - 如有需要，请参阅上面的说明创建新的 Web Auth OAuth 凭据。
- [设备访问项目](https://console.nest.google.com/device-access/project-list) - 您的设备访问项目的 OAuth Client ID 必须指向 Google Cloud Console 中的 Web Auth OAuth Client ID。
- 确保您在设备访问控制台和 Google Cloud Console 中使用的是同一个 Google 账户。例如，请仔细检查屏幕右上角的头像和账户名称。
- [应用凭据](/home-assistant/integrations/application_credentials/) - Home Assistant 需要使用相同的凭据进行配置。如果不匹配，请删除任何现有条目，然后手动输入或在设置过程中重新输入。

  ![Screenshot of success](/home-assistant/images/integrations/nest/application_credentials.png)

#### 症状：无法访问合作伙伴信息或无法检索信息

##### 描述

在账户关联过程中显示的错误 *无法访问合作伙伴信息* 或 *无法检索信息* 意味着所使用的 Google 账户无法访问 Google Home。

##### 解决方法

- 您可以在 Google Home 应用中整理您的家庭和设备，并跨账户[共享家庭和设备](https://support.google.com/googlenest/answer/9155535)。确保所使用的账户有权访问该家庭。
- 如果您以前有 Nest 账户，请确保它已成功迁移到 Google 账户。如果您的 Google Home 有多个成员，则最初设置该家庭的个人必须先完成将其 Nest 账户迁移到 Google 账户的操作，然后您才能与 Home Assistant 建立连接。

#### 症状：错误 400：redirect_uri_mismatch 

##### 描述

此错误 *错误 400：redirect_uri_mismatch* 意味着您的 OAuth Client ID 未配置为与 *My Home Assistant* 回调 URL 匹配。自您最初设置以来，Home Assistant 的重定向 URL 行为可能已经发生了变化！

##### 解决方法

对于使用默认配置的用户：

- 错误消息中应显示重定向 URI `https://my.home-assistant.io/redirect/oauth`。如果错误消息中的 URL 不同，则说明您运行的是较旧版本的 Home Assistant，需要升级或手动禁用了 My Home Assistant（见下文）。

  ![Screenshot of success](/home-assistant/images/integrations/nest/redirect_uri_mismatch.png)

- 返回 [API Console](https://console.developers.google.com/apis/credentials) 并选择您的 *OAuth 2.0 Client ID*。
- 将 URL `https://my.home-assistant.io/redirect/oauth` 添加到 *Authorized redirect URIs* 列表中，点击 **Save** 并重新开始流程。

  ![Screenshot of success](/home-assistant/images/integrations/nest/redirect_uris_fix.png)

对于手动禁用了 *My Home Assistant* 的用户：

- Google 应用严格的[重定向 URI 验证规则](https://developers.google.com/identity/protocols/oauth2/web-server#uri-validation)以确保您的登录凭据安全。实际上，这意味着您必须*通过 SSL* 和*公共顶级域名*访问 Home Assistant。请参阅有关[安全保护](/home-assistant/docs/configuration/securing/)的文档，并注意您实际上并不需要启用远程访问。

- 如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，您可以使用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

- `<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的相同。

#### 症状：出现问题：如果问题仍然存在，请联系此应用的开发者

##### 描述

这通常意味着您使用了错误类型的凭据，或者账户之间的凭据混淆了。

##### 解决方法

请确保 [Google Cloud Console](https://console.developers.google.com/apis/credentials) 中的凭据是按照上述说明创建的 *Web Application* 凭据。如果您在当前浏览器会话中登录了多个 Google 账户，Google 在切换页面时可能会默认使用第一个登录的账户。为避免这种情况，请退出其他账户，或使用仅登录所需 Google 账户的隐私/无痕浏览器窗口。

#### 症状：出现问题，请在几分钟后重试

##### 描述

根据 Google 的[合作伙伴连接管理器错误参考](https://developers.google.com/nest/device-access/reference/errors/pcm)，此错误涵盖了合作伙伴连接中所有其他未记录的内部错误。导致此错误的问题之一是 Nest 应用和 Google Home 应用之间的同步问题。

##### 解决方法

确认您的 Nest 设备在 Google Home 应用和 Nest 应用中的同一个家庭下可见。如果在 Google Home 中缺失，请在 Nest 应用中创建一个新的虚拟家庭，这会触发同步过程。（这是 Google 支持团队推荐的解决方法）。一旦 Nest 设备在 Google Home 应用中可见，即可删除该虚拟条目。

#### 症状：错误 403：access_denied 或 访问被阻止：home-assistant.io 尚未完成 Google 的验证流程

##### 描述

错误 *错误 403：access_denied* 意味着 OAuth 同意屏幕可能配置有误，原因可能是它不允许访问您的 Google 账户，或者您输入了触发 Google 验证流程的额外信息。当您向品牌页面添加额外信息时，Google 会要求进行验证。

#### 解决方法

访问 OAuth [验证中心](https://console.cloud.google.com/auth/verification)并确认 *Verification Status* 为 *Verification not required*。如果需要验证：
1. 前往 [品牌信息](https://console.cloud.google.com/auth/branding) 页面。
2. 删除不需要的多余字段并保存。请参阅上方的设置说明，确保不要输入额外的字段。
3. 删除应用徽标以及上方设置说明中未列出的任何字段，然后选择**保存**。保留应用主页、隐私政策链接和已获授权的网域，因为 Google 在发布应用时需要这些信息。
4. 在左侧边栏中，选择**品牌信息**。填写必填字段：
   - **应用名称**：输入一个名称（例如 Home Assistant）。该名称会在 OAuth 登录流程中显示。
   - **用户支持电子邮件**：选择您的 Google 账户电子邮箱。
   - 在**应用网域**下，为**应用主页**输入 `https://home-assistant.io`，为**应用隐私政策链接**输入 `https://home-assistant.io/privacy`。在发布应用之前，Google 要求提供这两项。
   - 在**已获授权的网域**下，选择**添加网域**并输入 `home-assistant.io`。
   - **开发者联系电子邮件**：在开发者联系信息下输入您的电子邮箱地址。

   将**应用徽标**留空，因为上传徽标会触发 Google 的验证流程。**应用服务条款**为可选项。选择**保存**。

此外，您需要按照以下步骤确保受众（Audience）配置正确：

1. 访问 OAuth [受众](https://console.cloud.google.com/auth/audience) 页面。
2. 确保账户设置为*正式版（In production）*。

现在您可以重复集成设置和账户关联步骤。

#### 症状：错误：invalid_client no application name

##### 描述

错误 *Error: invalid_client no application name* 表示该项目的 OAuth 同意屏幕尚未完全配置，需要补充更多信息。

#### 解决方法

访问 [OAuth 同意屏幕](https://console.developers.google.com/apis/credentials/consent)，填写必填字段（应用名称、支持电子邮件、应用主页、应用隐私政策链接、已获授权的网域、开发者电子邮箱），其余保持默认设置。

### 找不到设备

#### 症状：设备未出现在 Home Assistant 中

##### 描述

这通常意味着 Home Assistant 无法访问该设备，因为 SDM API 未返回该设备。

##### 解决方法

您可以在 Nest [合作伙伴连接管理器](https://nestservices.google.com/partnerconnections) 中管理与 Home Assistant 共享的设备和权限。Home Assistant 会自动更新以反映您所做的任何更改。更多详情，请参阅 [SDM API 故障排除](https://developers.google.com/nest/device-access/authorize#modify_account_permissions) 文档。

#### 症状：温控器未出现在 Home Assistant 中或不可用

有报告称，由于 SDM API 中的错误，温控器可能不会出现或不可用。让 API 恢复工作的一个常见解决方法是尝试以下步骤：

- 重启温控器设备。更多详情，请参阅[如何重启或重置 Nest 温控器](https://support.google.com/googlenest/answer/9247296)。
- 在官方 Nest 应用或 https://home.nest.com 上：将温控器移动到另一个房间或虚拟/临时房间。
- Home Assistant 会自动更新以反映您所做的任何更改，并会发现 API 中出现的新设备。

#### 症状：API 被禁用时设备不出现

##### 描述

当 SDM API 被禁用时，它可能不会为已授权的账户返回设备。

##### 解决方法

请仔细检查 GCP 配置是否正确，并[启用 API](https://developers.google.com/nest/device-access/get-started#set_up_google_cloud_platform)，然后在 OAuth 设置流程中授权至少一台设备。如果在此处遇到问题，您可能需要按照 Google 的说明操作，并直接对 API 发出命令，直到成功获取设备。

### 身份验证问题

#### 症状：经常需要重新进行身份验证

##### 描述

您可能会被要求比预期更频繁地重新进行身份验证，例如每 7 天一次。这意味着 OAuth 同意屏幕配置有误，或者您的身份验证令牌因其他原因被 Google 撤销。

##### 解决方法

- 最可能的原因是 *OAuth 同意屏幕* 默认设置为*测试（Testing）*，这会使令牌在 7 天后过期。
- 按照上述步骤将其设置为*正式版（Production）*以解决此问题，并再次重新授权您的集成以获取新令牌。
- 您也可能会看到错误消息 *invalid_grant: Token has been expired or revoked*。
- 有关令牌可能过期的更多原因，请参阅 [Google Identity: Refresh token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)。

### 集成设置失败

#### 症状：配置错误：无法创建订阅者，未找到 `subscription/name`

##### 描述

集成启动失败，因为它尝试使用一个在您的 Google 账户中未找到的订阅名称来创建订阅者。默认情况下，Google pub/sub 订阅在 31 天不活动后会被删除（[参考](https://cloud.google.com/knowledge/kb/pub-sub-subscriptions-disappeared-without-any-deletion-logs-000004170)）。如果发生这种情况，集成将失败，您会在 Home Assistant 日志中看到上述日志行。

##### 解决方法

要修复订阅者：

  1. 前往 [Device Access 控制台](https://console.nest.google.com/device-access/project-list)，确认 Pub/Sub 主题已启用。
  2. 在 Home Assistant 中，前往 **{% my integrations title="Settings > Devices & services" %} > Nest**，打开集成条目菜单，选择**重新配置**以选择或创建 Pub/Sub 主题和订阅。
  3. （可选）为防止将来过期，请前往您的 [Google Cloud Console Pub/Sub 订阅页面](https://console.cloud.google.com/cloudpubsub/subscription/list)，编辑由 Nest 创建的 Pub/Sub 订阅，使其默认不过期。

### Nest 集成数据问题

#### 症状：未收到摄像头移动和人员事件

Nest 集成订阅一个 Google Pub/sub 订阅以监听摄像头移动或人员事件。Google Home 应用中的设置也控制着发布哪些事件，因此如果设置不当，您可能无法收到事件。

#### 解决方法

- 确认您已允许 Home Assistant 访问摄像头视频流，并且权限已在[合作伙伴连接管理器](https://nestservices.google.com/partnerconnections)中正确设置。
- 如果您仍然没有看到事件，可能需要调整 Google Home 应用的设置。详情请参阅 [Google Home 应用通知设置](#google-home-app-notification-settings)。

#### 症状：设备未收到更新的信息

##### 描述

您可能会发现 Google Home 中的更改意外地未反映在 Home Assistant 中。Nest 集成订阅来自 Google Pub/sub 订阅的更新，信息过时的问题通常表明订阅者配置存在问题。

在一切配置正确的情况下，传感器或温控器温度设定点等内容的更改应立即发布到主题，并由 Home Assistant 订阅者接收。

##### 解决方法

- 要了解有关 Google Pub/Sub 工作原理的更多信息，请参阅[拉取订阅工作流文档](https://cloud.google.com/pubsub/docs/pull#pull-workflow)。以下部分中的步骤将：

  1. 验证 Nest Device Access 控制台是否已配置用于发布消息的 Pub/Sub 主题
  2. （可选）验证主题消息发布。这些步骤适用于某些主题配置。
  3. 验证 Pub/Sub 订阅消息路由
  4. 验证 Home Assistant 是否正在 Pub/Sub 订阅上接收消息

- **验证 Nest Device Access 控制台配置**

  1. 访问 [Device Access 控制台](https://console.nest.google.com/device-access/project-list)
  2. 点击 Home Assistant 设备访问项目
  3. 验证 *Pub/Sub 主题* 是否为*已启用*。如果不是，请按照集成配置说明操作。
  4. 如果 Pub/Sub 主题以 `projects/<your cloud project>/topics/home-assistant-` 开头，则您使用的是由 Home Assistant 创建的主题。您可以按照下一部分中的步骤验证该主题。
  5. 如果 Pub/Sub 主题以 `projects/sdm-prod/topics` 开头，则您使用的是旧版 Google 托管的主题。Google 将于 2026 年 11 月 30 日停止向这些主题发布事件。要进行迁移，请前往 **{% my integrations title="Settings > Devices & services" %} > Nest**，打开集成条目菜单，选择**重新配置**。选择**创建新主题**（或选择您的 Google Cloud 项目中的现有主题），然后按照屏幕上的说明禁用旧主题，并在创建新订阅之前在 Device Access 控制台中启用新主题的事件。更多信息，请参阅 Google 的[事件迁移说明](https://developers.google.com/nest/device-access/subscribe-to-events#enable_events)。

- **（可选）验证主题消息发布。**

  1. 访问 Pub/Sub 主题的 [Cloud Console](https://console.cloud.google.com/cloudpubsub/topic/list)
  2. 点击与 Device Access 控制台配置匹配的 Home Assistant 主题 ID。
  3. 查看*订阅*标签页，确认存在一个订阅 ID。这将在下一部分中进行验证。
  4. 点击*指标*标签页，将缩放设置为*6 小时*或*1 天*。
  5. 查看*已发布消息数*。这统计的是设备发布到主题的消息。如果消息数量与您的预期不符，则表明：
      - 设备连接到 Google 时出现问题：验证该设备在 Google Home 应用中是否正常工作。
      - SDM API 存在问题：这需要 [Device Access 支持](https://developers.google.com/nest/device-access/support) 来诊断或解决。

- **验证 Pub/Sub 订阅消息路由**

  1. 访问 Pub/Sub 订阅的 [Cloud Console](https://console.cloud.google.com/cloudpubsub/subscription/list)
  2. 点击 Home Assistant 订阅 ID
  3. 确认*主题名称*与上方 Nest Device Access 控制台中的相同。
  4. 查看底部面板中的*指标*标签页，其中包括：

    - *投递指标*：*发布消息数*显示发布到主题并路由到订阅的消息。您可能需要向下滚动才能看到此内容。
    - *最旧未确认消息的存续时间*显示 Home Assistant nest 集成未完全接收的消息。有关诊断此问题，请参阅下一部分。

  5. 点击*消息*标签页
  6. 点击*拉取*以查看在主题上发布的已接收消息的样本。这些对应于上一部分中通过*已发布消息数*可选验证的消息。如果没有发布任何消息，则表明：

    - 订阅配置错误：确认*主题 ID* 与 Device Access 控制台匹配。如果不匹配，请按照集成配置说明解决此问题。
    - 设备连接到 Google 时出现问题：验证该设备在 Google Home 应用中是否正常工作。
    - SDM API 存在问题：这需要 [Device Access 支持](https://developers.google.com/nest/device-access/support) 来诊断或解决。

  7. 点击某条已接收消息的箭头以*查看所有行内容*，以便更轻松地查看已接收消息的完整内容。您可以确认消息包含您期望看到的信息，并与下一部分中 Home Assistant 接收到的消息相对应。

- **验证 Home Assistant 是否正在接收消息**

  1. 为 Nest 集成启用调试日志。有关说明，请参阅[调试日志和诊断](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)。
  2. 查看原始日志
  3. 成功接收的事件消息将出现在调试日志中，类似于以下内容：

  {% details "Example debug log: Received 1 message" %}
  {% raw %}
  ```text
  2025-11-08 09:15:57.620 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Received 1 messages
  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.event] EventMessage raw_data={'eventId': 'xxxxxx-yyyy-zzzz-aaaa', 'timestamp': '2025-11-08T17:15:56.470930Z', 'resourceUpdate': {'name': 'enterprises/...'}}
  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.device] Processing update xxxxxx-yyyy-zzzz-aaaa @ 2025-11-08 17:15:56.470930+00:00
  2025-11-08 09:15:57.621 DEBUG (MainThread) [google_nest_sdm.device] Trait update {'sdm.devices.traits.ThermostatMode': {'mode': 'COOL', 'availableModes': ['HEAT', 'COOL', 'HEATCOOL', 'OFF']}, 'sdm.devices.traits.ThermostatEco': {'availableModes': ['OFF', 'MANUAL_ECO'], 'mode': 'OFF', 'heatCelsius': 4.4444427, 'coolCelsius': 24.444443}, 'sdm.devices.traits.ThermostatTemperatureSetpoint': {'coolCelsius': 25.997345}, 'name': 'enterprises/<project id>/devices/<device_id>'}
  2025-11-08 09:17:14.406 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Sending streaming pull request (acking 1 messages)
  ```
  {% endraw %}
  {% enddetails %}

  4. 订阅拉取请求是长时间运行的，并且每隔几分钟会重新连接一次。这是正常现象，您会看到类似 `API error in streaming pull` 然后是 `Event stream connection established` 的调试消息。[拉取订阅工作流文档](https://cloud.google.com/pubsub/docs/pull#pull-workflow)更详细地描述了其工作原理。以下调试日志表明订阅连接工作正常。

  {% details "Example debug log: Event stream connection established" %}
  {% raw %}
  ```text
  2025-11-08 09:19:50.827 DEBUG (MainThread) [google_nest_sdm.subscriber_client] API error in streaming pull: 503 The service was unable to fulfill your request. Please try again. [code=8a75]
  2025-11-08 09:19:50.828 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Disconnected from event stream: API error when streaming iterator: 503 The service was unable to fulfill your request. Please try again. [code=8a75]
  2025-11-08 09:19:50.830 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Reconnecting stream in 10.0 seconds
  ...
  2025-11-08 09:20:00.837 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Sending streaming pull request for projects/<your cloud project>/subscriptions/home-assistant-prod
  ...
  2025-11-08 09:20:01.004 DEBUG (MainThread) [google_nest_sdm.streaming_manager] Event stream connection established
  2025-11-08 09:20:01.004 DEBUG (MainThread) [google_nest_sdm.subscriber_client] Starting streaming iterator
  ```
  {% endraw %}
  {% enddetails %}

  5. 确认调试日志中 `Sending streaming pull request` 消息里的订阅 ID 与上文在云控制台中验证的订阅 ID 相匹配。如果不匹配，请按照集成配置说明解决此问题。

- 在报告 Nest 集成的问题时，请包含诸如设备发布的消息以及调试日志中的详细信息。

## 移除集成
此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

删除集成后，您可能还希望移除在设置过程中添加到 Google 账户中的未使用信息。有关如何查找 OAuth 凭据和 Device Access 项目的配置位置，请参阅集成配置说明。
