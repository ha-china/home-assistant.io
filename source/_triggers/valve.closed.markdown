---
title: "阀门已关闭"
trigger: valve.closed
domain: valve
description: "当一个或多个阀门关闭时触发。"
related_triggers:
  - valve.opened
---

**阀门已关闭**（Valve closed）触发器在阀门{% term entity %}转换为关闭状态后触发。阀门实体代表您家中的水、燃气或空气阀门。

使用它可以在阀门关闭的瞬间做出反应，无论是手动关闭、按计划关闭、通过{% term automation %}关闭，还是通过语音命令关闭。例如，您可以创建一个自动化来记录灌溉结束的时间、确认燃气阀门已关闭，或在阀门关闭后执行后续动作。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下，选择阀门所在的区域，例如花园或设备间。您也可以选择设备、特定实体或标签，如[目标（Targets）](#targets)中所述。
5. 从该目标显示的触发器中，选择 **Valve closed**。
6. 在 **Trigger when** 下，选择 **Each**、**First** 或 **All**，以控制针对多个阀门时触发器的行为，如[行为（Behavior）](#behavior-with-multiple-targets)中所述。
7. 在 **For at least** 下，设置阀门必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个阀门时，控制触发器何时触发：

    - **Each**（默认）：任何目标阀门每次关闭时都会触发。
    - **First**：仅当组中第一个阀门关闭时触发。
    - **All**：仅在所有目标阀门都关闭后触发。
  required: false
For at least:
  description: 阀门必须保持关闭多长时间后触发器才触发。默认为 0（立即触发）。可用于忽略短暂、瞬时的关闭。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `valve.closed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: valve.closed
  target:
    entity_id: valve.garden_irrigation
{% endexample %}

每当 `valve.garden_irrigation` 转换为 **Closed** 状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个阀门时，控制触发器何时触发：

    - `each`：任何目标阀门每次关闭时都会触发。
    - `first`：仅当组中第一个阀门关闭时触发。
    - `all`：仅在所有目标阀门都关闭后触发。
  required: false
  type: string
  default: each
for:
  description: >
    阀门必须保持关闭多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 仅在阀门保持关闭 10 秒后才触发，这有助于忽略短暂或意外的关闭。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长（Durations in automations and scripts）](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器在阀门达到 **Closed** 状态时做出反应。它不会对阀门仍在移动过程中的过渡状态 **Closing** 做出反应。您可以在[阀门状态（Valve states）](/home-assistant/integrations/valve/#valve-states)中查看可用状态。
- 报告位置的阀门（0 到 100%）只有在其位置恰好达到 0 时才被视为已关闭。
- 使用 **For at least** 选项可避免因短暂或意外关闭而产生的误报，例如传感器瞬时故障导致阀门短暂显示为关闭后又恢复。
- 此触发器适用于 Home Assistant 中的任何阀门实体，包括来自 MQTT、Z-Wave、Zigbee 和 ESPHome 等集成的水、燃气和空气阀门。
- 您可以使用此触发器来跟踪您的用水量。创建一个自动化，记录阀门自打开以来经过的时间（使用辅助元素或模板传感器），并在阀门关闭时建立每日浇水日志。了解实际用量是减少用量的第一步。
- 使用此触发器确认燃气阀门已安全关闭。创建一个自动化，在燃气阀门关闭时发送确认通知，让您安心，并提供清晰的审计记录，证明系统空闲时没有燃气流动。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：记录总浇水时间并估算用水量

一个用水感知自动化，在灌溉阀门每次关闭时计算其打开的时长、记录结果并估算用水量。随着时间推移，这些记录可帮助您发现规律、找出浪费，并制定更高效的浇水计划。

- **触发器**：阀门已关闭
  - **目标**：`valve.garden_irrigation`
- **动作**：定义变量（仅在 YAML 编辑器中配置）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
- **动作**：记录活动

{% details "YAML example for logging total watering time and estimated water use" %}

{% example %}
automation: |
  alias: "Log watering time and estimated water use"
  triggers:
    - trigger: valve.closed
      target:
        entity_id: valve.garden_irrigation
  actions:
    - variables:
        duration_min: >
          {{
            (
              (trigger.to_state.last_changed
              - trigger.from_state.last_changed).total_seconds() / 60
            ) | round(1)
          }}
        liters_used: >
          {{ (duration_min * 12) | round(0) }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "🌿 Irrigation finished"
        message: >
          Valve closed after {{ duration_min }} min.
          Estimated water used: {{ liters_used }} L.
          Consider adjusting the schedule if the garden looks saturated.
    - action: logbook.log
      data:
        name: "Irrigation"
        message: "Valve open for {{ duration_min }} min — ~{{ liters_used }} L used."
        entity_id: valve.garden_irrigation
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
