---
title: Assist 最佳实践
description: "充分发挥 Assist 作用的技巧：公开哪些设备、如何命名区域和实体，以及一些让语音指令更自然的小调整。"
related:
  - docs: /voice_control/android
    title: Android 设备上的 Assist
  - docs: /voice_control/apple
    title: Apple 设备上的 Assist
  - docs: /voice_control/thirteen-usd-voice-remote/
    title: 使用 ESPHome 设备制作 13 美元语音遥控器
  - docs: /voice_control/builtin_sentences
    title: 句子入门套件
  - url: https://www.nabucasa.com/config/
    title: Home Assistant Link
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition
---
语音控制设置得当会让人感觉轻松自如，设置不当则会令人沮丧。好消息是，让 Assist 用起来自然，主要取决于几个简单的选择：它能看到哪些设备、事物如何命名，以及你的家如何组织成区域。本页汇总了那些能带来巨大改变的小习惯。

在 Home Assistant 中，由你决定 Assist 可以访问什么。Assist 只能看到和控制你公开给它的实体。有一个例外：选择了 **Home Assistant** {% term "AI tools" %}（AI 工具）集合的 {% term "conversation agent" %}（对话代理）可以访问所有实体，包括你从未公开或已停止公开的实体。详情请参阅 [AI 工具集合](/home-assistant/integrations/llm/#sets-of-ai-tools)。Home Assistant 会在你添加常见设备时自动公开它们，例如灯和开关。锁和警报控制面板在你自行公开之前保持不公开状态。车库门和大门属于盖板（cover），因此 Home Assistant 会自动公开它们。你可以对每个实体更改此设置。详情请参阅 [Home Assistant 自动公开的内容](/home-assistant/voice_control/voice_remote_expose_devices/#entities-that-are-exposed-automatically)。

我们推荐以下最佳实践，以获得高效的设置：

### 公开（最少的）实体

了解方法请参阅 [将你的实体公开给 Assist](/home-assistant/voice_control/voice_remote_expose_devices/)。

Home Assistant 会自动将一些新实体公开给 Assist。如果你想自己决定每个实体，可以[关闭 **公开新实体**](/home-assistant/voice_control/voice_remote_expose_devices/#changing-expose-new-entities)。

把所有实体都公开给 Assist 可能很诱人，但这样做会带来性能损失。解析器需要遍历的实体名称和别名越多，匹配所花费的时间就越长。而且如果你使用的是基于 LLM 的对话代理，由于上下文更大，每次请求的成本也会更高。只公开你确定会通过语音助手使用的最基本实体即可。


### 检查名称并创建别名

Assist 高度依赖实体名称、域（domain）和区域。下面你将找到调整这些内容的技巧，以确保最佳体验。除了公开所需数据之外，值得注意的是，你很可能通过区域和楼层来定位实体，例如：

- *关闭办公室的灯*

因此，请确保你的设备和实体被正确分配到区域，并且你的区域被正确分配到楼层。
了解方法请点击[这里](/home-assistant/voice_control/assign_areas_floors/)。

给你的设备和实体起简短易记的名称。像“打开 Tuya Light Controller 0E54B1 Light 1”这样的短语很难说出口。为每个设备和实体按其本身命名，不要包含区域。例如，将一盏灯命名为 `Lamp` 而不是 `Living room lamp`。Assist 会从你的句子或你正在对话的语音卫星设备中获取区域。更多技巧请参阅[命名建议](/home-assistant/docs/configuration/customizing-entities/#recommendations-on-entity-naming-and-related-elements)。

如果你发现自己总是以某种特定方式称呼某个设备或实体，请务必[将其添加为别名](/home-assistant/voice_control/aliases/)，因为这很可能是称呼该实体最自然的方式。

名称和别名同样适用于 `area`（区域），你需要以与实体完全相同的方式处理区域名称和别名。


### 注意语言特性

如果你已用英文设置了 Home Assistant 实体名称，但计划用其他语言使用 Assist，不用担心。你可以为每个实体添加别名，使其可以用任何语言命名。

英语的语法规则相当简单，但有些语言中定冠词是单词的前缀或后缀，名词有阴阳性或单复数变化。语言负责人正在努力在每种语言中支持大多数此类词形变化，但他们无法控制你命名的内容。因此，请思考一下：某个没有冠词的实体名称，在需要定冠词的句子中被叫到时会怎样，反之亦然。如果是这样，请把该版本的名称也添加为别名。

### 检查域和设备类别

Assist 利用域来为所执行的动作定义正确的动词（例如，打开/关闭 `light` 或 `fan`，打开/关闭带有 `door` `device_class` 的 `cover`，打开/关闭 `valve`，或上锁/解锁 `lock`）。

在 UI 中用 `switch.main_valve` 代替阀门可能没什么人在意，但如果主阀门是一个开关，你就无法让 Assist 打开主阀门。如果它是 `valve.main_valve`，那么前面那句话就能顺利执行了。

为避免这种情况，你可以使用[更改开关集成设备类型](/home-assistant/integrations/switch_as_x/)，或者使用 [template](/home-assistant/integrations/template/) 实体或通用 X（Generic X）创建虚拟实体，例如[通用恒温器](/home-assistant/integrations/generic_thermostat/)。

某些设备类别也存在同样的问题。例如，如果你有一个未设置 `device_class` 的 `binary_sensor.bedroom_window`，你只能询问卧室窗户是否“开启”，这根本说不通。要能够询问它是否打开，你需要为该 `binary_sensor` 设置合适的 `device_class`，例如 `window`。


## 准备好了吗？

一旦你的设备和实体被正确地
- 公开给 Assist
- 分配到区域。

现在就可以与你的设备对话了。

要与 Assist 对话，你可以使用手机或自定义设备（并使用它们的麦克风和扬声器）。请查看如何在 [Android](/home-assistant/voice_control/android/) 或 [Apple](/home-assistant/voice_control/apple/) 设备上进行操作。

### 让 AI 运行你的脚本

你可以使用基于 AI 的对话代理。要添加一个，请设置 [AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)。例如 OpenAI、Google Gemini，以及用于本地模型的 Ollama。你公开给 Assist 的每个脚本都会成为[**设备控制**集合](/home-assistant/integrations/llm/#sets-of-ai-tools)中的一个 {% term "AI tool" %}（AI 工具）。如果在对话代理的 **AI 工具**选项中选择了**设备控制**，它就可以直接调用该脚本。Home Assistant 从不自动公开脚本，因此请公开你希望它使用的脚本。这比公开实体更强大，但需要多加小心：如果没有好的描述，对话代理就不知道该脚本的存在，也不知道何时使用它。

当你准备好公开脚本时，请了解[如何编写这些描述](/home-assistant/voice_control/exposing_scripts_to_llms/)。


### 一些入门示例

[我们的句子入门套件](/home-assistant/voice_control/builtin_sentences/)中有一些示例命令，可以帮助你入门。

如果你没有得到正确的响应，我们建议你检查别名。有时，不同的家庭成员可能以不同方式称呼某个实体。你可能说“TV”，而其他人可能说“Television”。

你可以为已公开的实体创建别名，这样就可以用不同的名称通过 Assist 定位它们。别名可用于实体、区域和楼层级别。了解方法请参阅[别名教程](/home-assistant/voice_control/aliases/)。
