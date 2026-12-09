---
title: "遥控器已关闭"
condition: remote.is_off
domain: remote
description: "测试一个或多个遥控器是否处于关闭状态。"
related_conditions:
  - remote.is_on
---

当遥控器（remote）{% term entity %} 当前处于关闭状态时，**遥控器已关闭**条件通过。使用它来限制自动化，使其仅在特定遥控器（或所有目标遥控器）已经处于非活动状态时才运行。

当您以多个遥控器为目标时，条件的**行为**选项控制检查结果如何组合。您可以要求任意一个目标遥控器处于关闭状态，也可以要求所有遥控器都处于关闭状态。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 选择您要检查的内容。在 **By target** 下（参见[目标](#targets)），选择您要检查的遥控器。您也可以选择区域、楼层、设备或标签。
5. 从该目标显示的条件中，选择 **Remote is off**。
6. 在 **Condition passes if** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Any** 或 **All**。
7. 在 **For at least** 下，设置遥控器必须已关闭多长时间。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个遥控器为目标时，控制结果如何组合。选择 **Any** 表示只要至少一个目标遥控器处于关闭状态即通过，或选择 **All** 表示仅当所有目标遥控器都处于关闭状态时才通过。
For at least:
  description: 遥控器必须已关闭多长时间条件才通过。默认为零（无最短时长要求）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `remote.is_off`。一个基本示例如下：

{% example %}
condition: |
  condition: remote.is_off
  target:
    entity_id: remote.living_room
{% endexample %}

当客厅遥控器当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个遥控器为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: |
    遥控器必须已关闭多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 要求遥控器已关闭至少五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="remotes" %}
- 若要改为在遥控器处于开启状态时限制自动化，请使用[遥控器已开启](/home-assistant/conditions/remote.is_on/)。
- 与[遥控器已关闭](/home-assistant/triggers/remote.turned_off/)触发器配合使用，仅在发生关闭转换时作出反应。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当所有遥控器都关闭时才运行就寝场景

当就寝场景运行时，除非家中所有遥控器都已关闭，否则将跳过该场景，这样场景就不会打扰仍在观看内容的人。

- **触发器**：时间：23:00
- **条件**：遥控器已关闭
  - **目标**：所有遥控器（按标签）
  - **Condition passes if**：All
- **动作**：激活场景
  - **目标**：就寝场景

{% details "YAML example for a guarded bedtime scene" %}

{% example %}
automation: |
  alias: "Bedtime scene only if every remote is off"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: remote.is_off
      target:
        label_id: all_remotes
      options:
        behavior: all
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.bedtime
{% endexample %}

{% enddetails %}

### 自动化：仅在客厅遥控器处于关闭状态时于早晨将其打开

当您的早晨例程运行时，如果客厅遥控器关闭还不到一分钟，这将避免再次发送开机命令。

- **触发器**：时间：07:00
- **条件**：遥控器已关闭
  - **目标**：客厅遥控器
  - **For at least**：00:01:00
- **动作**：通过遥控器打开
  - **目标**：客厅遥控器

{% details "YAML example for a guarded morning power-on" %}

{% example %}
automation: |
  alias: "Power on living room remote at 07:00 if off"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: remote.is_off
      target:
        entity_id: remote.living_room
      options:
        for: "00:01:00"
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
