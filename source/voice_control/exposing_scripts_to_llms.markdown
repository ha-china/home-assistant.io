---
title: "向使用 AI 的对话代理公开脚本"
related:
  - docs: /voice_control/best_practices/
    title: Assist 的最佳实践
  - docs: /voice_control/voice_remote_expose_devices/
    title: 向语音助手公开实体
  - docs: /integrations/llm/
    title: LLM
---

使用 AI 的{% term "conversation agent" %}（对话代理）可以运行您的{% term scripts %}（脚本）。当您将脚本公开给{% term Assist %}时，该脚本会成为[**设备控制**集合](/home-assistant/integrations/llm/#sets-of-ai-tools)中的一个{% term "AI tool" %}（AI 工具）。然后，如果在其 **AI 工具**选项中选择了**设备控制**，对话代理就可以直接运行该脚本。通过 [Model Context Protocol Server](/home-assistant/integrations/mcp_server/) 使用**设备控制**集合的{% term "AI apps" %}（AI 应用）也可以运行它。如果您在该服务器的选项中开启了**只读**，其主 URL 将不包含脚本。

这比公开实体更强大，但需要一个良好的描述。如果没有描述，对话代理就不知道脚本的作用以及何时使用它。

本页面介绍如何公开脚本，以及如何描述脚本，以便对话代理能够可靠地使用它。

## 向 Assist 公开脚本

已公开的{% term scripts %}不会出现在{% term "conversation agent" %}获取的{% term entities %}（实体）列表中。它们会以{% term "AI tools" %}的形式出现。

要将脚本公开给 Assist：

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %} 并选择该脚本。
2. 选择 **菜单** {% icon "mdi:dots-vertical" %} > **设置**。
3. 选择 **语音助手**。
4. 在 **公开** 下，开启 **Assist**。
   - 结果：更改立即生效。
5. 对您希望对话代理使用的每个脚本重复这些步骤。

{% note %}
一些 AI 服务会限制对话代理一次可以使用的 AI 工具数量。这个数字包括所有 AI 工具，而不仅仅是您的脚本。如果您公开了许多脚本，请检查您的 AI 服务的限制。
{% endnote %}

## 为脚本添加描述

描述是已公开的{% term script %}最重要的部分。如果没有描述，{% term "conversation agent" %}只能获取{% term "AI tool" %}的名称（基于实体 ID）以及脚本的别名。默认情况下，别名包括脚本的名称。这通常不足以了解脚本的作用或何时使用它。

要添加或更改脚本的描述：

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %} 并选择该脚本。
2. 选择 **菜单** {% icon "mdi:dots-vertical" %} > **重命名**。
   - **重命名**对话框中也包含描述。
3. 在 **描述** 字段中输入描述。
   - 如果还没有 **描述** 字段，请先选择 **添加描述**。
   - 有关应包含的内容，请参阅[描述中应写什么](#what-to-write-in-the-description)。
   - 保持描述简短扼要。一些 AI 服务会限制描述的长度。
4. 选择 **重命名**。
5. 选择 **保存**。

### 描述中应写什么

清楚地说明{% term script %}的作用以及{% term "conversation agent" %}应在何时使用它。想象一下，您正在为对您的家一无所知的人编写说明。一个好的描述应回答以下问题：

- 这个脚本做什么？
- 在哪些情况下对话代理应使用它？
- 脚本运行后，对话代理应该告诉您什么？

例如，[Music Assistant 语音支持项目](https://github.com/music-assistant/voice-support)使用了以下描述：

> 此脚本用于根据语音请求播放音乐。该工具接受以下参数：media_type、artist、album、media_id、radio_mode、area。media_id 和 media_type 始终是必需的，并且必须始终作为参数提供给此工具。语音请求中也可以选择性地提供区域或 Music Assistant 媒体播放器。只要用户请求播放音乐，就使用此工具。

## 为脚本字段添加描述

如果您的{% term script %}包含[字段](/home-assistant/docs/script/#adding-fields-to-a-script)，请为每个字段提供各自的描述。{% term "conversation agent" %}使用这些描述来决定传递哪个值。如果字段没有描述，对话代理只能获取字段键和字段名称。

在脚本编辑器中，字段的描述称为备注。

要为脚本字段添加描述：

1. 前往 {% my scripts title="**设置** > **自动化与场景** > **脚本**" %} 并选择该脚本。
2. 在 **字段** 下，在该字段上选择 **菜单** {% icon "mdi:dots-vertical" %} > **添加备注**。
   - 如果该字段已有备注，菜单将显示 **编辑备注**。
3. 在 **备注** 字段中输入描述。
   - 保持简短精确。说明该字段代表什么、期望的格式以及允许的值。
4. 选择 **提交**。
5. 选择 **保存**。

## 从脚本返回结果

当{% term "conversation agent" %}运行{% term script %}时，它会获取脚本的响应。如果脚本没有响应，对话代理将得到空结果。这样它就无法判断发生了什么，并且可能会编造一个答案。

要从脚本返回结果：

1. 在脚本结束之前，将结果存储在变量中。执行以下操作之一：
   - 如果脚本中的某个{% term action %}（动作）返回数据，请在该动作的 **响应变量** 中输入一个名称。
   - 否则，添加一个 [**定义变量**](/home-assistant/building-blocks/variables/)动作。它将以{% term YAML %}格式打开。在 `variables` 下，输入一个包含键和值的变量。仅包含文本的变量不起作用。例如，使用 `result: "done"` 时，对话代理将收到错误而不是结果。以下示例可以正常工作：

     ```yaml
     variables:
       result:
         temperature: "{{ states('sensor.outdoor_temperature') }}"
     ```

2. 在脚本末尾，添加一个 [**停止**](/home-assistant/building-blocks/stop/)动作。
3. 在 **用作响应的变量名称** 中，输入该变量的名称。
   - 要告诉对话代理出现了问题，请保持 **因意外错误而停止** 为关闭状态。改为在变量中描述问题。
4. 选择 **保存**。
   - 结果：对话代理将获取该变量的内容。

**停止原因**中的文本不会传达给对话代理。它只出现在脚本的追踪记录中。如果您开启了 **因意外错误而停止**，对话代理将得到空结果。在这种情况下，Home Assistant 会忽略响应变量。

## 检查对话代理是否使用了您的脚本

脚本不会出现在{% term "conversation agent" %}获取的{% term entities %}列表中。要检查对话代理是否可以使用您的{% term script %}，请让它执行脚本所做的事情。

前提条件：

- 一个使用 AI 的对话代理。要添加一个，请设置一个 [AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)。例如 [OpenAI](/home-assistant/integrations/openai_conversation/) 和 [Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/)。
- 一个使用该对话代理的[助手](/home-assistant/voice_control/#assistants)。
- 在对话代理的 **AI 工具**选项中选择了 **设备控制**。
- 脚本已[公开给 Assist](#exposing-a-script-to-assist)。
- 在{% term assistant %}中，**优先在本地处理命令**已关闭，至少在测试期间如此。否则，内置的对话代理可能会在不使用{% term "AI tools" %}的情况下自行运行脚本。

要检查对话代理是否使用了您的脚本：

1. 在仪表盘上，在右上角选择 **Assist** {% icon "mdi:comment-processing-outline" %}。
   - 在窄屏幕上，它位于 **菜单** {% icon "mdi:dots-vertical" %} 下。在电脑上，您也可以按 <kbd>A</kbd>。
2. 在对话框顶部，选择助手的名称，并选择使用您的对话代理的助手。
3. 请求脚本应该做的事情。
4. 在答案上方，选择 **显示详情**。
   - 结果：详情中列出了对话代理使用的 AI 工具，以及它传递的值和获得的结果。您的脚本显示为 `script__` 后跟其实体 ID 中 `script.` 之后的部分。其结果包含脚本的响应变量的内容。
   - 例如，`script.play_music` 显示为 `script__play_music`。
   - 如果没有 **显示详情**，则说明对话代理没有使用任何 AI 工具，因此没有运行您的脚本。在这种情况下，请[检查脚本的描述](#adding-a-description-to-your-script)。
