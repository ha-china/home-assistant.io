---
title: "Assist 故障排除"
---

本页面帮助您找出 {% term Assist %} 为什么没有按预期工作，以及如何修复。请从调试信息或句子测试开始。它们会显示 Assist 听到了什么、如何理解您的句子，以及它做了什么。然后查看[常见问题](#common-problems)。

## 查看调试信息

调试信息显示某个 {% term assistant %}（助手）的每次近期运行。对于每次运行，您可以看到助手听到了什么、如何理解该句子、它针对了哪些实体，以及它是如何响应的。

1. 前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}。
2. 在您的助手旁边，选择三个点 {% icon "mdi:dots-vertical" %}，然后选择 **Debug**。
3. 在页面顶部，选择您感兴趣的运行。
   - 列表显示每次运行的日期和时间。要逐个查看运行，请选择 **Older run** {% icon "mdi:ray-end-arrow" %} 或 **Newer run** {% icon "mdi:ray-start-arrow" %}。
   - 结果：页面显示该运行的每个阶段，例如语音转文字、自然语言处理和文字转语音。

   ![Screenshot of a debug run with the speech-to-text stage](/home-assistant/images/assist/assistant-debug-02.png)

如果页面显示 **No runs found**，说明助手没有收到任何内容。请检查您的设备或 Assist 对话框是否使用了这个助手。

## 不运行的情况下测试句子

要了解 Assist 是否理解某个句子，请使用句子解析器。它显示内置对话代理（conversation agent）如何理解该句子，但不会运行该命令。您的设备不会发生变化。

句子解析器只测试内置的 **Home Assistant** 对话代理。如果您的助手使用其他 {% term "conversation agent" %}，请改为[使用您的助手测试句子](#testing-a-sentence-with-an-assistant)。

1. 前往 {% my tools_assist title="**Settings** > **Tools** > **Assist**" %}。
2. 在 **Language** 下，选择句子的语言。
3. 在 **Sentences** 下，输入您要测试的句子。
   - 要一次测试多个句子，请每个句子单独占一行。
4. 选择 **Parse sentences**。
   - 结果：对于每个句子，您会看到最匹配它的意图（intent）、它针对的实体，以及其中哪些匹配了。
   - 如果结果显示 **No intent matched**，说明 Assist 不理解这个句子。
   - 如果结果显示 `match: false`，说明 Assist 识别出了命令类型，但没有识别整个句子。`unmatched_slots` 显示它没有识别的部分。例如，一个不存在的区域名称。

   ![Screenshot of the sentence parser with a result](/home-assistant/images/assist/assistant-debug-06.png)

## 使用助手测试句子

要使用特定助手及其对话代理测试句子，请从调试视图运行它。与句子解析器不同，这会运行该命令。例如，如果您测试“打开厨房的灯”，厨房的灯就会打开。

1. [打开您的助手的调试信息](#viewing-debug-information)。
2. 在右上角，选择 **Start debug run** {% icon "mdi:microphone-message" %}。

   ![Screenshot of the debug page with the Start debug run button](/home-assistant/images/assist/assistant-debug-04.png)

3. 选择您要测试的助手。
4. 选择 **Run text pipeline**。

   ![Screenshot of the Run text pipeline button](/home-assistant/images/assist/assistant-debug-pipeline-01.png)

5. 在 **Input text** 下，输入您要测试的句子，然后选择 **Run**。
6. 检查结果。
   - 结果：您会看到该运行的每个阶段，包括助手的响应。
   - 要继续对话，请在 **Response** 下输入您的回复，然后选择 **Send**。

   ![Screenshot of the result of a text pipeline run](/home-assistant/images/assist/assistant-debug-pipeline-03.png)

如果句子不起作用，请尝试以下方法：

- 尝试该句子的变体。例如，如果“关闭灯”不起作用，请尝试“关闭厨房的灯”。
- 如果您的助手使用内置的 **Home Assistant** 对话代理，请检查该句子是否[受内置句子支持](/home-assistant/voice_control/builtin_sentences/)。
- 使用与 Home Assistant 中定义完全一致的实体和区域名称。例如，如果您的区域名为“Bathroom”，那么句子“打开浴室的灯”就不会起作用。要使用其他名称，请[添加别名](/home-assistant/voice_control/aliases/)。

## 常见问题

{% details "There are no assistants under Settings > Voice assistants" %}

### 症状：Settings > Voice assistants 下没有助手

在 {% my voice_assistants title="**Settings** > **Voice assistants**" %} 下，您看不到任何助手。或者整个 **Assist** 部分都不见了。

#### 描述

助手来自 [Assist pipeline](/home-assistant/integrations/assist_pipeline/) 集成。它是 Home Assistant 默认配置的一部分。如果您从 {% term "`configuration.yaml`" %} 文件中移除了 `default_config:`，Home Assistant 就不会加载它。

#### 解决方法

将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中，然后重启 Home Assistant：

```yaml
# Example configuration.yaml entry
assist_pipeline:
```

{% enddetails %}

{% details "A text-to-speech or speech-to-text service is missing from the assistant settings" %}

### 症状：缺少文字转语音或语音转文字服务

在您的助手设置中，文字转语音或语音转文字服务不在选项列表中。例如，缺少 Home Assistant Link。

#### 描述

Home Assistant 不会将已禁用的实体列为选项。每个服务都有一个 `tts` 或 `stt` 实体。例如，Home Assistant Link 拥有 `tts.home_assistant_link` 和 `stt.home_assistant_link`。如果您在它更名之前设置了 Home Assistant Link，则实体为 `tts.home_assistant_cloud` 和 `stt.home_assistant_cloud`。

#### 解决方法

1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。
2. 在 **Filters** 中，在 **Status** 下选择 **Disabled**。
3. 查找该服务的 `tts` 或 `stt` 实体。如果它在那里，请[启用它](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

{% enddetails %}

{% details "Assist doesn't understand my question about the weather" %}

### 症状：Assist 不理解我关于天气的问题

您向 Assist 询问天气，但它不理解您，或者回答了错误地点的天气。同样的检查也适用于其他实体。

#### 描述

Assist 只能回答已暴露给它的天气实体。它通过实体的确切名称或别名来识别它们。

#### 解决方法

1. 确保您拥有一个[天气集成](/home-assistant/integrations/#weather)。
   - 默认情况下，Home Assistant 会设置 [Met.no](/home-assistant/integrations/met/) 集成。
2. 确保您拥有针对您所关注位置的天气实体。
   - 例如，如果您关注柏林的天气，请为柏林添加一个实体。

   ![Screenshot of the Met.no setup with a location](/home-assistant/images/assist/metno_weather_entity.png)

3. 确保该天气实体已暴露给 Assist。
   - 有关步骤，请参阅[向语音助手暴露实体](/home-assistant/voice_control/voice_remote_expose_devices/)。
4. 与 Assist 对话时使用实体的确切名称。
   - 要查看名称，请检查 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 下的列表。
   - 例如，如果实体名为“Forecast Berlin”，请说“What is the weather like in Forecast Berlin”。Assist 无法识别“What is the weather like in Berlin”。
   - 要改用“Berlin”，请将其添加为实体的别名。有关步骤，请参阅[添加实体的别名](/home-assistant/voice_control/aliases/#adding-an-alias-of-an-entity)。

如果您有多个天气实体，并且在询问“What is the weather”时没有指定名称，Assist 会用其中一个来回答。您无法选择是哪一个。

{% enddetails %}

{% details "Assist often doesn't understand what I say" %}

### 症状：Assist 经常不理解我说的话

当您与 {% term "voice satellite" %}（语音卫星）对话时，Assist 经常听错您的话。在调试信息中，语音转文字下的文本不是您所说的内容。

#### 描述

语音转文字只能理解麦克风拾取到的内容。背景噪音或音量过低可能会使您的声音难以识别。

#### 解决方法

1. 检查语音转文字理解了什么。
   - [打开助手的调试信息](#viewing-debug-information)，并选择该次运行。查看语音转文字下的文本。
2. 收听 Home Assistant 从设备接收到的内容。
   - 有关步骤，请参阅[录制语音命令以进行调试](/home-assistant/integrations/assist_pipeline/#recording-voice-commands-for-debugging)。
   - 如果录音中您的声音很清晰，但语音转文字仍然识别错误，那么问题出在语音转文字，而不是设备。
3. 完成后，请[关闭调试录音](/home-assistant/integrations/assist_pipeline/#turning-off-debug-recording)，并删除录音。

{% enddetails %}

{% details "Assist understands the command, but there's no voice response" %}

### 症状：没有语音响应

您的语音卫星理解了您并运行了命令，但您听不到语音响应。

#### 描述

{% term "text-to-speech" %}（文字转语音）集成在 Home Assistant 中创建语音响应。然后语音卫星从 Home Assistant 下载音频文件并播放。为此，Home Assistant 会将自己的 URL 告知设备。如果您的网络设置复杂，或者您过去更改过此设置，那么该 URL 可能是错误的。

#### 解决方法

1. 前往 {% my network title="**Settings** > **System** > **Network**" %}。
2. 在 **Home Assistant URL** 下，检查 **Local network** URL。它必须指向 Home Assistant，并且设备必须能够在您的网络中访问它。
   - 在大多数情况下，**Automatic** 即可正常工作。

   ![Screenshot of the Local network URL setting](/home-assistant/images/assist/local_url.png)

{% enddetails %}
