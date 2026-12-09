---
title: "割草机遇到错误"
condition: lawn_mower.is_encountering_an_error
domain: lawn_mower
description: "测试一个或多个割草机是否遇到错误。"
---

当一台或多台目标割草机当前处于错误状态时，**割草机遇到错误**条件通过。
当你希望自动化仅在问题仍然存在时才继续运行时，请使用它，例如在你发送重复提醒或保持警示灯亮起时。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **如果** 部分中，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **割草机遇到错误**。
5. 选择你要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你的割草机所在区域。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过如果** 下（参见[多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置割草机在条件通过之前必须保持在错误状态的时间。将其保留为零以仅检查当前状态。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当以多台割草机为目标时，控制结果如何合并。选择 **任意** 以在至少一台目标割草机处于错误状态时通过，或选择 **全部** 以仅在每台目标割草机都处于错误状态时通过。
For at least:
  description: 割草机在条件通过之前必须保持在错误状态的时间。将其保留为零以仅检查当前状态。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `lawn_mower.is_encountering_an_error`。一个基本示例如下所示：

{% example %}
condition: |
  condition: lawn_mower.is_encountering_an_error
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 当前处于错误状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多台割草机为目标时，控制结果如何合并。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    割草机在条件通过之前必须保持在错误状态的时间。
    接受诸如 `00:05:00` 的时长，表示五分钟。有关所有接受的格式列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="lawn mowers" %}
- 如果你想避免对自行清除的短暂错误采取行动，请使用 **至少持续**。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：在错误持续期间每 15 分钟发送一次提醒

如果割草机在首次警报后仍然卡住，请发送后续提醒，以免问题被遗忘。

- **触发器**：时间模式：每 15 分钟
- **条件**：割草机遇到错误
  - **目标**：后院割草机
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "重复错误提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Repeat the mower error reminder"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: lawn_mower.is_encountering_an_error
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The backyard mower is still reporting an
          error.
{% endexample %}

{% enddetails %}

### 自动化：在错误处于活动状态时保持门廊灯亮起

如果你在天黑后检查割草机，此自动化会在割草机仍在报告问题时保持门廊灯亮起。

- **触发器**：时间模式：每 10 分钟
- **条件**：割草机遇到错误
  - **目标**：后院割草机
  - **至少持续**：00:00:30
- **条件**：太阳已落山
- **动作**：打开灯

{% details "保持门廊灯亮起的 YAML 示例" %}

{% example %}
automation: |
  alias: "Keep the porch light on during mower errors"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  conditions:
    - condition: lawn_mower.is_encountering_an_error
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:00:30"
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
