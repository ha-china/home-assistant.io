---
title: "全球最私密的语音助手"
related:
  - docs: /voice_control/voice_remote_cloud_assistant/
    title: 使用 Home Assistant Link 创建助手
  - docs: /voice_control/voice_remote_local_assistant/
    title: 创建本地助手
  - docs: /voice_control/assist_create_open_ai_personality/
    title: 使用 AI 创建助手个性
  - url: https://www.amazon.com/dp/B06XW1BQHC
    title: Grandstream HT801
  - url: https://www.nabucasa.com
    title: Home Assistant Link
---

本教程将指导您把旧的有线电话变成全球最私密的语音助手。拿起电话即可与您的智能家居对话，发出指令并获得响应。

<lite-youtube videoid="0YJzLIMrnGk" videotitle="Using an analog phone to control Home Assistant"></lite-youtube>

## 所需材料

- Home Assistant 2023.5 或更高版本，通过 Home Assistant Operating System 安装。如果您尚未安装 Home Assistant，请参阅[安装页面](/home-assistant/installation/)获取说明。
- 一部带 RJ11 插口的[模拟电话](#about-the-analog-phone)
- 一个模拟电话适配器
  [Grandstream HT801](https://www.amazon.com/dp/B06XW1BQHC)
  - 附带 5&nbsp;V 电源适配器和一根以太网线
- 用于连接电话和 Grandstream 的 RJ11 电话线
- 一个助手，例如使用 [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的[本地助手](/home-assistant/voice_control/voice_remote_local_assistant/)

## 设置 Grandstream

1. 将电话的 RJ11 线连接到 Grandstream 上的绿色插口。
   ![Grandstream HT801 ports](/home-assistant/images/assist/grandstream-ht801-interfaces.png)
2. 将 Grandstream 连接到您的网络：
   - 将以太网线插入蓝色插口，并连接到您的路由器。
3. 启动 Grandstream。
   - 连接电源。
   - Grandstream 启动后，电源和以太网的两个 LED 指示灯会常亮蓝色。电话 LED 指示灯不会亮起。
4. 查明 Grandstream 的 IP 地址。
   - 如果您的电话有星号 * 键，您可以让电话告诉您它的 IP 地址：
      - 按 ***（连按三次星号键），然后等待听到 *Enter the menu option*。
      - 按 02，电话将播报它的 IP 地址。
   - 如果您的电话没有星号 * 键，请登录路由器查找 IP 地址。
5. 在浏览器窗口中输入该 IP 地址，登录 Grandstream 的 *Device Configuration* 软件。
   - 默认凭据为：
     - **用户名**：`admin`
     - **密码**：`admin`  
   ![Login to Grandstream](/home-assistant/images/assist/grandstream_login.png)
6. 打开 **FXS Port** 标签页，在 **Offhook Auto-Dial** 字段中，按以下格式输入 Home Assistant 的 IP 地址：
   - \*47192\*168\*1\*100\*5060
   ![Define IP for autodial](/home-assistant/images/assist/grandstream_autodial.png)
   - 注意：请将 192\*168\*1\*100\* 替换为您的 Home Assistant 实例的 IP 地址。
   - 在页面底部，选择 **Apply**。
   ![Define IP for autodial](/home-assistant/images/assist/grandstream_apply.png)
   - *Offhook Auto-Dial* 的意思是，当您拿起电话时，它会直接呼叫 Home Assistant，无需拨号。

## 在 Home Assistant 中设置电话

1. 在 Home Assistant 中，前往 {% my config_flow_start domain="voip" title="**Settings** > **Devices & services** > **Add integration**" %} 并添加 **Voice over IP** 集成。
    ![Voice over IP integration](/home-assistant/images/assist/voip_install.png)
2. 看到该集成后，拿起电话。
   - 您现在应该听到消息 *This is your smart home speaking. Your phone is connected, but you must configure it within Home Assistant.*
   - 该集成现在应包含一个设备和若干实体。
    ![Voice over IP integration with device and entities](/home-assistant/images/assist/voip_device_available.png)
   - 没有听到语音？请尝试这些[故障排除步骤](/home-assistant/voice_control/worlds-most-private-voice-assistant/#troubleshoot-grandstream)。
3. 允许呼叫。
   - 默认情况下，来自新设备的呼叫会被阻止，因为语音指令可能被用于控制敏感设备，例如门锁和车库门。
   - 在 **Voice over IP** 集成中，选择 **device** 链接。
   - 要允许这部电话控制您的智能家居，请在 **Configuration** 下启用 **Allow calls**。
4. 恭喜！您已设置好模拟电话与 Home Assistant 配合使用。现在拿起电话控制您的设备吧。
   - 说一个[受支持的语音指令](/home-assistant/voice_control/builtin_sentences/)。例如，*Turn off the light in the kitchen*。
   - 您也可以提问，例如：
     - *Is the front door locked?*
     - *Which lights are on in the living room?*
   - 请确保使用您在 Home Assistant 中定义的区域名称。如果您有一个名为 *bathroom* 的房间，那么短语 *Turn on the lights in the bath* 将不起作用。
   - 您的指令不受支持？[添加您自己的指令](/home-assistant/integrations/conversation/)。

## 使用 OpenAI 集成为您的语音助手赋予个性

<lite-youtube videoid="eLx8_NAqptk" videotitle="Give your voice assistant personality using the OpenAI integration"></lite-youtube>

要重现此示例，请按照以下步骤操作：

注意：此过程需要一个 OpenAI 账户。仅运行该示例的话，免费试用选项就足够了，无需提供您的信用卡信息。

1. [创建一个 Mario 个性](/home-assistant/voice_control/assist_create_open_ai_personality/)。
2. 在 **Voice over IP** 集成的 **Configuration** 下，选择您刚创建的 Mario 助手。
3. 就这样！拿起电话向 Mario 提问吧。
4. 您可以用其他 OpenAI 个性重复此操作。您可以根据需要添加任意多个 OpenAI Conversation 集成。
   - 要添加新个性，您需要创建一个新的 API 密钥。然后，使用该 API 密钥添加一个新的 OpenAI Conversation 集成。

## Grandstream 故障排除

### 测试呼叫不起作用

如果您无法呼叫 Home Assistant，请在 Grandstream 设备的网页界面中确认以下设置。

1. 在 **FXS Port** 标签页上，检查 **Preferred Vocoder** 列表。
   - 确保其中一个选项选择了 **OPUS**：
   ![Vocoder OPUS option](/home-assistant/images/assist/grandstream_vocoder.png)
2. 在 **OPUS Payload type** 下，确保值为 `123`。这是默认选项。
   ![Vocoder OPUS payload type](/home-assistant/images/assist/grandstream_opus_payload.png)
3. 在页面底部，选择 **Apply**。
4. 再次拿起电话，检查是否能听到语音。

### Voice over IP 集成不再工作

**症状**
您之前可以通过电话控制 Home Assistant，但现在不起作用了。拿起电话时没有播放任何声音。
[调试信息](/home-assistant/voice_control/troubleshooting/#viewing-debug-information)显示没有任何运行记录。

**可能的解决方法**

1. 登录 Grandstream 的 *Device Configuration* 软件。
2. 在 **Status** 页面上，检查拿起电话后 **Hook** 状态是否从 **On Hook** 变为 **In Use**。
   ![Check the Grandstream status](/home-assistant/images/assist/grandstream-troubleshoot-10.png)
   - 该软件响应较慢。请刷新页面并等待一段时间，然后再挂断电话。
3. 如果状态没有变化，请重启 Grandstream 并再次尝试呼叫 Home Assistant。

## 其他故障排除步骤

仍然无法按预期工作？

- 查看 [Assist 的常规故障排除部分](/home-assistant/voice_control/troubleshooting)。

## 关于模拟电话

您可以使用任何带 RJ11 插口的模拟有线电话。

视频中 TheFes 展示的电话是一部 *Heemaf type 1955*，当时由荷兰电话公司 PTT 使用。

本教程制作过程中使用的电话是 1953 年的 [Autophon AG 出品的 *Tischstation Mod.29 HF-TR*](https://www.radiomuseum.org/r/autophon_tischstation_mod29_hf_tr.html)。
![Analog phone Tischstation Mod.29 by Autophon AG](/home-assistant/images/assist/autophon-mod-29.jpg)
