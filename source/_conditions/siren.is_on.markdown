---
title: "警报器已开启"
condition: siren.is_on
domain: siren
description: "测试一个或多个警报器是否已开启。"
related_conditions:
  - siren.is_off
---

当自动化应仅在警报器（siren）鸣响期间继续运行时，**警报器已开启**条件非常有用。您可以用它来发送重复提醒、在设定时间后停止警报器，或确保后续动作仅在警报器仍处于开启状态时才运行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择您要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择您的警报器所在的区域。您也可以选择楼层、设备、特定实体或标签。
5. 在该目标显示的条件中，选择 **警报器已开启**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制针对多个警报器时检查的行为方式。
7. 在 **至少持续** 下，设置警报器必须保持开启多长时间条件才通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个警报器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标警报器开启即通过，或选择 **全部** 表示只有所有目标警报器都开启才通过。
For at least:
  description: 警报器必须保持开启多长时间条件才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `siren.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: siren.is_on
  target:
    entity_id: siren.patio
{% endexample %}

当 `siren.patio` 当前处于开启状态时，此条件通过。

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
    警报器必须保持开启多长时间条件才通过。
    接受类似 `00:05:00` 的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="sirens" %}
- 使用 **全部** 行为时，只有每个目标警报器都在所选时间内保持开启，条件才通过。
- 要检查警报器是否未在鸣响，请使用[警报器已关闭](/home-assistant/conditions/siren.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在警报器仍开启时发送提醒

如果警报器持续鸣响，很容易错过第一次警报并忘记再次检查。此自动化每分钟运行一次，仅在露台警报器已持续开启至少 5 分钟时才发送提醒。

- **触发器**：时间模式：每分钟
- **条件**：警报器已开启
  - **目标**：露台警报器
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a siren reminder" %}

{% example %}
automation: |
  alias: "Remind me while the patio siren is on"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: siren.is_on
      target:
        entity_id: siren.patio
      options:
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Siren still on"
        message: >
          The patio siren has been on for
          at least 5 minutes.
{% endexample %}

{% enddetails %}

### 自动化：警报解除时关闭警报器

当您解除警报时，通常也希望噪音停止。此自动化仅在警报控制面板切换到已解除状态时入口警报器仍处于开启状态的情况下，才将其关闭。

- **触发器**：状态改变：Home alarm 变为 disarmed
- **条件**：警报器已开启
  - **目标**：入口警报器
- **动作**：关闭警报器

{% details "YAML example for silencing the siren after disarming" %}

{% example %}
automation: |
  alias: "Turn off the siren when the alarm is disarmed"
  triggers:
    - trigger: state
      entity_id: alarm_control_panel.home_alarm
      to: disarmed
  conditions:
    - condition: siren.is_on
      target:
        entity_id: siren.entry
  actions:
    - action: siren.turn_off
      target:
        entity_id: siren.entry
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
