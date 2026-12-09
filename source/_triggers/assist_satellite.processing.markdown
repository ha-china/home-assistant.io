---
title: Satellite started processing
trigger: assist_satellite.processing
domain: assist_satellite
description: Triggers after one or more Assist satellites start processing a voice command.
related_triggers:
  - assist_satellite.listening
  - assist_satellite.responding
  - assist_satellite.idle
---
当一台或多台 Assist 卫星 {% term entities %} 转换到 processing 状态时，**卫星开始处理**触发器会被触发。这发生在卫星完成语音命令的采集，并将其交给语音转文本和意图处理管道之后。

利用它，您可以在卫星思考的短暂时刻自动执行动作。例如，创建一个自动化，在显示屏上显示视觉指示器以表明请求正在处理，记录管道调用以进行使用情况审计，或者启动一个超时辅助元素，在处理时间超过预期时向您发出警报——这可能表明管道占用了大量资源。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或者选择**创建自动化** > **创建新的自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中，搜索并选择**卫星开始处理**。
5. 选择**添加目标**，然后选择您要监视的 Assist 卫星。您也可以选择区域、楼层、设备或标签，如[目标](#targets)中所述。
6. 在**触发时机**下，选择**每个**、**第一个**或**全部**，以控制目标为多台卫星时触发器的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在**至少持续**下，您可以设置卫星必须持续报告 processing 状态多长时间，触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
触发时机：
  description: |
    当目标为多台 Assist 卫星时，控制触发器何时触发：

    - **每个**（默认）：任何一台目标卫星开始处理时都会触发。
    - **第一个**：仅当组中的第一台卫星开始处理时才触发。
    - **全部**：仅在所有目标卫星都处于 processing 状态后才触发。
  required: false
至少持续：
  description: 卫星必须持续报告 processing 状态多长时间，触发器才会触发。默认为零（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器称为 `assist_satellite.processing`。一个基本示例如下：

{% example %}
trigger: |
  trigger: assist_satellite.processing
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

每当 `assist_satellite.living_room` 开始处理语音命令时，都会触发。

### YAML 中的选项
{% options_yaml %}
behavior:
  description: |
    当以多个 Assist 卫星为目标时，控制触发器何时触发：

    - `each`：每当任一目标卫星开始处理时都会触发。
    - `first`：仅在第一个卫星开始处理时触发。
    - `all`：仅在所有目标卫星都进入处理中状态后触发。
  required: false
  type: string
  default: each
for:
  description: |
    在触发器触发之前，一个或多个卫星必须持续报告处理中状态的时长。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 注意事项

- 一旦卫星将捕获的音频交给语音转文本和意图管道，此触发器便会触发。此时语音命令尚未被执行。
- 处理中状态既涵盖语音转文本转录，也涵盖意图识别。对于云端管道，处理时间主要取决于网络往返延迟，在快速连接下通常为 100 毫秒到 500 毫秒，但在网络拥塞时可能达到数秒。对于本地管道，总处理时间取决于语音识别模型和硬件，因此可能从一秒到数秒不等。
- 如果您使用的是云端管道，请注意处理需要网络访问。缓慢或离线的互联网连接可能会使卫星保持处理中状态的时间比平时更长。
- 处于**不可用**或**未知**状态的卫星在多目标行为评估中会被跳过。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在卫星处理时关闭显示屏以节省能源

当卫星开始处理语音命令时，此自动化会关闭附近不再需要用于输入的显示屏。由于命令已被捕获并正在被解析，让显示屏保持开启毫无意义，还会浪费待机功耗。当卫星恢复空闲时，可以使用[卫星变为空闲](/triggers/assist_satellite.idle/)触发器重新打开显示屏。

- **触发器**：卫星开始处理
  - **目标**：厨房 Assist 卫星
- **动作**：关闭开关
  - **目标**：厨房显示屏开关

{% details "YAML example for turning off a display when the satellite is processing" %}

{% example %}
automation: |
  alias: "Turn off kitchen display while satellite is processing"
  triggers:
    - trigger: assist_satellite.processing
      target:
        entity_id: assist_satellite.kitchen
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.kitchen_display
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
