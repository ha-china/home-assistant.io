---
title: Satellite became idle
trigger: assist_satellite.idle
domain: assist_satellite
description: "Triggers when one or more Assist satellites become idle after having processed a command."
related_triggers:
  - assist_satellite.listening
  - assist_satellite.processing
  - assist_satellite.responding
---
**卫星变为空闲**触发器在一个或多个 Assist 卫星 {% term entities %} 返回到空闲状态时触发。这发生在语音管道运行完全结束之后：唤醒词已被检测到，命令已被听取、处理，并且语音回复已播放完毕。

使用它可以在每次语音交互后自动执行清理或重置操作。例如，创建一个自动化来恢复在回复期间被调低的媒体音量、关闭在开始聆听时被打开的指示灯、让已暂停的媒体播放器恢复播放，或者记录每次语音会话的结束，作为能源与资源监控例程的一部分。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**卫星变为空闲**。
5. 选择**添加目标**，然后选择你想要监视的 Assist 卫星。你也可以选择区域、楼层、设备或标签，如[目标](#targets)中所述。
6. 在**触发时机**下，选择**每个**、**第一个**或**全部**，以控制当多个卫星被设为目标时触发器的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在**至少持续**下，你可以设置卫星必须持续报告空闲状态多长时间，触发器才会触发。将其保持为零可立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
触发时机:
  description: |
    当目标为多个 Assist 卫星时，控制触发器何时触发：

    - **每个**（默认）：每当任一目标卫星返回到空闲状态时触发。
    - **第一个**：仅当组中的第一个卫星返回到空闲状态时触发。
    - **全部**：仅在所有目标卫星都回到空闲状态后才触发。
  required: false
至少持续:
  description: 卫星必须持续报告空闲状态多长时间，触发器才会触发。默认为零（立即触发）。使用较短的时间（例如五秒）可避免在管道各阶段之间出现短暂的空闲波动时触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `assist_satellite.idle`。一个基本示例如下：

{% example %}
trigger: |
  trigger: assist_satellite.idle
  target:
    entity_id: assist_satellite.living_room
  options:
    for: "00:00:02"
{% endexample %}

这会在 `assist_satellite.living_room` 返回到空闲状态两秒后触发。

### YAML 中的选项
{% options_yaml %}
behavior:
  description: |
    当以多个 Assist 卫星为目标时，控制触发器何时触发：

    - `each`：每次任何一颗目标卫星返回空闲状态时都会触发。
    - `first`：仅在第一颗卫星返回空闲状态时触发。
    - `all`：仅在每颗目标卫星都回到空闲状态后才触发。
  required: false
  type: string
  default: each
for:
  description: |
    在触发器触发之前，卫星必须持续报告空闲状态的时长。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 注意事项

- 对于已处于空闲状态的卫星，Home Assistant 在启动时也会触发此触发器，因为它们的状态是从存储中加载的。如有需要，可以使用**至少持续**选项过滤掉这些启动事件。
- 您还可以使用**至少持续**选项在运行后续动作之前添加一小段延迟（例如，两到五秒）。这可以避免动作在卫星完全稳定之前就触发的竞态条件。这在恢复媒体播放时尤其有用。
- 此触发器与**卫星开始聆听**触发器相结合，恰好界定了完整语音会话的起止，这对于记录会话时长或计算每次流水线运行的能耗非常有用。
- 处于**不可用**或**未知**状态的卫星在评估多目标行为时会被跳过。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：卫星完成应答后恢复暂停的媒体

当卫星在语音交互后返回空闲状态时，此自动化会恢复在开始聆听时被暂停的任何媒体播放器。这会自动恢复您的聆听会话，无需手动重新开始播放，并确保媒体播放器不会因被遗忘而停留在暂停状态、持续消耗待机电量。

- **触发器**：卫星变为空闲
  - **目标**：客厅 Assist 卫星
  - **至少持续**：00:00:02
- **动作**：播放媒体
  - **目标**：客厅音箱

{% details "YAML example for resuming media after the satellite returns to idle" %}

{% example %}
automation: |
  alias: "Resume media after satellite returns to idle"
  triggers:
    - trigger: assist_satellite.idle
      target:
        entity_id: assist_satellite.living_room
      options:
        for: "00:00:02"
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room_speaker
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
