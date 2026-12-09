---
description: 有关如何在 Home Assistant 中设置 Google Translate 文本转语音的说明。
ha_release: 0.35
ha_domain: google_translate
---

**Google Translate 文本转语音**（text-to-speech）{% term integration %} 使用非官方的 [Google Translate 文本转语音引擎](https://translate.google.com/) 以自然的声音朗读文本。尽管名称如此，该集成只执行文本转语音，并不会翻译您发送给它的消息。

{% include integrations/config_flow.md %}

During onboarding, Home Assistant sets up this integration for you, with English (`en`) and the `com` top-level domain.
To add another language or dialect, [add another service](/home-assistant/common-tasks/general/integrations/#adding-another-instance-of-an-integration).
You can add one service for each combination of language and top-level domain.

{% details "Supported languages" %}

支持 Google Translate 中启用了“朗读”功能的所有语言。当前支持的语言列表如下：
  
| 语言代码 | 语言                          |
| ------------- | ----------------------------- |
| af            | 南非荷兰语                     |
| am            | 阿姆哈拉语                     |
| ar            | 阿拉伯语                       |
| bg            | 保加利亚语                     |
| bn            | 孟加拉语                       |
| bs            | 波斯尼亚语                     |
| ca            | 加泰罗尼亚语                   |
| cs            | 捷克语                         |
| cy            | 威尔士语                       |
| da            | 丹麦语                         |
| de            | 德语                           |
| el            | 希腊语                         |
| en            | 英语                           |
| es            | 西班牙语                       |
| et            | 爱沙尼亚语                     |
| eu            | 巴斯克语                       |
| fi            | 芬兰语                         |
| fil           | 菲律宾语（他加禄语）           |
| fr            | 法语                           |
| gl            | 加利西亚语                     |
| gu            | 古吉拉特语                     |
| ha            | 豪萨语                         |
| hi            | 印地语                         |
| hr            | 克罗地亚语                     |
| hu            | 匈牙利语                       |
| id            | 印度尼西亚语                   |
| is            | 冰岛语                         |
| it            | 意大利语                       |
| iw            | 希伯来语                       |
| ja            | 日语                           |
| jw            | 爪哇语                         |
| km            | 高棉语                         |
| kn            | 卡纳达语                       |
| ko            | 韩语                           |
| la            | 拉丁语                         |
| lt            | 立陶宛语                       |
| lv            | 拉脱维亚语                     |
| ml            | 马拉雅拉姆语                   |
| mr            | 马拉地语                       |
| ms            | 马来语                         |
| my            | 缅甸语                         |
| ne            | 尼泊尔语                       |
| nl            | 荷兰语                         |
| no            | 挪威语                         |
| pa            | 旁遮普语                       |
| pl            | 波兰语                         |
| pt            | 葡萄牙语（葡萄牙、巴西）       |
| ro            | 罗马尼亚语                     |
| ru            | 俄语                           |
| si            | 僧伽罗语                       |
| sk            | 斯洛伐克语                     |
| sq            | 阿尔巴尼亚语                   |
| sr            | 塞尔维亚语                     |
| su            | 巽他语                         |
| sv            | 瑞典语                         |
| sw            | 斯瓦希里语                     |
| ta            | 泰米尔语                       |
| te            | 泰卢固语                       |
| th            | 泰语                           |
| tl            | 他加禄语（菲律宾语）           |
| tr            | 土耳其语                       |
| uk            | 乌克兰语                       |
| ur            | 乌尔都语                       |
| vi            | 越南语                         |

{% enddetails %}

请查看[支持的 TLD 完整列表](https://www.google.com/supported_domains)以了解允许的 TLD 值。当多个方言属于同一个两位语言代码时（例如 _US_、_UK_ 或 _AU_），可以使用它来强制指定方言。

您还可以使用受支持的 BCP 47 标签或 2-2 位数字格式来指定您支持的方言（`en-gb` 或 `en-us`）。当前已实现的映射如下：

| 方言 | 语言 | TLD    |
| ------- | -------- | ------ |
| en-us   | en       | com    |
| en-gb   | en       | co.uk  |
| en-uk   | en       | co.uk  |
| en-au   | en       | com.au |
| en-ca   | en       | ca     |
| en-in   | en       | co.in  |
| en-ie   | en       | ie     |
| en-za   | en       | co.za  |
| fr-ca   | fr       | ca     |
| fr-fr   | fr       | fr     |
| pt-br   | pt       | com.br |
| pt-pt   | pt       | pt     |
| es-es   | es       | es     |
| es-us   | es       | com    |

## 在自动化中使用 Google Translate 文本转语音

To play a message with Google Translate text-to-speech from an automation or a script, use the [**Speak**](/home-assistant/actions/tts.speak/) action and select your Google Translate text-to-speech entity as the target. The entity is named for the language and top-level domain you created it with, for example `tts.google_translate_en_com`. If you set up Google Translate text-to-speech before Home Assistant 2024.9, the entity ID is `tts.google_en_com`.

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下，选择您的 Google Translate 文本转语音实体。
6. 在该目标显示的动作中，选择 **Speak**。
7. 选择媒体播放器，输入消息，并设置其他选项。
8. 选择 **Save**。

您可以使用 `language` 为特定消息设置语言。您可以使用 `options.tld` 设置 Google Translate 顶级域名，例如英国英语使用 `co.uk`。

如果您在 {% term "configuration.yaml" %} 中设置了旧版 `google_translate` 文本转语音平台，请改用 [**Say a TTS message**](/home-assistant/actions/tts.say/) 动作。除非您在平台配置中设置了自定义 `service_name`，否则旧版动作将注册为 `tts.google_translate_say`。

有关在 Home Assistant 中使用文本转语音的更多信息以及所有可用选项的详细说明，请参阅 [TTS 文档](/home-assistant/integrations/tts/)。
