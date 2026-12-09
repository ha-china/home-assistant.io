---
layout: post
title: "语音之年——第三章：随时恭候"
description: "在您的所有 Android 设备上尽享 Assist 的全部强大功能。"
date: 2023-07-20 00:00:00
date_formatted: "July 20, 2023"
author: Mike Hansen
comments: true
categories: Assist
og_image: /images/blog/2023-07-20-year-of-the-voice-chapter-3/social.png
---
<p><img src='/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/social.png' class='no-shadow' /></p>

今年是 Home Assistant 的[语音之年]。我们 2023 年的目标是让用户用自己的语言控制 Home Assistant。今天我们展示今年的第三个里程碑：第三章。

在[第一章]中，我们专注于意图——用户想要做什么。Home Assistant 社区现在已经将常见的智能家居命令和回复翻译成了[50 种语言]，距离 Home Assistant 支持的 62 种语言又更近了一步。

在[第二章]中，我们介绍了语音转文字和文字转语音。这让用户可以通过浏览器、[ESPHome]，甚至[模拟电话]与智能家居对话和聆听。

在第三章中，我们将 [Assist] 的全部能力带给运行 Home Assistant Companion 应用的百万活跃 Android 设备。你有 Android 手机、平板或手表吗？将 Assist 设为你的默认数字助理，一键即可与你的 Home Assistant 对话！

<lite-youtube videoid="8TsutVHj7LQ" videotitle="Use Home Assistant from anywhere on Android"></lite-youtube>

<lite-youtube videoid="5b7nqGZyeVU" videotitle="Use Assist natively on your Android watch"></lite-youtube>

_要观看这篇博文的视频演示（包括现场演示），请查看[我们直播的录像。][live-stream]_

[Year of the Voice]: https://www.home-assistant.io/blog/2022/12/20/year-of-voice/
[Chapter 1]: https://www.home-assistant.io/blog/2023/01/26/year-of-the-voice-chapter-1/
[Chapter 2]: https://www.home-assistant.io/blog/2023/04/27/year-of-the-voice-chapter-2/
[50 languages]: https://ohf-voice.github.io/intents/
[live-stream]: https://youtube.com/live/sXzItFksYFA?feature=share
[Assist]: /voice_control/
[ESPHome]: /voice_control/thirteen-usd-voice-remote/
[analog phones]: /voice_control/worlds-most-private-voice-assistant/

<!--more-->

## Android 上的原生 Assist

从第三章开始，Assist 现已通过 [Home Assistant Companion App] 获得原生支持。通过此次更新，Assist 的全部能力可供超过一百万台使用 Home Assistant 的 Android 设备使用。在应用中访问 Assist 按钮，即可通过手机与你的智能家居对话：

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/phone-ha.jpg" alt="Screenshot of Assist in HA Companion app" style="max-height: 550px;" />
Android 上的 Assist 内置于 Android 应用中，并使用 Home Assistant 的语音转文字功能
</p>

拥有 [Home Assistant Link 订阅]（以前称为 Home Assistant Cloud）？现在你可以在世界任何地方通过语音控制你的智能家居，而无需放弃隐私。[支持多个 Home Assistant 服务器]，因此你同样可以轻松地与你父母的房子对话：

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/multi-server.png" alt="Screenshot of Assist picking a voice assistant" style="max-height: 550px;" />
从你配置的任意 Home Assistant 实例中选择一个语音助理
</p>

[Multiple Home Assistant servers are supported]: /voice_control/android/#using-assist-with-multiple-home-assistant-servers

### 默认数字助理

如果不必打开应用，为什么要打开呢？将 Home Assistant 设为你的[默认数字助理应用]！现在，长按主屏幕或电源按钮即可立即唤起 Assist：

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/phone.jpg" alt="Screenshot of Assist activated on the home screen" style="max-height: 550px;" />
在 Android 上的任何位置唤起 Assist，而无需打开 Home Assistant 应用
</p>

甚至可以直接从锁屏激活 Assist：

<lite-youtube videoid="8TsutVHj7LQ" videotitle="Use Home Assistant from anywhere on Android"></lite-youtube>

你可以在 Android 中找到相关设置：**设置** > **应用** > **默认应用**，或在 Home Assistant Companion 设置中点击提示。

[Home Assistant Companion App]: https://companion.home-assistant.io/
[Home Assistant Link subscription]: https://www.nabucasa.com/
[default digital assistant app]: /voice_control/android/#setting-up-home-assistant-assist-as-default-assistant-app-on-an-android-phone

## Wear OS 上的原生 Assist

我们也没有忘记手表！Wear OS 设备现在也可以原生[使用 Assist]：

<lite-youtube videoid="5b7nqGZyeVU" videotitle="Use Assist natively on your Android watch"></lite-youtube>

文字转语音的回复会直接从手表上播报，让你无需查看屏幕即可听到确认信息。

与手机一样，你也可以将 Home Assistant 设为[手表的默认数字助理]。按下表冠或长按手表上的按钮即可唤起 Assist！

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/watch.png" alt="Screenshot of native Assist on Wear OS" style="max-height: 250px;" />
Wear OS 上的原生 Assist
</p>

[use Assist]: /voice_control/android/#assist-on-wear-os
[watch's default digital assistant]: /voice_control/android/#setting-up-home-assistant-assist-as-default-assistant-app-on-a-wear-os-watch

## 句子触发器

虽然[自定义句子]早已是 Assist 的一部分，但它们需要手动编辑 YAML。借助新的[句子触发器]，你现在可以直接在 UI 中添加自定义句子：

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/sentence-trigger.png" alt="Screenshot of sentence trigger creation" />
在自动化编辑器中配置你自己的句子来触发任意动作
</p>

这些句子优先于内置命令，并且在 Assist 可用的任何地方都能生效。还支持一些基本的[模板语法]，例如将句子的某些部分标记为可选。

[custom sentences]: /voice_control/custom_sentences/
[sentence trigger]: /voice_control/custom_sentences/#adding-a-custom-sentence-to-trigger-an-automation
[template syntax]: https://developers.home-assistant.io/docs/voice/intent-recognition/template-sentence-syntax

## Assist 调试工具

Home Assistant 社区正在努力翻译[常见的智能家居命令]。为了帮助贡献者，我们添加了一个["Assist"开发者工具]，让你可以在不实际执行命令的情况下测试句子：

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/sentence-debug.png" alt="Screenshot of Assist developer tool" />
使用 Assist 开发者工具测试句子理解
</p>

对于每个测试的命令或查询，你可以了解到：

- 会触发哪个[意图]及其槽位值
- 会定位到哪些实体
- 每个目标实体是否匹配（仅限查询）

[common smart home commands]: https://github.com/home-assistant/intents/
[intent]: https://developers.home-assistant.io/docs/intent_builtin
["Assist" developer tool]: /voice_control/troubleshooting/#test-a-sentence-per-assistant-without-voice-while-executing-the-commands

## Piper 社区语音

[Piper] 是由 Nabu Casa 创建的文字转语音系统，设计为在 Raspberry Pi 4 上本地运行。自第二章推出以来，Piper 已[快速增长]，在开源社区以及[学术界]都得到了采用。

<p class='img'>
<img style='width: 80%' src='/home-assistant/images/assist/piper-logo.svg' alt='Piper logo' class='no-shadow'>
</p>

即将随 Home Assistant 2023.8 发布的 [Piper 附加组件]将支持 23 种语言和 70 多种不同的语音。其中包括由 Home Assistant 社区贡献的 7 个全新[语音数据集]的语音。这些数据集由 Nabu Casa 收集并捐赠给公共领域，以造福现在和未来的文字转语音研究。

你可以在自动化中[使用 Piper] 进行文字转语音播报，或将其作为语音来[搭建完全本地的助理]。

[Piper]: https://github.com/rhasspy/piper/
[grown rapidly]: https://building.open-home.io/piper-is-our-new-voice-for-the-open-home/
[Piper add-on]: https://github.com/home-assistant/addons/blob/master/piper/README.md
[academia]: https://www.techrxiv.org/articles/preprint/Image_Captioning_for_the_Visually_Impaired_and_Blind_A_Recipe_for_Low-Resource_Languages/22133894
[voice datasets]: https://github.com/NabuCasa/voice-datasets/
[Piper in automations]: /voice_control/using_tts_in_automation/
[setup a fully local assistant]: /voice_control/voice_remote_local_assistant/

## 新的 ESPHome 语音模式

<a href="https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit"><img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/atom_echo.png" alt="ATOM Echo Smart Speaker from M5Stack" style='width:96px;float:right;margin-left:8px;'/></a>

借助像 13 美元的 [ATOM Echo] 这样的硬件，在第二章中就已经可以[使用 ESPHome 创建按键说话的语音助理]。

使用最新的 ESPHome，你可以按下按钮开始说话，并让 Home Assistant 检测语音命令的结束。还提供连续模式，允许与 Assist 进行多轮对话，类似于模拟电话。

```yaml
voice_assistant:
  microphone: ...
  speaker: ...

binary_sensor:
  - platform: gpio
    pin: ...
    on_click:
      - if:
          condition: voice_assistant.is_running
          then:
            - voice_assistant.stop:
          else:
            - voice_assistant.start_continuous:
```

[ESPHome 语音助理文档](https://esphome.io/components/voice_assistant.html#click-to-converse)

### 静音检测

ESPHome 的新语音模式使用 Home Assistant 来检测每条语音命令的结束。在设备的配置中，你现在可以通过"说话结束检测"来调整需要多少静音时间：

<p class='img'>
<img src="/home-assistant/images/blog/2023-07-20-year-of-the-voice-chapter-3/esphome_config.png" alt="Configure silence detection for your ESPHome voice assistant" />
ESPHome 语音助理有两个配置实体，用于在 Home Assistant 中自动化其行为
</p>

[ATOM Echo]: https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit
[create a push-to-talk voice Assistant using ESPHome]: /voice_control/thirteen-usd-voice-remote/

## 下次再见

第三章就到这里！非常感谢 [Joris Pelgröm] 在 Android 应用上的工作，以及众多 Assist 贡献者。
一如既往，感谢 [Nabu Casa](https://www.nabucasa.com) 和所有 Home Assistant Link 订阅者让这一切成为可能。

如果你想帮助我们资助语音方面的工作以及 Home Assistant、ESPHome、Z-Wave JS 和其他相关项目的进一步开发？请订阅 [Home Assistant Link](https://www.nabucasa.com)。

### 唤醒词在哪里？

在语音之年的三章之后，来自 Home Assistant 用户和创作者的信息响亮而明确：我们想要 Assist 的唤醒词！

在第四章中，我们的重点将是提供唤醒词检测的基础。作为[开放之家]的一部分，这一基础将秉持我们的价值观：隐私、选择和可持续性。敬请期待！

[Joris Pelgröm]: https://github.com/jpelgrom
[Open Home]: https://www.home-assistant.io/blog/2021/12/23/the-open-home/

_本页面上的某些链接是联盟链接，通过这些链接的购买将支持 Home Assistant 项目。_
