---
title: "卫星正在响应"
condition: assist_satellite.is_responding
domain: assist_satellite
description: "测试一个或多个 Assist 卫星是否正在播放响应。"
related_conditions:
  - assist_satellite.is_idle
  - assist_satellite.is_listening
  - assist_satellite.is_processing
---

当目标 Assist 卫星{% term entity %}当前处于响应状态时，**卫星正在响应**条件通过，这意味着该卫星正在主动为用户播放文本转语音响应。

当你希望自动化仅在卫星当前正在说话时才继续执行时，可以使用该条件。例如，在卫星响应期间保持背景音乐的音量降低、阻止新的播报与正在进行的响应重叠，或检测长时间卡在响应状态的卫星——这可能是 TTS 或网络问题导致管线无法完成并返回空闲状态的征兆。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下，选择卫星所在的区域，例如客厅或厨房。你还可以选择楼层、设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的条件中，选择 **卫星正在响应**。
6. 在 **条件通过如果** 下，选择 **任意** 或 **全部**，以控制当目标为多个卫星时检查的行为方式，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **至少持续** 下，设置条件通过前卫星必须处于响应状态多长时间。保留为零则立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
条件通过如果:
  description: >
    当目标为多个卫星时，控制结果的合并方式。选择 **任意** 表示只要至少有一个目标卫星正在响应即通过，选择 **全部** 表示只有当所有目标卫星都在响应时才通过。
至少持续:
  description: >
    条件通过前卫星必须处于响应状态多长时间。设置为零则立即通过。使用更长的值可检测因 TTS 或网络错误而卡在响应状态的卫星。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `assist_satellite.is_responding`。一个基本示例如下：

{% example %}
condition: |
  condition: assist_satellite.is_responding
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

当 `assist_satellite.living_room` 当前正在播放响应时，该条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个卫星时，控制结果的合并方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前卫星必须处于响应状态的持续时间。
    接受类似 `00:00:30` 的持续时间字符串，表示 30 秒。可用于检测卡在响应状态的卫星。有关所有接受的格式列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 注意事项

- 将 **至少持续** 选项设置为长于你预期的最长 TTS 响应的值（例如 `00:00:30`），以检测卡住的卫星。这是一种可靠的方法，可构建自愈自动化：当卫星无法自行恢复时强制重置它。
- 优先使用本地 TTS 引擎（如 Piper），以尽量降低响应延迟，并消除可能导致卫星卡在此状态的依赖云的故障模式。
{% include conditions/unavailable_targets.md entities="satellites" %}
- 要检查其他管线状态，请使用[卫星空闲](/home-assistant/conditions/assist_satellite.is_idle/)、[卫星正在聆听](/home-assistant/conditions/assist_satellite.is_listening/)或[卫星正在处理](/home-assistant/conditions/assist_satellite.is_processing/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当卫星响应时间过长时发送通知

这是一个自愈自动化，每分钟检查一次是否有任何卫星卡在响应状态超过 30 秒。如果有，则发送通知。这可以避免让卫星处于悄无声息浪费资源的故障状态，因为卫星的扬声器可能仍处于活动状态、其管线可能保持云连接打开，并且在它返回空闲状态之前，后续的唤醒词将无法被检测到。

- **触发器**：时间模式：每分钟
- **条件**：卫星正在响应
  - **目标**：所有 Assist 卫星（按标签）
  - **至少持续**：00:00:30
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "用于检测卡在响应状态的卫星的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when a satellite is stuck responding"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: assist_satellite.is_responding
      target:
        label_id: assist_satellites
      options:
        for: "00:00:30"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Satellite stuck responding"
        message: >
          An Assist satellite has been in the responding state for over
          30 seconds. Check the satellite and its TTS pipeline for errors.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
