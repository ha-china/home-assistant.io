---
title: "遥控器已开启"
condition: remote.is_on
domain: remote
description: "测试一个或多个遥控器是否已开启。"
related_conditions:
  - remote.is_off
---

当遥控器（remote）{% term entity %} 当前处于开启状态时，**遥控器已开启**条件通过。使用它可以限制自动化，使其仅在特定遥控器（或所有目标遥控器）已经处于活动状态时才运行。

当您指定多个遥控器时，该条件的**行为**选项控制检查结果如何组合。您可以要求任意一个目标遥控器处于开启状态，也可以要求所有遥控器都处于开启状态。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您要检查的遥控器。您也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**遥控器已开启**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
7. 在**至少持续**下，设置遥控器必须已开启多长时间。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当指定了多个遥控器时，控制结果如何组合。选择**任意**表示只要至少一个目标遥控器开启即通过，或选择**全部**表示只有所有目标遥控器都开启才通过。
For at least:
  description: 条件通过前遥控器必须已开启的时长。默认为零（无最短时长要求）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `remote.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: remote.is_on
  target:
    entity_id: remote.living_room
{% endexample %}

当客厅遥控器当前处于开启状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当指定了多个遥控器时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: |
    条件通过前遥控器必须已开启的时长。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 要求遥控器已开启至少五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="remotes" %}
- 若要改为在遥控器关闭时限制自动化，请使用[遥控器已关闭](/home-assistant/conditions/remote.is_off/)。
- 与[遥控器已开启](/home-assistant/triggers/remote.turned_on/)触发器配合使用，仅在发生开启状态转换时作出反应。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在客厅遥控器开启时发送媒体命令

当您按下仪表盘上的按钮时，仅在客厅遥控器当前处于开启状态时才转发媒体命令，以免命令丢失。

- **触发器**：状态已更改：仪表盘按钮被按下
- **条件**：遥控器已开启
  - **目标**：客厅遥控器
- **动作**：发送遥控器命令

{% details "受保护的媒体命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send media command only if remote is on"
  triggers:
    - trigger: state
      entity_id: input_button.send_play
  conditions:
    - condition: remote.is_on
      target:
        entity_id: remote.living_room
  actions:
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        command: play
{% endexample %}

{% enddetails %}

### 自动化：就寝时如果遥控器仍开启则发出警告

就寝时，如果家中任何遥控器已开启至少 10 分钟，则发送手机通知。

- **触发器**：时间：23:00
- **条件**：遥控器已开启
  - **目标**：所有遥控器（按标签）
  - **条件通过条件**：任意
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "就寝遥控器提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn at bedtime if a remote is still on"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: remote.is_on
      target:
        label_id: all_remotes
      options:
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A remote is still on. Tap to power it off."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
