---
title: "卫星空闲"
condition: assist_satellite.is_idle
domain: assist_satellite
description: "测试一个或多个 Assist 卫星是否空闲。"
related_conditions:
  - assist_satellite.is_listening
  - assist_satellite.is_processing
  - assist_satellite.is_responding
---

当目标 Assist 卫星 {% term entity %} 当前处于空闲状态时，**卫星空闲**条件通过。这意味着该卫星已结束任何正在进行的语音管道运行，正在安静地等待下一个唤醒词。

当您希望自动化仅在卫星当前没有忙于语音交互时才继续运行时，可以使用此条件。例如，您可以对一条播报进行门控，使其仅在卫星尚未处于对话中时才传达；在运行计划管道测试之前确认所有卫星均空闲；或仅在上一次语音会话完全结束后才允许后续动作继续。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 选择您要检查的对象。在 **按目标** 下，选择卫星所在的区域，例如客厅或厨房。您也可以选择楼层、设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的条件中，选择 **卫星空闲**。
6. 在 **条件通过如果** 下，选择 **任意** 或 **全部**，以控制当目标为多个卫星时该检查的行为，如[行为](#behavior-with-multiple-targets)中所述。
7. 在 **至少持续** 下，设置条件通过前卫星必须保持空闲的时长。保留为零以立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: >
    When multiple satellites are targeted, controls how results combine. Pick **Any** to pass if at least one targeted satellite is idle, or **All** to pass only when every targeted satellite is idle.
  required: false
For at least:
  description: >
    How long the satellite must have been idle before the condition passes. Set to zero to pass immediately. Useful to confirm that a satellite has fully settled before acting.
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `assist_satellite.is_idle`。一个基本示例如下：

{% example %}
condition: |
  condition: assist_satellite.is_idle
  target:
    entity_id: assist_satellite.living_room
{% endexample %}

当 `assist_satellite.living_room` 当前空闲时，此条件通过。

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
    Duration the satellite must have been idle before the condition passes.
    Accepts a duration string like `00:00:05` for 5 seconds. For a list of all accepted formats, refer to [Durations in automations and scripts](/home-assistant/docs/automation/durations/).
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 未配置唤醒词引擎的卫星将永久保持 **空闲** 状态，直到管道被外部触发。在这种情况下，此条件将始终通过。
{% include conditions/unavailable_targets.md entities="satellites" %}
- 使用 **至少持续** 选项可在执行前添加短暂延迟，例如 5 秒。这可避免在管道运行后卫星尚未完全稳定时动作就触发的竞态条件。
- 要检查其他管道状态，请使用[卫星正在聆听](/home-assistant/conditions/assist_satellite.is_listening/)、[卫星正在处理](/home-assistant/conditions/assist_satellite.is_processing/)或[卫星正在响应](/home-assistant/conditions/assist_satellite.is_responding/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：对节能播报进行门控，使其仅在所有卫星空闲时才传达

此自动化仅当家中每个卫星均确认空闲时才传达每日节能提示。它可避免打断正在进行的语音会话，否则您需要重复命令，浪费一次完整的管道运行计算和网络资源。

- **触发器**：时间：20:00
- **条件**：卫星空闲
  - **目标**：所有 Assist 卫星（按标签）
  - **条件通过如果**：全部
- **动作**：在卫星上播报
  - **目标**：所有 Assist 卫星（按标签）

{% details "仅在所有卫星空闲时才传达节能播报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Deliver energy tip only when all satellites are idle"
  triggers:
    - trigger: time
      at: "20:00:00"
  conditions:
    - condition: assist_satellite.is_idle
      target:
        label_id: assist_satellites
      options:
        behavior: all
        for: "00:00:05"
  actions:
    - action: assist_satellite.announce
      target:
        label_id: assist_satellites
      data:
        message: >
          Evening reminder: turn off lights and devices you are not using
          to save energy overnight.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
