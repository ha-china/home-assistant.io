---
title: "通过 Assist 获取每日摘要"
related:
  - docs: /voice_control/voice_remote_local_assistant/
    title: 本地助手管道
  - docs: /integrations/local_calendar/
    title: 本地日历
  - docs: /integrations/telegram_bot/#notifiers
    title: Telegram 通知
  - docs: /voice_control/assist_create_open_ai_personality/
    title: Telegram 通知
  - url: https://www.nabucasa.com
    title: Home Assistant Link
---

在本教程中，我们将创建一个自动化，让 Assist 每天向您发送一份摘要。Assist 会告诉您今天的天气和日历日程。它还会将摘要发送到您的即时通讯软件。

<p class='img'>
<img class='no-shadow' src='/home-assistant/images/assist/assist-daily-summary.png' alt='每日摘要通知'>每日摘要通知 - 使用中性语气
</p>

我们将使用 OpenAI，这需要一个 OpenAI 账户。对于本教程中的操作，免费试用选项就足够了，无需留下您的信用卡信息。

## 前提条件

本教程假设您已经完成了一些设置：

- [Home Assistant Link](https://www.nabucasa.com) 或手动配置的[本地助手管道](/home-assistant/voice_control/voice_remote_local_assistant/)。

本教程使用了**本地日历**、**Meteorologisk institutt** 和 **Telegram** 集成。尚未使用其他通知或日历类别的集成进行测试。

### 添加日历

如果您已经在使用日历，请跳过此步骤。

1. 前往[集成页面](/home-assistant/integrations/)，选择日历 **Calendar** 筛选器。
2. 选择您喜欢的日历，并按照文档中的说明进行安装。
3. 如果您只想跟随本教程操作，请安装[本地日历](/home-assistant/integrations/local_calendar/)集成。
   - 当提示输入名称时，将其命名为 `Local calendar`。
   - 在左侧导航栏中，您现在应该能看到日历的新条目。打开它。
    
     ![Calendar](/home-assistant/images/assist/calendar_01.png)
   - 为今天和接下来几天添加一些日程。

### 添加天气集成

如果您已经在使用天气集成，请跳过此步骤。

1. 前往[集成页面](/home-assistant/integrations/)，选择 **Weather** 筛选器。
2. 选择您喜欢的日历，并按照文档中的说明进行安装。
3. 如果不确定，请选择 **Meteorologisk institutt** 并添加该集成。
   - 当提示时，输入您家的纬度和经度。
   - 这些坐标使集成能够显示您所在位置的天气预报。

### 将 Home Assistant 连接到即时通讯服务

如果您已经在使用通知集成，请跳过此步骤。

1. 前往[集成页面](/home-assistant/integrations/)，选择 **Notifications** 筛选器。
2. 选择您喜欢的即时通讯服务，并按照文档中的说明进行安装。
3. 如果不确定，请选择 **Telegram bot** 并添加该集成。
4. 如果还没有安装，请在手机上安装 Telegram。
5. 要开始在 Home Assistant 上使用 Telegram，请逐步设置 [Telegram bot](/home-assistant/integrations/telegram_bot/#prerequisites)，并添加您想要接收摘要的聊天 ID。
6. 您现在拥有了一个可用的 **Notification** 集成。Home Assistant 现在可以向您发送消息了。

### 创建 OpenAI 语音助手个性

OpenAI 个性为消息增添了特别的风格。
使用 OpenAI 需要一个 OpenAI 账户。对于本教程，免费试用选项就足够了，无需留下您的信用卡信息。

- [创建一个 Mario 个性](/home-assistant/voice_control/assist_create_open_ai_personality/)。

### 从蓝图创建自动化

我们使用一个蓝图（由 [@allenporter] 提供），它会轮询日历日程并收集天气信息，然后让 ChatGPT 对其进行总结，并将结果发送到您的手机。

1. 要导入蓝图，请选择下面的按钮：
   
   {% blueprint_example blueprint="conversation/notify_agent_agenda.yaml" %}

2. 选择 **Preview**，然后选择 **Import blueprint**。
3. 从列表中选择蓝图 **Conversation agent agenda notification**。
4. 为每个类别输入相应的值。
   ![Add prompt for Mario personality](/home-assistant/images/assist/blueprint_daily_summary_notification_01.png)
   - 在 **Notify entity** 下，选择您之前设置的聊天的通知实体（entity）。例如 `notify.telegram_bot_chat`。
   - 如果您的通知集成提供的是通知动作（action）而不是通知实体，请将 **Notify entity** 留空。在 **Notify service name** 下，输入该动作以代替默认值。例如 `notify.mobile_app_pixel`。
   - **保存**您的更改。
   - 在对话框中，为您的新自动化输入一个名称。例如，`Daily summary by Mario`。
5. 要查看该自动化，请前往 {% my automations title="**Settings** > **Automations & Scenes**" %}。
6. 要测试该自动化，请选择自动化上的三个点，然后选择 **Run**。
   - 您现在应该在即时通讯应用中收到来自 Assist 的通知。

[@allenporter]: https://github.com/allenporter
