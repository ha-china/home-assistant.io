---
title: Satellite started responding
trigger: assist_satellite.responding
domain: assist_satellite
description: Triggers after one or more Assist satellites start playing back a response.
related_triggers:
  - assist_satellite.listening
  - assist_satellite.processing
  - assist_satellite.idle
---
**Satellite started responding**（卫星开始响应）触发器会在一颗或多颗 Assist 卫星 {% term entities %} 转换到 responding（响应中）状态时触发。只要卫星开始播放文本转语音回复，就会立即发生这种情况。

使用它可以将卫星说话期间应执行的动作自动化。例如，创建一个自动化来稍微调暗灯光，以便在房间中营造清晰的音频焦点；在回复期间暂停背景音乐，使语音回答更容易听清；或者激活 LED 灯环，让家人知道助手当前正在说话。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或者选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **卫星开始响应**（Satellite started responding）。
5. 选择 **添加目标**，然后选择你想要监视的 Assist 卫星。你也可以选择区域、楼层、设备或标签，如[目标](#targets)中所述。
6. 在 **触发时机** 下，选择 **每个**、**首个** 或 **全部**，以控制以多颗卫星为目标时触发器的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **至少持续** 下，你可以设置卫星必须持续报告 responding 状态多长时间，触发器才会触发。将其保留为零可立即触发。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当以多颗 Assist 卫星为目标时，控制触发器何时触发：

    - **每个**（默认）：任何一颗目标卫星开始响应时都会触发。
    - **首个**：仅当组中的第一颗卫星开始响应时触发。
    - **全部**：仅在所有目标卫星都处于 responding 状态后才触发。
  required: false
For at least:
  description: 卫星必须持续报告 responding 状态多长时间，触发器才会触发。默认为零（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `assist_satellite.responding`。一个基本示例如下：

{% example %}
trigger: |
  trigger: assist_satellite.responding
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

每当 `assist_satellite.living_room` 开始播放回复时，此触发器都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当以多颗 Assist 卫星为目标时，控制触发器何时触发：

    - `each`：任何一颗目标卫星开始响应时都会触发。
    - `first`：仅当第一颗卫星开始响应时触发。
    - `all`：仅在所有目标卫星都处于 responding 状态后才触发。
  required: false
  type: string
  default: each
for:
  description: |
    卫星必须持续报告 responding 状态多长时间，触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 温馨提示
- 一旦文本转语音播放开始，此触发器就会立即触发。播放完成后，实体会恢复到空闲状态。
- 如果卫星设备卡在**应答中**状态（网络故障或 TTS 错误后可能会出现这种情况），将此触发器与**至少持续**选项以及后续通知结合使用，可以帮助您及早发现该问题。
- 对于 Piper 等本地 TTS 引擎，**应答中**状态通常非常短暂（简短回复不到两秒）。云端 TTS 可能会因网络状况而耗时更长。建议优先使用本地 TTS，以尽量降低响应延迟，并减少不必要的云端能耗。
- 处于**不可用**或**未知**状态的卫星设备在评估多目标行为时会被跳过。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在卫星设备应答时调低音乐音量以节省聆听能耗

当卫星设备开始应答时，此自动化会调低同一区域内正在播放的音乐的音量，从而避免必须以更高的音量运行 TTS。当卫星设备恢复空闲时，音乐会恢复到原来的音量。这避免了通过提高 TTS 音量来与背景音频竞争的嘈杂模式。

- **触发器**：卫星设备开始应答
  - **目标**：客厅 Assist 卫星设备
- **动作**：设置媒体播放器音量（至 20%）
  - **目标**：客厅音箱

{% details "YAML example for lowering music volume while the satellite responds" %}

{% example %}
automation: |
  alias: "Lower music volume while satellite responds"
  triggers:
    - trigger: assist_satellite.responding
      target:
        entity_id: assist_satellite.living_room
  actions:
    - action: media_player.volume_set
      target:
        entity_id: media_player.living_room_speaker
      data:
        volume_level: 0.2
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
