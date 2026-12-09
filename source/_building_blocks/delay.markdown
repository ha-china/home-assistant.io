---
title: "等待时间过去（延迟）"
building_block: delay
category: waiting
description: "将自动化或脚本暂停一段设定的时间。"
related_building_blocks:
  - wait_template
  - wait_for_trigger
---

**等待时间过去（延迟）**构建块会将自动化或脚本暂停一段设定的时间。当后续步骤应在一段时间后运行时可以使用它，例如，在灯打开 5 分钟后将其关闭。

## 在用户界面中使用此构建块

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请前往 **脚本** 标签页并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 选择 **构建块**，然后选择 **等待时间过去（延迟）**。
4. 在 **时长** 中，输入等待的时间。
5. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 等待多长时间，以小时、分钟、秒和毫秒为单位。
  required: true
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `delay`。你可以用多种格式输入时长：

- 秒数，例如 `5` 表示等待 5 秒，或 `1.5` 表示等待 1.5 秒。
- `HH:MM` 格式的时间，例如 `"01:00"` 表示等待 1 小时。
- `HH:MM:SS` 格式的时间，例如 `"00:01:30"` 表示等待 1 分 30 秒。
- 包含 `days`、`hours`、`minutes`、`seconds` 和 `milliseconds` 的映射。可以组合使用，但至少需要其中一项。

{% example %}
action: |
  alias: "Wait 5 seconds"
  delay: 5
{% endexample %}

{% example %}
action: |
  delay:
    minutes: 1
{% endexample %}

所有格式都支持模板。此示例将等待 `input_number.minute_delay` 所设定的分钟数：

{% example %}
action: |
  delay: "{{ states('input_number.minute_delay') | multiply(60) | int }}"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
delay:
  description: 等待多长时间。可以使用秒数、`HH:MM` 或 `HH:MM:SS` 格式的时间，或包含 `days`、`hours`、`minutes`、`seconds` 和 `milliseconds` 的映射。所有格式都支持模板。
  required: true
  type: [integer, float, string, map, template]
{% endoptions_yaml %}

## 小贴士

- 以毫秒为单位的延迟至少会持续那么长时间，但并不精确。
- 使用模板的延迟只能在 YAML 中编辑。
- 重启 Home Assistant 会停止正在等待的自动化和脚本。重启后它们不会继续执行。

## 示例

### 自动化：在最后一次检测到移动 5 分钟后关闭灯

当走廊移动传感器检测到移动时，此自动化会打开走廊灯，等待 5 分钟，然后再次关闭灯。该自动化使用 **重新启动** [模式](/home-assistant/docs/automation/modes/)：每次传感器检测到新的移动时，自动化都会重新开始，5 分钟的计时也会重新开始。如果使用默认的 **单一** 模式，灯会在第一次检测到移动 5 分钟后关闭，即使期间传感器检测到新的移动也是如此。

- **触发器**：状态改变
  - **实体**：走廊移动传感器（`binary_sensor.hallway_motion`）
  - **到**：已检测到
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）
- **动作**：等待时间过去（延迟）
  - **时长**：`5` 分钟
- **动作**：关闭灯
  - **目标**：走廊灯（`light.hallway`）
- **模式**：重新启动。要更改它，请选择 **菜单** {% icon "mdi:dots-vertical" %} > **更改模式**。

{% details "YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the hallway light 5 minutes after the last motion"
  mode: restart
  triggers:
    - trigger: state
      entity_id: binary_sensor.hallway_motion
      to: "on"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
    - delay:
        minutes: 5
    - action: light.turn_off
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}
