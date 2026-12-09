---
title: "在卫星设备上开始对话"
action: assist_satellite.start_conversation
domain: assist_satellite
description: "从 Assist 卫星设备开始一段对话。"
related_actions:
  - assist_satellite.announce
  - assist_satellite.ask_question
---

使用此动作从 Assist 卫星设备开始一段对话。卫星设备会播报一条消息，然后监听一个或多个语音命令。

卫星设备所配置的[流水线](/home-assistant/voice_control/voice_remote_local_assistant/)必须使用支持对话的[对话代理](/home-assistant/integrations/conversation/)，例如 [OpenAI](/home-assistant/integrations/openai_conversation/) 或 [Google Generative AI](/home-assistant/integrations/google_generative_ai_conversation/)。内置的 Assist 对话代理尚不支持对话。

如果您提供文本，卫星设备会使用其配置的流水线中的[文本转语音](/home-assistant/integrations/tts/)系统将其转换为音频。

{% include actions/ui_header.md %}

要从自动化或脚本中开始一段对话：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要在其上开始对话的卫星设备。
6. 在该目标显示的动作中，选择 **Start conversation on satellite**。
7. 设置要开始的 **Message** 或 **Media ID**，以及其他任何选项。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Message:
  description: 用于开始对话的消息。卫星设备会通过文本转语音将其朗读出来。
  required: false
Media ID:
  description: 用于开始的媒体 ID，代替使用文本转语音。
  required: false
Extra system prompt:
  description: 关于该请求的背景信息，会传递给对话代理。这有助于代理理解“是”或“否”之类的简短回复。
  required: false
Preannounce:
  description: 在开始消息或媒体之前播放提示音。默认开启。
  required: false
Preannounce media ID:
  description: 在开始消息或媒体之前播放的自定义媒体 ID，代替默认的提示音。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `assist_satellite.start_conversation`。一个基本示例如下：

{% example %}
action: |
  action: assist_satellite.start_conversation
  target:
    entity_id: assist_satellite.living_room
  data:
    start_message: You left the lights on in the living room. Turn them off?
    extra_system_prompt: >-
      The user left the lights on in the living room and is being asked
      whether to turn them off.
{% endexample %}

这会在 `assist_satellite.living_room` 上开始一段对话。

### YAML 中的选项

{% options_yaml %}
start_message:
  description: 用于开始对话的消息。卫星设备会通过文本转语音将其朗读出来。
  required: false
  type: string
start_media_id:
  description: 用于开始的媒体 ID，代替使用文本转语音。
  required: false
  type: string
extra_system_prompt:
  description: 关于该请求的背景信息，会传递给对话代理。这有助于代理理解“是”或“否”之类的简短回复。
  required: false
  type: string
preannounce:
  description: 在开始消息或媒体之前播放提示音。
  required: false
  type: boolean
  default: true
preannounce_media_id:
  description: 在开始消息或媒体之前播放的自定义媒体 ID，代替默认的提示音。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- 请提供开始消息或媒体 ID 之一。消息会通过文本转语音朗读出来，而媒体 ID 则播放您自己的音频。
- 默认情况下，在开始消息之前会播放提示音。要使用您自己的声音，请设置预播报媒体 ID。要关闭提示音，请将 preannounce 设置为 `false`。
- 额外的系统提示词为对话代理提供上下文，使其能够正确理解“是”或“否”之类的简短回复。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在就寝时间询问是否关灯

在就寝时间，如果客厅的灯仍然亮着，则开始一段对话，询问是否将其关闭。

- **触发器**：时间：23:00
- **条件**：状态
  - **实体**：客厅灯
  - **状态**：开
- **动作**：Start conversation on satellite
  - **目标**：客厅卫星设备
  - **消息**：You left the lights on in the living room. Turn them off?

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Ask whether to turn off the lights at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: state
      entity_id: light.living_room
      state: "on"
  actions:
    - action: assist_satellite.start_conversation
      target:
        entity_id: assist_satellite.living_room
      data:
        start_message: You left the lights on in the living room. Turn them off?
        extra_system_prompt: >-
          The user left the lights on in the living room and is being asked
          whether to turn them off.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
