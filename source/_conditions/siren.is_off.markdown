---
title: "警报器已关闭"
condition: siren.is_off
domain: siren
description: "测试一个或多个警报器是否处于关闭状态。"
related_conditions:
  - siren.is_on
---

当自动化只应在警报器安静时继续运行时，**警报器已关闭**条件非常有用。您可以用它来确认重置已完成、避免在真实警报期间启动测试，或确保其他动作只在警报器停止后运行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择您要检查的内容。在 **By target** 下（参见[目标](#targets)），选择您的警报器所在的区域。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **Siren is off**。
6. 在 **Condition passes if** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**，以控制针对多个警报器时检查的行为方式。
7. 在 **For at least** 下，设置警报器必须保持关闭多长时间条件才会通过。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个警报器时，控制结果的组合方式。选择 **Any** 表示只要至少一个目标警报器关闭即通过，或选择 **All** 表示只有所有目标警报器都关闭才通过。
For at least:
  description: 警报器必须保持关闭多长时间条件才会通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `siren.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: siren.is_off
  target:
    entity_id: siren.entry
{% endexample %}

当 `siren.entry` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个警报器时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    警报器必须保持关闭多长时间条件才会通过。
    接受类似 `00:05:00` 的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="sirens" %}
- 使用 **All** 行为时，只有每个目标警报器在所选时间内都保持关闭，条件才会通过。
- 要检查警报器是否正在鸣响，请使用 [Siren is on](/home-assistant/conditions/siren.is_on/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：警报器保持关闭后确认警报已重置

解除警报后，您可能希望快速确认警报器确实已停止。此自动化会等待入口警报器保持关闭 30 秒，然后发送一条消息表示重置已完成。

- **触发器**：状态改变：Home alarm 变为 disarmed
- **条件**：Siren is off
  - **目标**：入口警报器
  - **For at least**：00:00:30
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a siren reset confirmation" %}

{% example %}
automation: |
  alias: "Confirm the siren has stopped"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: disarmed
  conditions:
    - condition: siren.is_off
      target:
        entity_id: siren.entry
      options:
        for: "00:00:30"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Alarm reset complete"
        message: >
          The entry siren has been off for
          30 seconds.
{% endexample %}

{% enddetails %}

### 自动化：仅当所有警报器都关闭时运行警报器测试

测试警报器很有用，但如果真实警报已经激活就不适合了。此自动化仅在所有目标警报器都已关闭时，在中午运行一次简短的警报器测试。

- **触发器**：时间：12:00
- **条件**：Siren is off
  - **目标**：所有警报器（按标签）
  - **Condition passes if**：All
- **动作**：打开警报器

{% details "YAML example for a siren test" %}

{% example %}
automation: |
  alias: "Siren test at noon"
  triggers:
    - trigger: time
      at: "12:00:00"
  conditions:
    - condition: siren.is_off
      target:
        label_id: house_sirens
      options:
        behavior: all
  actions:
    - action: siren.turn_on
      target:
        entity_id: siren.entry
      data:
        duration: 3
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
