---
title: "设置完全本地的语音助手"
description: "在您自己的硬件上完全运行 Assist：本地进行语音识别、意图处理和文本转语音，不涉及任何云端。"
related:
  - docs: /voice_control/best_practices/
    title: Assist 的最佳实践
  - docs: /voice_control/expanding_assist/
    title: 扩展 Assist
  - docs: /voice_control/voice_remote_expose_devices/
    title: 将实体暴露给语音助手
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition - 文档
---

Assist 可以完全在您自己的硬件上运行。您的语音指令永远不会离开您的家：麦克风听到您说话，本地语音转文本引擎将您的语音转换为文本，Home Assistant 判断您想要什么，然后本地文本转语音引擎将答案说出来。本指南将引导您完成这些设置。

如果您不想自己运行所有这些组件，最简单的方法是使用 [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 中自带的语音转文本和文本转语音语音。这两种方案都运行良好，您以后可以在它们之间切换。

## 前提条件

要让 Assist 能够与您的 Home Assistant 设置对话，您的设置需要能够聆听、理解并作出回应。

在 Home Assistant 中，Assist 流水线由多个组件组成，它们共同构成一个语音助手。对于每个组件，您可以从不同的选项中进行选择。

- 要聆听和回应，需要您的手机安装 Home Assistant 应用，或者一个语音激活设备。
- 要理解，需要集成语音转文本和文本转语音软件。
- 要运行所有这些，需要运行 Home Assistant Operating System。

## 语音转文本和文本转语音的一些选项

有一些可以完全本地运行的语音转文本和文本转语音选项。不会向外部服务器发送任何数据进行处理。

### 语音转文本引擎

目前有两种在本地运行语音转文本的选项：**Speech-to-Phrase** 和 **Whisper**。

#### Speech-to-Phrase

[Speech-to-Phrase](https://github.com/OHF-voice/speech-to-phrase) 是一个封闭式语音模型。

- 它只转录它所知道的内容。
- 即使在 Home Assistant Green 或 Raspberry Pi 4 上，转录速度也极快（不到一秒）。
- 仅支持 Assist 语音指令的一个子集。
   - 更开放的项目（如购物清单、为计时器命名和广播）*无法*开箱即用。
- Speech-to-Phrase 支持[多种语言](https://github.com/OHF-voice/speech-to-phrase?tab=readme-ov-file#supported-languages)。
- 这些特性使它成为家庭控制的绝佳选择！

#### Whisper

[Whisper](https://github.com/openai/whisper) 是一个开放式语音模型。

- 它会尝试转录所有内容。
- 代价是处理速度较慢：
    - 在 Raspberry Pi 4 上，处理传入的语音指令大约需要 8 秒。
    - 在 Intel NUC 上，不到一秒即可完成。
- 支持[多种语言](https://github.com/openai/whisper#available-models-and-languages)。
- Whisper 仅在以下情况下才是绝佳选择：
    1. 您家中拥有强大的硬件。
    2. 您计划将语音设置扩展到简单的家庭控制之外。例如，将您的助手与基于 LLM 的代理配对。

### 文本转语音引擎

对于文本转语音，我们开发了 [Piper](https://github.com/OHF-Voice/piper1-gpl)。Piper 是一个快速的本地神经文本转语音系统，音质出色，并针对 Raspberry Pi 4 进行了优化。它支持[多种语言](https://rhasspy.github.io/piper-samples/)。在 Raspberry Pi 上使用中等质量模型时，它可以在一秒内生成 1.6 秒的语音。

请务必检查所选选项在您的语言中的表现，因为质量可能差异很大。

## 安装本地 Assist 流水线

要以最快的方式启动您的本地 Assist 流水线，请按照以下步骤操作：

1. 安装用于将文本转换为语音以及反向转换的应用。
   - 安装您选择的语音转文本应用，可以是 {% my supervisor_addon addon="core_speech-to-phrase" title="**Speech-to-Phrase**" %} 或 {% my supervisor_addon addon="core_whisper" title="**Whisper**" %}。
   - 安装用于文本转语音的 {% my supervisor_addon addon="core_piper" title="**Piper**" %}。
   - 启动这些应用。
   - 应用启动后，前往 {% my integrations title="**设置** > **设备与服务**" %} 下的集成页面。
     - 您现在应该会看到 [Wyoming 集成](/home-assistant/integrations/wyoming/)已发现这两个服务。
       ![Whisper 和 Piper 集成](/home-assistant/images/assist/piper-whisper-install-new-02.png)
   - 对于每个集成，选择 **添加**。
   - 现在，您已经集成了所选的本地语音转文本引擎（{% my supervisor_addon addon="core_speech-to-phrase" title="**Speech-to-Phrase**" %} 或 {% my supervisor_addon addon="core_whisper" title="**Whisper**" %}）以及文本转语音引擎（{% my supervisor_addon addon="core_piper" title="**Piper**" %}）。

2. 设置您的助手。

   - 前往 {% my voice_assistants title="**设置** > **语音助手**" %} 并选择 **添加助手**。
     ![为您的语音助手输入名称](/home-assistant/images/assist/piper-whisper-install-05.png)

     - 故障排除：如果您在这里没有看到任何助手，说明您没有使用默认配置。在这种情况下，您需要在 {% term "configuration.yaml" %} 文件中添加以下内容：

       ```yaml
       # Example configuration.yaml entry
       assist_pipeline:
       ```

   - 输入名称。您可以选择任何对您有意义的名称。
   - 选择您想要使用的语言。
   - 在 **对话代理** 下，选择 **Home Assistant**。
   - 在 **语音转文本** 下，选择您在上一步中选择的语音转文本引擎（**Whisper** 或 **Speech-to-Phrase**）。选择语言。
   - 在 **文本转语音** 下，选择 **Piper**。选择语言。
     - 根据您的语言，您可能可以选择不同的语言变体。

3. 就这样。您已确保您的语音指令可以在您的设备上本地处理。
4. 如果您还没有这样做，请[将您的实体暴露给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/#exposing-entities-to-a-voice-assistant)。
   - 否则，您将无法通过语音控制它们。

## 为您的设置微调 Whisper 和 Piper

您想调整配置以获得更好的性能或准确性吗？
请观看下方视频中的一些选项说明。由 Rhasspy、Piper 和 Wyoming 的创建者 Mike Hansen 讲解。

<lite-youtube videoid="Tk-pnm7FY7c" videoStartAt="1589" videotitle="Configure your local Assist pipeline for your setup"></lite-youtube>

这些选项也在应用本身中有文档说明。前往 {% my supervisor_addon addon="core_whisper" title="**Whisper**" %} 或 {% my supervisor_addon addon="core_piper" title="**Piper**" %} 应用并打开 **文档** 页面。

另外，请务必查看[在自动化中使用 Piper](/home-assistant/voice_control/using_tts_in_automation/) 的具体教程。

## 了解更多关于 Speech-to-Phrase 的信息

您可以查看 [Voice Chapter 9](/home-assistant/blog/2025/02/13/voice-chapter-9-speech-to-phrase/)，了解我们为什么推出 Speech-to-Phrase，以及为什么它是家庭控制的绝佳选择。

<lite-youtube videoid="k6VvzDSI8RU" videotitle="Voice Chapter 9"></lite-youtube>

## 后续步骤

- 要获得最佳的语音交互体验，请查看[最佳实践](/home-assistant/voice_control/best_practices/)。
- 配置好 Assist 后，您就可以开始使用了。
  - 通过已连接的设备与 Assist 对话，例如 [Android](/home-assistant/voice_control/android/)、[iOS](/home-assistant/voice_control/apple/) 或 [Voice Preview edition](https://support.nabucasa.com/hc/en-us/categories/24451727188125-Home-Assistant-Voice-Preview-Edition))。
