---
title: "卫星正在监听"
condition: assist_satellite.is_listening
domain: assist_satellite
description: "测试一个或多个 Assist 卫星是否正在监听语音命令。"
related_conditions:
  - assist_satellite.is_idle
  - assist_satellite.is_processing
  - assist_satellite.is_responding
---

当目标 Assist 卫星{% term entity %}当前处于监听状态时，**卫星正在监听**条件通过，这表示已检测到唤醒词，并且卫星已打开麦克风以采集语音命令。

当你希望自动化仅在卫星正在主动采集音频输入时才继续执行时，可以使用此条件。例如，在触发后续视觉提示之前确认卫星已经在监听，或者根据房间内是否有任何卫星正在采集中来决定是否切换场景，以避免打断语音交互。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择你要检查的内容。在 **按目标** 下，选择卫星所在的区域，例如客厅或厨房。你也可以选择楼层、设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的条件中，选择 **卫星正在监听**。
6. 在 **条件通过如果** 下，选择 **任意** 或 **全部**，以控制当目标为多个卫星时检查的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **至少持续** 下，设置卫星必须监听多长时间后条件才通过。将其保留为零可立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: >
    When multiple satellites are targeted, controls how results combine. Pick **Any** to pass if at least one targeted satellite is listening, or **All** to pass only when every targeted satellite is listening.
For at least:
  description: >
    How long the satellite must have been in the listening state before the condition passes. Set to zero to pass immediately. Because listening windows are short, use small values only.
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `assist_satellite.is_listening`。一个基本示例如下所示：

{% example %}
condition: |
  condition: assist_satellite.is_listening
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

当 `assist_satellite.living_room` 当前正在监听语音命令时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    When multiple satellites are targeted, controls how results combine.
    Accepts `all` or `any`.
  required: false
  type: string
  default: any
for:
  description: >
    Duration the satellite must have been in the listening state before the condition passes.
    Accepts a duration string like `00:00:02` for 2 seconds. Use small values only, as listening windows are typically just a few seconds long. For a list of all accepted formats, refer to [Durations in automations and scripts](/home-assistant/docs/automation/durations/).
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- **监听**状态从唤醒词确认的那一刻起处于活动状态，直到卫星完成语音命令的采集并将其交给流水线为止。此窗口通常为两到五秒。
- 由于监听窗口很短，**至少持续**选项只应设置为较小的值，最多几秒钟。如果持续时间长于典型的采集窗口，在正常使用情况下此条件将永远不会通过。
{% include conditions/unavailable_targets.md entities="satellites" %}
- 要检查其他流水线状态，请使用[卫星空闲](/home-assistant/conditions/assist_satellite.is_idle/)、[卫星正在处理](/home-assistant/conditions/assist_satellite.is_processing/)或[卫星正在响应](/home-assistant/conditions/assist_satellite.is_responding/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当房间内的卫星已经在监听时暂停媒体播放

此自动化仅当同一区域内的卫星已经开始监听时才暂停媒体播放器，确保当卫星空闲且没有语音交互进行时不会不必要地暂停媒体。

- **触发器**：状态变化，当客厅内任何媒体播放器变为 `playing` 时
- **条件**：卫星正在监听
  - **目标**：客厅的 Assist 卫星
- **动作**：暂停媒体
  - **目标**：客厅音箱

{% details "仅当客厅卫星已经在监听时暂停媒体的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause media only when living room satellite is listening"
  triggers:
    - trigger: state
      entity_id: media_player.living_room_speaker
      to: "playing"
  conditions:
    - condition: assist_satellite.is_listening
      target:
        entity_id: assist_satellite.living_room
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.living_room_speaker
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
