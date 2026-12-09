---
title: "句子"
trigger: conversation
domain: conversation
description: "当 Assist 匹配到您说出或输入的句子时触发。"
related_triggers:
  - event
  - webhook
---

当您想通过语音或向 Assist 输入文字来启动自动化时，**句子**触发器非常有用。您可以选择一个或多个句子，当您说出或输入其中之一时，触发器就会做出反应。例如，您可以说"it's party time"来启动派对场景，或者询问"is the garage door open"并让 Assist 回答。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 搜索并选择**句子**触发器。
5. 在**添加句子**中，输入应启动自动化的句子，然后选择**添加句子** {% icon "mdi:plus" %}。
   - 不要使用标点符号，例如问号。
   - 要添加更多句子，请重复此步骤。每个句子都会启动自动化。
6. 可选：要让 Assist 回答，请添加[**设置对话响应**](/home-assistant/actions/set_conversation_response/)动作。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Add sentence:
  description: 启动自动化的句子。您可以添加多个句子。不要使用标点符号。要删除句子，请选择其旁边的**删除句子** {% icon "mdi:close" %}。
  required: true
{% endoptions_ui %}

## 编写句子

句子使用与自定义句子相同的[模板句子语法](https://contributors.home-assistant.io/translate/voice/template-syntax/)。使用方括号表示可选词，使用带 `|` 的圆括号表示备选项：

{% example %}
trigger: |
  trigger: conversation
  command:
    - "[it's ]party time"
    - "happy (new year|birthday)"
{% endexample %}

第一个句子同时匹配"party time"和"it's party time"。第二个句子同时匹配"happy new year"和"happy birthday"。当 Assist 匹配句子时，它会忽略标点符号和大小写。

### 句子通配符

您可以使用列表作为通配符来从匹配的句子中捕获文本。捕获的文本可在 `trigger.slots` 中使用。例如，对于句子 `play {album} by {artist}`，`trigger.slots.album` 包含专辑名称。有关完整数据（包括 `trigger.details`），请参阅[句子触发器](/home-assistant/docs/automation/trigger-data/#sentence-triggers)。

通配符采用贪婪匹配。如果通配符捕获的文本比您预期的多，请在通配符周围添加单词以使句子更具体。

### 内联数字范围

要匹配数字，请使用类似 `{0..100:brightness}` 的范围。这会匹配从 `0` 到 `100` 的数字，并将值存储在 `brightness` 槽位中。它适用于数字和单词，因此句子 `set brightness to {0..100:brightness} percent` 同时匹配"set brightness to 50 percent"和"set brightness to fifty percent"。

在这两种情况下，`trigger.slots.brightness` 都是 `50`。要获取说出或输入的文本，请使用 `trigger.details`，例如 `trigger.details.brightness.text`。

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: conversation`。一个基本示例如下所示：

{% example %}
trigger: |
  trigger: conversation
  command: "[it's ]party time"
{% endexample %}

当您说出或输入"party time"或"it's party time"时，此配置会运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，请使用 `conversation`。
  required: true
  type: string
command:
  description: 启动自动化的句子或句子列表。请使用[模板句子语法](https://contributors.home-assistant.io/translate/voice/template-syntax/)，并且不要使用标点符号。
  required: true
  type: [string, list]
{% endoptions_yaml %}

## 谨记

- 此触发器适用于您通过 {% term assistant %} 与之对话的每个 {% term "conversation agent" %}。例如，它也适用于 [OpenAI](/home-assistant/integrations/openai_conversation/) 和 [Google Gemini](/home-assistant/integrations/google_generative_ai_conversation/) 集成的对话代理。Home Assistant 会在对话代理获取句子之前检查您的句子触发器。这不依赖于**优先在本地处理命令**。
- 对于 Home Assistant 以外的对话代理，句子触发器在两种情况下不会运行。当您直接调用对话代理时（例如使用 `conversation.process` 动作），它们不会运行。当您回答对话代理的后续问题时，它们也不会运行。
- Home Assistant 会在内置句子之前检查句子触发器。如果您的句子同时匹配内置命令（例如"turn on the kitchen lights"），则您的自动化会代替内置命令运行。
- 多个自动化可以使用相同的句子。它们都会运行。Assist 会使用其中一个自动化通过**设置对话响应**设置的第一个响应进行回答。如果它们都没有设置响应，Assist 会回答"Done"。
- 有关此触发器传递给您的条件和动作的数据（例如 `trigger.sentence` 和 `trigger.slots`），请参阅[句子触发器](/home-assistant/docs/automation/trigger-data/#sentence-triggers)。

{% include triggers/try_it.md %}

对于此触发器，打开 Assist 并说出或输入您的句子之一。有关完整的操作步骤，请参阅[添加自定义句子以触发自动化](/home-assistant/voice_control/custom_sentences/)。

{% include triggers/more_examples.md %}

### 自动化：回答车库门是否打开

当您询问 Assist"Is the garage door open?"时，此自动化会以车库门的当前状态进行回答，例如"The garage door is closed."。

- **触发器**：句子
  - **句子**：`Is the garage door open`
- **动作**：设置对话响应
  - **设置对话响应**：`The garage door is {{ states('cover.garage_door') }}.`

{% details "YAML example for answering whether the garage door is open" %}

{% example %}
automation: |
  alias: "Answer whether the garage door is open"
  triggers:
    - trigger: conversation
      command: "Is the garage door open"
  actions:
    - set_conversation_response: >
        The garage door is {{ states('cover.garage_door') }}.
{% endexample %}

{% enddetails %}

### 自动化：播放某位艺术家的专辑

当您说出"play"加上专辑名称、"by"以及艺术家名称时，在客厅音箱上播放该专辑。通配符会捕获这两个名称。此示例使用 [Music Assistant](/home-assistant/integrations/music_assistant/) 集成的**播放媒体**动作，该集成可以按名称查找专辑。

- **触发器**：句子
  - **句子**：`play {album} by {artist}`
- **动作**：播放媒体（Music Assistant）
  - **目标**：客厅音箱（`media_player.living_room_speaker`）
  - **媒体 ID**：`{{ trigger.slots.album }}`
  - **媒体类型**：专辑
  - **艺术家名称**：`{{ trigger.slots.artist }}`

{% details "YAML example for playing an album by an artist" %}

{% example %}
automation: |
  alias: "Play an album by an artist"
  triggers:
    - trigger: conversation
      command: "play {album} by {artist}"
  actions:
    - action: music_assistant.play_media
      target:
        entity_id: media_player.living_room_speaker
      data:
        media_id: "{{ trigger.slots.album }}"
        media_type: album
        artist: "{{ trigger.slots.artist }}"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
