---
title: "警报已触发"
condition: alarm_control_panel.is_triggered
domain: alarm_control_panel
description: "测试一个或多个警报是否已触发。"
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_disarmed
---

当有一个或多个警报控制面板{% term entities %}处于已触发状态时，**警报已触发**条件通过。使用它来控制应急响应的执行，使警报器和通知仅在警报确实响起时才发送，从而避免在情况已经解决后触发错误的后续动作。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你的警报面板所在的区域（例如走廊或入口）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **警报已触发**。
6. 在 **条件通过如果** 下（参见[多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当以多个警报面板为目标时该检查的行为方式。
7. 在 **至少持续** 下，设置警报在条件通过之前必须处于已触发状态的时长。保留为零即可立即通过。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个警报面板为目标时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标警报已触发即通过，选择 **全部** 表示仅当所有目标警报均已触发时才通过。
For at least:
  description: 警报在条件通过之前必须处于已触发状态的时长。设置为零即可立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，请将此条件引用为 `alarm_control_panel.is_triggered`。一个基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_triggered
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前处于已触发状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个警报面板为目标时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    警报在条件通过之前必须处于已触发状态的时长。接受类似 `00:05:00`（五分钟）的时长字符串。有关所有接受的格式列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 要检查警报是否布防，请使用[警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)。
- 要检查相反的状态，请使用[警报已撤防](/home-assistant/conditions/alarm_control_panel.is_disarmed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：按下紧急按钮时发送紧急通知

当按下紧急按钮时，发送带有警报状态的紧急推送通知，但仅在警报确实已触发时才发送。这可防止在警报处于正常状态时因误按按钮而产生错误警报。

- **触发器**：状态改变：紧急按钮被按下
- **条件**：警报已触发
  - **目标**：走廊警报面板
  - **条件通过如果**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "以警报已触发为条件的紧急通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Emergency notification on panic button"
  triggers:
    - trigger: state
      entity_id: input_button.panic
  conditions:
    - condition: alarm_control_panel.is_triggered
      target:
        entity_id: alarm_control_panel.hallway
      options:
        behavior: any
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Alarm triggered"
        message: >
          The alarm has been triggered.
          Check the cameras immediately.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
