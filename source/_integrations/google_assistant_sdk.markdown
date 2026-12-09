---
description: 关于如何在 Home Assistant 中使用 Google Assistant SDK 的说明。
ha_release: 2023.1
ha_domain: google_assistant_sdk
api: Google Assistant API
api_link: https://console.cloud.google.com/apis/library/embeddedassistant.googleapis.com
---

**Google Assistant SDK** {% term integration %} 集成允许 Home Assistant 与 Google Assistant 交互。如果您想使用 Google Assistant（例如，通过手机或 Google Home 设备）来控制由 Home Assistant 管理的设备，那么您需要的是 [Google Home](/home-assistant/integrations/google_assistant) 集成。

此集成允许：

- 向 Google Assistant 发送文本命令，以控制 Google Assistant 支持但 Home Assistant 不支持的设备。例如：
  - 开始扫地
  - 在客厅电视上播放前门画面
  - 关闭厨房电视
  - 在卧室音箱上播放雨声
- 向 Google Assistant 音箱和显示屏广播消息，而不会中断音乐/视频播放。例如：
  - 咖啡好了
  - 有人在前门
  - 主卧检测到烟雾
  - 主卫检测到漏水
- 在任何媒体播放器上播放 Google Assistant 对任意查询的语音回复。例如：
  - 讲个笑话
  - 念一下 ABC
  - 唱首生日快乐歌
  - 大象怎么叫？
- 通过 [conversation](/home-assistant/integrations/conversation/) 集成，以文本或语音方式与 Google Assistant 对话。

<lite-youtube videoid="a-Is8GtLJCs" videotitle="Controlling Google Home With Home Assistant!" posterquality="maxresdefault"></lite-youtube>

## 前提条件

您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。
这些凭据与 [Nest](/home-assistant/integrations/nest)、[Google Sheets](/home-assistant/integrations/google_sheets)、[YouTube](/home-assistant/integrations/youtube) 和 [Google Mail](/home-assistant/integrations/google_mail) 所需的凭据相同。

{% include integrations/google_client_secret.md %}

{% include integrations/config_flow.md %}

接下来，集成设置会指导您输入[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials/)（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Assistant API。

{% details "授权步骤" %}

1. 继续执行选择要授权账户的步骤。

2. 如果您的 Google 账户设置的语言不受 SDK 支持——可以通过 Google 认证界面以该语言本地化显示来发现——授权将会失败且没有明确的错误提示。在错误页面底部将语言更改为 SDK [支持](https://developers.google.com/assistant/sdk/reference/rpc/languages)的语言，即可继续进入 Home Assistant 的链接页面。

{% note %}
您可能会收到一条消息，告知您该应用尚未通过验证，您需要确认后才能继续。
{% endnote %}

3. 现在，您可以看到授权 Home Assistant 访问的详细内容，底部有两个选项。选择**继续**。

4. 页面此时会显示_是否将账户链接到 Home Assistant？_，并注明_您的实例 URL_。如果不正确，请参阅 [My Home Assistant](/home-assistant/integrations/my)。如果一切正常，请选择**链接账户**。

5. 您可以关闭窗口，返回 Home Assistant，此时您应该会看到来自 Home Assistant 的_成功！_消息。

{% enddetails %}

## 启用个人结果（面向高级用户）

本指南向您展示如何启用个人命令，例如“提醒我明天晚上 9 点倒垃圾”。

本指南仅适用于高级用户。它需要创建桌面应用的 OAuth 客户端 ID、在台式机或笔记本电脑上运行 Python 程序、将生成的凭据复制到您的 Home Assistant 配置文件中，并且很可能需要运行 Android 模拟器。

 ### 前提条件
 
- 已成功安装 Google Assistant 集成。

{% details "创建凭据" %}

1. 前往 [Google Cloud 控制台 > 凭据](https://console.cloud.google.com/apis/credentials)。
2. 从左上角的下拉菜单中选择您之前创建的项目。
3. 选择**创建凭据**（位于屏幕顶部），然后选择 **OAuth 客户端 ID**。
4. 将应用类型设置为**桌面应用**，并为这组凭据命名（例如“Home Assistant Desktop Credentials”）。
5. 选择**创建**。
6. 在 OAuth 客户端创建完成的界面中，选择**下载 JSON**。
7. 将下载的文件重命名为 `client_secret.json`。
8. 在您的 Windows、Linux 或 Mac 电脑上，如果尚未安装 Python，请先下载安装。
9. 打开终端（在 Windows 上，选择**开始**，然后输入 `cmd`）。
10. 在终端中，运行以下命令（最好在 Python 虚拟环境中）：
11. `python -m pip install --upgrade google-auth-oauthlib[tool]`
  - 在 Windows 下：`google-oauthlib-tool --scope https://www.googleapis.com/auth/assistant-sdk-prototype --scope https://www.googleapis.com/auth/gcm --save --client-secrets %userprofile%\Downloads\client_secret.json`
  - 在 Linux 下：`google-oauthlib-tool --scope https://www.googleapis.com/auth/assistant-sdk-prototype --scope https://www.googleapis.com/auth/gcm --save --client-secrets ~/Downloads/client_secret.json`
  - **结果**：将打开一个浏览器窗口，要求您选择账户以继续访问您之前创建的云项目。
12. 选择正确的账户后，勾选两个复选框：
  - **使用您的 Google Assistant：广泛访问您的 Google 账户**
  - **向您的 Android 设备发送信息**
13. 选择**继续**。
  - **结果**：如果一切成功，浏览器中会显示**身份验证流程已完成。您可以关闭此窗口**的消息。
  - 在终端中，您将看到凭据保存的路径。例如：`credentials saved: C:\Users\user\AppData\Roaming\google-oauthlib-tool\credentials.json`
14. 在文本编辑器中打开 `credentials.json`。保持其打开状态，因为您需要从中复制多个值。
15. 在 Home Assistant 的文件编辑器中，打开 `/homeassistant/.storage/application_credentials`。
  - 找到 `google_assistant_sdk` 的条目，并将 `client_id` 和 `client_secret` 修改为与 `credentials.json` 中的一致。
  - 保存文件。
16. 打开 `/homeassistant/.storage/core.config_entries`。
  - 找到 `google_assistant_sdk` 的条目，并将 `refresh_token` 修改为与 `credentials.json` 中的一致。
  - 保存文件。
17. 重启 Home Assistant。

{% enddetails %}

{% details "启用个人结果" %}

1. 前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}，发出一个需要个人结果的查询，例如调用 `google_assistant_sdk.send_text_command` 并设置 `command: "what is my name"`。
2. 在您的手机上，您应该会收到一条通知：**允许个人回答** **允许 Google Assistant 回答您关于日历、行程等的问题**。
3. 请勿点击**允许**（在您输入设备名称之前它不会生效）。相反，请点击通知文本。
4. 如果应用没有打开，您需要在运行 Android 12 的设备上重试。如果您没有这样的设备，可以使用 Android 模拟器。
5. 点击**设备名称**，输入任意设备名称（例如 Home Assistant），然后点击**确定**。
6. 只有在设备名称非空之后，才启用**个人结果**旁边的复选框。

{% enddetails %}

## 故障排除

如果您的凭据出现错误，可以在[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials/)用户界面中删除它们。

如果命令不起作用，请尝试删除多余的词语，例如“the”。例如，使用“play rain sounds on bedroom speaker”而不是“play rain sounds on the bedroom speaker”。

如果针对特定设备的命令（例如将摄像头画面投屏到 Google TV）失败，您可能需要在该设备本身上启用“个人结果”。例如，在 Google TV 或 Chromecast with Google TV 上，此设置可能位于 `Settings > Privacy > Google Assistant > Personal Results` 下。除了在 Google Home 应用中启用之外，可能还需要在此处启用。

如果广播不起作用，请确保：音箱未处于勿扰模式，并且 Home Assistant 服务器与音箱处于同一网络中。

检查集成是否正常工作的最简单方法是查看 [My Google Activity](https://myactivity.google.com/myactivity) 中发出的命令及其响应。

## 限制/已知问题

- **Google Assistant SDK API 不再返回文本响应。**所有响应现在都以音频形式提供。如果您未提供 `media_player` 实体（entity），您将不会收到来自集成的任何反馈。
- 不支持多个 Google 账户。
- 如果您在 [My Google Activity](https://myactivity.google.com/myactivity) 中看到了发出的命令，说明集成工作正常。如果命令没有产生预期结果，请不要在 Home Assistant Core 项目或[底层库](https://github.com/tronikos/gassist_text)中提交 issue。您应该直接向 Google [报告问题](https://github.com/googlesamples/assistant-sdk-python/issues)。已知的 Google Assistant API 问题示例：
  - 媒体播放命令（播放新闻、播放播客、播放白噪音或播放雨声除外）不起作用。
  - 例程（Routines）不起作用。
  - 使用 `assistant.event.OkGoogle` 作为启动器的 Google Assistant 自动化（automation）无法被触发。
  - 向特定房间广播对于非英语语言通常不起作用。
  - 需要通过声纹匹配验证您身份的命令不起作用。

## 配置

在配置页面上，您可以设置与 Google Assistant 交互的语言代码。如果未配置，集成将根据 Home Assistant 配置的语言和国家/地区自动选择一种。支持的语言列表见[此处](https://developers.google.com/assistant/sdk/reference/rpc/languages)。

{% include integrations/actions.md %}

## 广播消息

`notify.google_assistant_sdk` 动作（action）允许您向 Google Assistant 音箱和显示屏广播消息，而不会中断音乐/视频播放。

| 数据属性 | 可选 | 描述 | 示例 |
| ---------------------- | -------- | --------------------------- | ---------------------------- |
| `message`              | 否       | 要广播的消息。       | someone is at the front door |
| `target`               | 是      | 房间（在 Google Assistant 中） | bedroom                      |

向所有音箱广播的示例：

```yaml
action: notify.google_assistant_sdk
data:
  message: time for dinner
```

向所选房间中的音箱广播的示例：

```yaml
action: notify.google_assistant_sdk
data:
  message: time for dinner
  target:
    - bedroom
    - basement
```

## 对话代理

您可以添加一个对话代理（conversation agent）设置为“Google Assistant SDK”的助手。
请参阅[此处](/home-assistant/voice_control/voice_remote_local_assistant/)的设置助手部分。
然后，您可以通过点击仪表盘右上角的 Assist 图标与 Google Assistant 对话：

![Screenshot Conversation](/home-assistant/images/integrations/google_assistant_sdk/conversation.png)

或者通过调用 `conversation.process` 动作。

注意：由于 Google Assistant API 中的一个缺陷，并非所有响应都包含文本，尤其是家居控制命令，例如打开灯。这些将显示为 `<empty response>`。对于这些情况，Google Assistant 以 HTML 格式响应，而 Home Assistant 集成[不允许](https://github.com/home-assistant/architecture/blob/master/adr/0004-webscraping.md)解析 HTML。


## 移除集成

{% include integrations/remove_device_service.md %}

如果您保留了应用凭据，之后想使用不同的 OAuth 客户端 ID 和客户端密钥，请在再次添加集成之前删除这些应用凭据。相关步骤请参阅[删除应用凭据](/home-assistant/integrations/application_credentials/#deleting-application-credentials)。
