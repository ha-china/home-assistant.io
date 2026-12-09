---
title: "卫星正在处理"
condition: assist_satellite.is_processing
domain: assist_satellite
description: "检查一个或多个 Assist 卫星是否正在处理语音命令。"
related_conditions:
  - assist_satellite.is_idle
  - assist_satellite.is_listening
  - assist_satellite.is_responding
---

当目标 Assist 卫星 {% term entity %} 当前处于处理状态时，**卫星正在处理**条件通过，这意味着捕获的语音命令已交给语音转文本和意图识别流水线，并正在被解释。

当你希望自动化仅在卫星正在积极运行其流水线时才继续时，可以使用它。例如，在发送后续播报之前，检查是否有任何卫星仍在处理。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下，选择卫星所在的区域，例如客厅或厨房。你也可以选择楼层、设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的条件中，选择 **卫星正在处理**。
6. 在 **条件满足如果** 下，选择 **任意** 或 **全部**，以控制当以多个卫星为目标时检查的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **至少持续** 下，设置卫星在条件通过前必须已处理多长时间。将其保留为零可立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
条件满足如果:
  description: >
    当以多个卫星为目标时，控制结果如何合并。选择 **任意** 表示至少有一个目标卫星正在处理时通过，或选择 **全部** 表示仅当所有目标卫星都在处理时才通过。
至少持续:
  description: >
    卫星在条件通过前必须处于处理状态多长时间。设为 0 可立即通过。使用更长的值可检测完成时间异常长的流水线。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `assist_satellite.is_processing`。一个基本示例如下：

{% example %}
condition: |
  condition: assist_satellite.is_processing
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

当 `assist_satellite.living_room` 当前正在处理语音命令时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个卫星为目标时，控制结果如何合并。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    卫星在条件通过前必须处于处理状态的持续时间。
    接受持续时间字符串，例如 `00:00:05` 表示 5 秒。可用于检测卡住或缓慢的流水线。有关所有可接受格式的列表，请参阅[自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 注意事项

- **Processing** 状态涵盖语音转文本转录和意图识别。对于基于云的流水线，处理时间主要由网络往返延迟决定，在快速连接上通常为 100 ms 到 500 ms，但在拥塞时可能达到数秒。对于本地流水线，总处理时间取决于语音识别模型和硬件，因此可能从 1 秒到数秒不等。
- 将 **至少持续** 选项设置为长于流水线典型处理时间的值，以检测卡住的卫星。例如，`00:00:10` 仅在卫星已处理超过 10 秒时通过，这是出现问题的可靠信号。
- 优先使用本地流水线，以减少网络依赖和处理延迟。此条件有助于发现持续处理缓慢的卫星，这可能表明流水线规格不足或连接拥塞。
{% include conditions/unavailable_targets.md entities="satellites" %}
- 要检查另一个流水线状态，请使用[卫星空闲](/home-assistant/conditions/assist_satellite.is_idle/)、[卫星正在聆听](/home-assistant/conditions/assist_satellite.is_listening/)或[卫星正在响应](/home-assistant/conditions/assist_satellite.is_responding/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果任何卫星当前正在处理命令，则跳过干扰性提醒

当任何卫星仍在处理语音命令时，此自动化会抑制响亮的计划提醒，例如提示音或警报器测试。这可以避免因破坏卫星回复而浪费一次完整的流水线运行，否则你将不得不重复命令才能正确听到响应。

- **触发器**：时间：12:00
- **条件**：非
  - **条件**：卫星正在处理
    - **目标**：所有 Assist 卫星（按标签）
- **动作**：打开开关
  - **目标**：正午提示音开关

{% details "YAML example for skipping a chime when any satellite is processing" %}

{% example %}
automation: |
  alias: "Skip noon chime if a satellite is processing"
  triggers:
    - trigger: time
      at: "12:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: assist_satellite.is_processing
          target:
            label_id: assist_satellites
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.noon_chime
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
