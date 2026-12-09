---
title: 阀门已打开
condition: valve.is_open
domain: valve
description: 测试一个或多个阀门是否处于打开状态。
related_conditions:
  - valve.is_closed
---

当目标阀门 {% term entity %} 当前处于打开状态时，**阀门已打开**条件通过。

当您希望自动化仅在阀门正在输送水、燃气或空气时才继续执行时，可以使用此条件。例如，创建一个自动化，避免在主水阀已经打开时发送"开始灌溉"动作，或者根据灌溉阀门是否仍在运行来控制节水提醒。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择您要检查的内容。在 **按目标** 下，选择阀门所在的区域，例如您的花园或设备间。您也可以选择楼层、设备、特定实体或标签，如 [目标](#targets) 中所述。
5. 从该目标显示的条件中，选择 **阀门已打开**。
6. 在 **条件通过条件** 下，选择 **任意** 或 **全部**，以控制当目标为多个阀门时检查的行为，如 [行为](#behavior-with-multiple-targets) 中所述。
7. 在 **至少持续** 下，设置阀门必须已打开多长时间条件才通过。保持为零则立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: >
    当目标为多个阀门时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标阀门打开即通过，或选择 **全部** 表示仅当所有目标阀门都打开时才通过。
For at least:
  description: >
    阀门必须已打开多长时间条件才通过。设置为零则立即通过。有助于避免对仅短暂打开的阀门采取操作。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `valve.is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: valve.is_open
  target:
    entity_id: valve.garden_irrigation
{% endexample %}

当 `valve.garden_irrigation` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个阀门时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    阀门必须已打开多长时间条件才通过。
    接受时长字符串，例如 `00:05:00` 表示 5 分钟。有关所有可接受格式的列表，请参阅 [自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 此条件不会检查阀门的状态。它检查的是阀门是否报告自己已关闭。因此，处于 **正在打开** 或 **正在关闭** 状态的阀门也会通过，只要它报告自己尚未完全关闭。您可以在 [阀门状态](/home-assistant/integrations/valve/#valve-states) 中查看可用状态。
- 报告位置（0 到 100%）的阀门，只要其位置大于 0 即被视为打开。如果您需要检查阀门是否完全打开，请将此条件与针对 `current_position` 属性的数值状态条件结合使用。
{% include conditions/unavailable_targets.md entities="valves" %}
- 此条件适用于 Home Assistant 中的任何阀门实体，包括来自 MQTT、Z-Wave、Zigbee 和 ESPHome 等集成的水阀、燃气阀和空气阀。
- 使用 **至少持续** 选项可以让您的自动化更能抵御短暂、偶然的打开，例如阀门在重启期间短暂打开的情况。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果主水阀已打开则跳过灌溉

一个节水保护机制，当主供水阀已经打开时，阻止计划中的灌溉运行启动，避免双重水流并减少不必要的用水。

- **触发器**：时间：在计划灌溉开始时间（例如 06:00）
- **条件**：阀门已打开
  - **目标**：`valve.main_water_supply`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "当供水阀已打开时跳过灌溉的 YAML 示例" %}

{% example %}
automation: |
  alias: "Skip irrigation if main supply valve is already open"
  triggers:
    - trigger: time
      at: "06:00:00"
  conditions:
    - condition: valve.is_open
      target:
        entity_id: valve.main_water_supply
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Irrigation skipped"
        message: >
          The main water supply valve is already open.
          Scheduled irrigation was skipped to avoid wasting water.
{% endexample %}

{% enddetails %}

### 自动化：如果任一灌溉阀门打开时间过长则关闭水泵

这是一个可持续性自动化，通过在阀门运行时间超过预期浇水时间后关闭水泵，防止阀门被遗忘而一直打开。它可以防止过度浇水和不必要的能源消耗。

- **触发器**：时间模式：每 5 分钟
- **条件**：阀门已打开
  - **目标**：灌溉阀门（按标签）
  - **至少持续**：00:30:00
- **动作**：关闭开关
  - **目标**：水泵
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "阀门打开时间过长后关闭水泵的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off pump if irrigation valve stays open too long"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: valve.is_open
      target:
        label_id: irrigation_valves
      options:
        for: "00:30:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.irrigation_pump
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Irrigation pump stopped"
        message: >
          An irrigation valve has been open for over 30 minutes.
          The pump has been turned off to prevent overwatering.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
