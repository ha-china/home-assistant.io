---
title: "在卫星设备上播报"
action: assist_satellite.announce
domain: assist_satellite
description: "在 Assist 卫星设备上播报一条消息。"
related_actions:
  - assist_satellite.start_conversation
  - assist_satellite.ask_question
---

使用此动作在 Assist 卫星设备上播报一条消息，例如让全屋知道晚饭做好了。

如果您提供文本，卫星设备会使用其配置的[管道（pipeline）](/home-assistant/voice_control/voice_remote_local_assistant/)的[文本转语音（text-to-speech）](/home-assistant/integrations/tts/)系统将其转换为音频。您也可以提供媒体 ID 来播放自己的音频。

{% include actions/ui_header.md %}

要从自动化或脚本中进行播报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要在其上播报的卫星设备。
6. 在该目标显示的动作中，选择 **在卫星设备上播报**。
7. 设置您要播报的 **消息** 或 **媒体 ID**，以及其他选项。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Message:
  description: 要播报的消息。卫星设备会使用文本转语音将其读出。
  required: false
Media ID:
  description: 用于播报的媒体 ID，代替使用文本转语音。
  required: false
Preannounce:
  description: 在播报前播放提示音。默认开启。
  required: false
Preannounce media ID:
  description: 在播报前播放的自定义媒体 ID，代替默认提示音。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `assist_satellite.announce`。一个基本示例如下：

{% example %}
action: |
  action: assist_satellite.announce
  target:
    entity_id: assist_satellite.kitchen
  data:
    message: Dinner is ready!
{% endexample %}

这会在 `assist_satellite.kitchen` 上播报一条消息。

### YAML 中的选项

{% options_yaml %}
message:
  description: 要播报的消息。卫星设备会使用文本转语音将其读出。
  required: false
  type: string
media_id:
  description: 用于播报的媒体 ID，代替使用文本转语音。
  required: false
  type: string
preannounce:
  description: 在播报前播放提示音。
  required: false
  type: boolean
  default: true
preannounce_media_id:
  description: 在播报前播放的自定义媒体 ID，代替默认提示音。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- 请提供消息或媒体 ID 之一。消息会通过文本转语音读出，而媒体 ID 则播放您自己的音频。
- 默认情况下，播报前会播放提示音。要使用自己的声音，请设置播报前媒体 ID。要关闭提示音，请将 preannounce 设置为 `false`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：洗衣完成时播报

当洗衣机完成洗涤时，在厨房卫星设备上播报。

- **触发器**：状态改变
  - **实体**：洗衣机状态传感器
  - **到**：空闲
- **动作**：在卫星设备上播报
  - **目标**：厨房卫星设备
  - **消息**：洗衣完成

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Announce when the laundry is done"
  triggers:
    - trigger: state
      entity_id: sensor.washing_machine_status
      to: idle
  actions:
    - action: assist_satellite.announce
      target:
        entity_id: assist_satellite.kitchen
      data:
        message: The laundry is done
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
