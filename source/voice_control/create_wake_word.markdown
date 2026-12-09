---
title: "Assist 的唤醒词"
related:
  - docs: /voice_control/thirteen-usd-voice-remote/
    title: 13 美元的 Home Assistant 语音助手
  - docs: /voice_control/custom_sentences/
    title: 自定义句子
  - docs: /common-tasks/os/#configuring-access-to-files
    title: 安装 Samba 应用
  - docs: /voice_control/about_wake_word/
    title: 关于唤醒词
  - url: https://colab.research.google.com/drive/1q1oe2zOyZp7UsB3jJiQ1IFn8z5YfjwEb?usp=sharing#scrollTo=1cbqBebHXjFD
    title: 唤醒词训练环境
  - url: https://github.com/dscripka/openWakeWord
    title: openWakeWord
---

唤醒词是一些特殊的词语或短语，用于告诉语音助手即将说出一条命令。设备随后会从被动监听切换为主动监听。例如：Hey Google、Hey Siri 或 Alexa。Home Assistant 支持自己的唤醒词，例如 Okay Nabu。

如果你想进一步了解这个主题，请查看 [Home Assistant 的唤醒词方案](/home-assistant/voice_control/about_wake_word/)。

## 启用唤醒词

本教程介绍如何在 Home Assistant 中*启用*唤醒词，并不介绍如何*使用*它。

要*使用*唤醒词，你需要一些额外的硬件。一个低成本的选择是 [M5Stack ATOM Echo Development Kit](https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit)。要完成设置，请按照 [13 美元的 Home Assistant 语音助手](/home-assistant/voice_control/thirteen-usd-voice-remote/)进行操作。

启用唤醒词包括 2 个步骤：

1. 安装 **openWakeWord** 应用。
2. 为特定的语音助手启用唤醒词。

### 前提条件

- Home Assistant 2023.10 或更高版本，并使用 Home Assistant Operating System 安装
- 已配置 Assist，可以使用 [Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 或手动配置的[本地 Assist 管道](/home-assistant/voice_control/voice_remote_local_assistant)
- 完成我们推荐的所有[最佳实践](/home-assistant/voice_control/best_practices)。

### 安装 openWakeWord 应用

1. 前往 {% my supervisor_addon addon="core_openwakeword" title="**Settings** > **Apps** > **openWakeWord**" %} 并选择 **Install**。
2. **Start** 该应用。
3. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 在 **Discovered** 下，你现在应该能看到 **Wyoming** 集成的 **openWakeWord** 组件。
   - 选择 **Configure** 和 **Submit**。
   - 结果：你已成功安装 **openWakeWord** 应用和 **Wyoming** 集成。

### 为你的语音助手启用唤醒词

1. 前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}
2. 选择助手：
   - 要为现有助手启用唤醒词，请选择该助手并继续执行第 6 步。
   - 要创建新的助手：选择 **Add assistant**。
3. 为你的助手起一个名字，例如你将要使用的唤醒词。
4. 选择你用来与 Home Assistant 对话的语言。
   - 如果 **Text-to-speech** 和 **Speech-to-text** 部分没有提供语言选择器，这意味着你尚未设置 Assist 管道。
   - 请设置 [Home Assistant Link](https://www.nabucasa.com) 或手动配置的 [Assist 管道](/home-assistant/voice_control/voice_remote_local_assistant)。
5. 在 **Text-to-speech** 下，选择你希望 Home Assistant 与你对话时使用的语言和语音。
6. 要定义唤醒词引擎，在对话框右上角选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Add streaming wake word**。
   - 故障排除：如果你没有看到三个点 {% icon "mdi:dots-vertical" %} 菜单，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，确保已添加 **Wyoming** 集成的 **openWakeWord** 组件。
   - 结果：在页面底部，你现在会看到一个新部分 **Streaming wake word engine**。
   - 故障排除：如果你没有看到三个点 {% icon "mdi:dots-vertical" %} 菜单，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，确保已添加 **Wyoming** 集成的 **openWakeWord** 组件。
   - 结果：在页面底部，你现在会看到一个新部分 **Streaming wake word engine**。
   - 选择 **openwakeword**，然后选择 **ok nabu**。
   - 如果你创建了新助手，请选择 **Create**。
   - 如果你编辑了现有助手，请选择 **Update**。
   - 结果：你现在拥有一个会监听唤醒词的语音助手。
7. 首次运行时，建议使用 **ok nabu**，仅用于测试设置。
   - 一切设置完成后，你可以创建自己的唤醒词。

## 试试吧！

目前，有两种简单的入门方式可以使用唤醒词：
- 按照 [13 美元语音助手指南](/home-assistant/voice_control/thirteen-usd-voice-remote/)操作。本教程使用小巧的 ATOM Echo，通过 openWakeWord 检测唤醒词。
- 按照 [设置 ESP32-S3-BOX-3 语音助手指南](/home-assistant/voice_control/s3_box_voice_assistant/)操作。本教程使用更大的、带显示屏的 S3-BOX-3 设备。它可以使用 openWakeWord 检测唤醒词，也可以使用 microWakeWord 在设备上进行唤醒词检测。

## 创建你自己的唤醒词

你现在可以创建自己的唤醒词，供 Home Assistant 使用。下面的步骤将指导你训练一个模型。该模型使用我们本地神经文本转语音系统 [Piper](https://github.com/OHF-Voice/piper1-gpl) 生成的语音片段进行训练。

_想进一步了解这一切是如何运作的吗？请查看 David Scripka 的 [openWakeWord](https://github.com/dscripka/openWakeWord) 项目。_

根据词语的不同，在你自己的唤醒词上训练模型可能需要多次迭代和一些调整。本指南将带你逐步完成整个过程。

### 前提条件

- 最新版本的 Home Assistant，并使用 Home Assistant Operating System 安装
- [M5Stack ATOM Echo Development Kit](https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit)
- 已成功完成 [13 美元的 Home Assistant 语音助手](/home-assistant/voice_control/thirteen-usd-voice-remote/)教程

### 创建你自己的唤醒词

1. 想一个唤醒词。
   - 一个不常用的单词或短语（3-4 个音节），以免误触发 Assist。
   - 目前仅支持英语唤醒词。
2. 打开[唤醒词训练环境](https://colab.research.google.com/drive/1q1oe2zOyZp7UsB3jJiQ1IFn8z5YfjwEb?usp=sharing#scrollTo=1cbqBebHXjFD)。
3. 在第 1 部分，在 **target_word** 字段中输入你的唤醒词。
![在 target 字段中输入唤醒词](/home-assistant/images/assist/wake_word_enter_target_word.png)
4. 在 **target_word** 旁边的代码部分，选择播放按钮。第一次可能需要长达 30 秒。
   - 如果播放按钮没有出现，请确保你的光标位于 **target_word** 字段中。
     ![选择播放按钮](/home-assistant/images/assist/wake_word_press_play_button.png)
   - 如果仍然没有出现，请在文档右上角确保显示 **Connected**。
     - 如果未连接，请选择 **Connect to a hosted runtime**。
     ![连接到托管运行时](/home-assistant/images/assist/wake_word_connect_to_hosted_runtime.png)
   - 结果：正在生成你的唤醒词的发音。
     - 完成后，在该部分底部你会看到一个音频文件。请试听一下。
  
     ![试听你的唤醒词演示](/home-assistant/images/assist/wake_word_listen_demo.png)
5. 如果这个词听起来不正确：
   - 按照文档中的说明调整该词的拼写，然后再次按下播放按钮。
   - 这个词的发音应该与你自己的发音一致。
6. 对结果满意后，在屏幕顶部的菜单中选择 **Runtime** > **Run all**。
   - 这大约需要一个小时。你可以去做别的事情，但请确保保持浏览器标签页打开。
   ![Runtime: run all](/home-assistant/images/assist/wake_word_runtime_run_all.png)
   - 结果：此过程完成后，你的下载文件夹中应该有 2 个文件：
     - `.tflite` 和 `.onnx` 文件（仅使用 `.tflite`）

7. 恭喜！你刚刚应用机器学习创建了自己的唤醒词模型！
   - 下一步是将其添加到 Home Assistant。

### 将你的个人唤醒词添加到 Home Assistant

1. 确保你已[安装 Samba 应用](/home-assistant/common-tasks/os/#configuring-access-to-files)。
2. 在你的电脑上，通过 Samba 访问你的 Home Assistant 服务器。
   - 打开 `share` 文件夹并创建一个新文件夹 `openwakeword`，这样你就有 `/share/openwakeword`。
3. 将你崭新的唤醒词模型文件（`.tflite`）放入该文件夹。
4. 前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}。
   - 可以创建一个新助手并选择 **Add assistant**。
   - 或者，编辑一个现有助手。
5. 在 **Wake word** 下，选择 **openwakeword**。
   - 然后，选择你自己的个人唤醒词。
   - 如果没有 **Wake word** 选项，请确保你已安装该应用并成功完成了 [13 美元的 Home Assistant 语音助手](/home-assistant/voice_control/thirteen-usd-voice-remote/)教程。
   - 添加到 `/share/openwakeword` 的模型文件由流式 openWakeWord 引擎使用。它不会出现在 ESPHome 设备的 **Wake word** 选择器中，该选择器用于设备端的 microWakeWord 模型。
6. 在你的 ATOM Echo 设备上启用这个新助手。
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **ESPHome** 集成。
      - 在 **M5Stack ATOM Echo** 下，选择 **1 device**。
   - 在 **Configuration** 下，确保 **Use wake word** 已启用。
   - 选择带有你的唤醒词的助手。
7. 测试你的新唤醒词。
   - 说出你的唤醒词，然后说一条命令，例如“打开厨房的灯”。
   - 当 ATOM Echo 检测到唤醒词时，它会开始闪烁蓝灯。

## 故障排除

### 唤醒词识别故障排除

1. 如果你说出唤醒词时 ATOM Echo 没有开始闪烁蓝灯，可以尝试以下几种方法。
2. 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **ESPHome** 集成。
   - 在 **M5Stack ATOM Echo** 下，选择 **1 device**。
   - 在 **Controls** 下，确保 **Use wake word** 已启用。
3. 如果这不是问题所在，你可能需要调整唤醒词模型。
     - 返回[唤醒词训练环境](https://colab.research.google.com/drive/1q1oe2zOyZp7UsB3jJiQ1IFn8z5YfjwEb?usp=sharing#scrollTo=1cbqBebHXjFD)。
     - 在文档的第 3 部分，按照说明调整设置并创建一个新模型。

### 训练环境性能问题故障排除

Colab 空间上的环境运行在 Google 提供的资源上。这些资源仅用于小规模、非商业性的个人用途。无法保证资源一定可用。
如果许多人同时使用此环境，或者请求本身占用大量资源，执行可能会非常缓慢，甚至完全无法运行。

运行完成可能需要 30-60 分钟。这是正常现象。

如果执行非常缓慢，可以尝试以下方法：

1. 免费方案：此环境在创建和测试本流程所训练的所有唤醒词模型上都运行良好。它很可能也适用于你。如果不适用，请尝试再次训练你的模型。也许现在有很多人正在使用它。
2. 你可以付费购买更多计算资源：在右上角，选择 RAM | Disk 图标。
   - 选择 **Upgrade to Colab Pro** 链接。
   - 选择你的价格方案并按照屏幕上的说明操作。
   ![连接到托管运行时](/home-assistant/images/assist/wake_word_upgrade_to_colab.png)
