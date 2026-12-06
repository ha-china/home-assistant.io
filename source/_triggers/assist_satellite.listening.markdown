---
title: Satellite started listening
trigger: assist_satellite.listening
domain: assist_satellite
description: Triggers after one or more Assist satellites start listening for a voice command.
related_triggers:
  - assist_satellite.processing
  - assist_satellite.responding
  - assist_satellite.idle
---
**Satellite started listening** 触发器在一个或多个 Assist 卫星 {% term entities %} 转换到聆听状态时触发。这会在检测到唤醒词后立即发生，此时卫星会打开麦克风以捕获语音命令。

使用它可以在语音交互开始的时刻自动执行动作。例如，创建一个自动化来打开指示灯以表明卫星正在聆听，暂停媒体播放以便卫星清晰地听到命令，或者记录每次语音会话的时间以用于能耗审计。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或者选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Satellite started listening**。
5. 选择 **Add target**，然后选择你想要监视的 Assist 卫星。你也可以选择区域、楼层、设备或标签，如[目标](#targets)中所述。
6. 在 **Trigger when** 下，选择 **Each**、**First** 或 **All**，以控制将多个卫星设为目标时触发器的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **For at least** 下，你可以设置卫星必须持续报告聆听状态多长时间，触发器才会触发。将其保持为零即可立即触发。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当以多个 Assist 卫星为目标时，控制触发器何时触发：

    - **Each**（默认）：任何目标卫星开始聆听时都会触发。
    - **First**：仅当组中的第一颗卫星开始聆听时触发。
    - **All**：仅在所有目标卫星都处于聆听状态后才触发。
  required: false
For at least:
  description: 卫星必须持续报告聆听状态多长时间，触发器才会触发。默认为零（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `assist_satellite.listening`。一个基本示例如下：

{% example %}
trigger: |
  trigger: assist_satellite.listening
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

每当 `assist_satellite.living_room` 开始聆听语音命令时，都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当以多个 Assist 卫星为目标时，控制触发器何时触发：

    - `each`：任何目标卫星开始聆听时都会触发。
    - `first`：仅当第一颗卫星开始聆听时触发。
    - `all`：仅在所有目标卫星都处于聆听状态后才触发。
  required: false
  type: string
  default: each
for:
  description: |
    卫星必须持续报告聆听状态多长时间，触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 温馨提示

- 一旦确认唤醒词且卫星进入 **Listening** 状态，此触发器就会触发。它不会等待语音命令被说出或被处理。
- 如果卫星支持流式唤醒词检测，它会从 **Idle** 直接转换到 **Listening**，而无需中间步骤。
- 如果 Home Assistant 重启时卫星已处于 **Listening** 状态，触发器不会再次触发，直到状态先循环回到 **Idle**。
- 请谨慎使用 **For at least** 选项。聆听窗口通常很短（几秒钟），因此过长的时长可能导致触发器在正常情况下永远无法触发。
- 处于 **Unavailable** 或 **Unknown** 状态的卫星在评估多目标行为时会被跳过。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当任何卫星开始聆听时暂停媒体播放以节省能源

当卫星开始聆听时，此自动化会暂停同一区域中处于活动状态的媒体播放器。这有助于防止卫星将扬声器发出的音频误当作语音，从而减少识别失败、不必要的重试以及相关的网络和计算资源消耗。

- **触发器**：Satellite started listening
  - **目标**：客厅中的所有 Assist 卫星（按标签）
- **动作**：暂停媒体
  - **目标**：客厅媒体播放器

{% details "YAML example for pausing media when a satellite starts listening" %}

{% example %}
automation: |
  alias: "Pause media when a satellite starts listening"
  triggers:
    - trigger: assist_satellite.listening
      target:
        label_id: assist_satellites_living_room
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.living_room
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
