---
title: "Alarm is disarmed"
condition: alarm_control_panel.is_disarmed
domain: alarm_control_panel
description: "测试一个或多个警报是否已撤防。"
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_triggered
---
当一台或多台警报控制面板 {% term entities %} 当前处于撤防状态时，**警报已撤防**条件即通过。使用此条件可确保欢迎回家例程仅在警报已关闭时才运行，这样当警报仍处于激活状态时，灯光和音乐保持安静。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择**警报已撤防**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当目标为多个警报面板时检查的行为方式。
7. 在**至少持续**下，设置警报必须已撤防多长时间后条件才能通过。将其保持为零可立即通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
条件通过条件:
  description: 当目标为多个警报面板时，控制结果的组合方式。选择**任意**，则只要至少有一个目标警报已撤防即通过；或选择**全部**，则仅当每个目标警报都已撤防时才通过。
至少持续:
  description: 警报必须已撤防多长时间后条件才能通过。设置为零可立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件称为 `alarm_control_panel.is_disarmed`。基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_disarmed
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前处于撤防状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个警报面板时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    警报必须已撤防多长时间后条件才能通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 温馨提示

{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 要检查警报是否处于任意布防模式，请使用[警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)。
- 要检查警报是否正处于触发状态，请使用[警报已触发](/home-assistant/conditions/alarm_control_panel.is_triggered/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当有人到家时运行欢迎回家例程

当有人到家时，打开玄关灯并开始播放音乐，但仅在警报已撤防的情况下才执行。如果警报仍处于布防状态，则此人可能还没有进入。

- **触发器**：状态改变
  - **实体**：Jane
  - **到**：家
- **条件**：警报已撤防
- **目标**：走廊警报面板
- **条件通过条件**：任意
- **动作**：打开灯
- **动作**：播放媒体

{% details "YAML example for a welcome-home routine gated on disarmed alarm" %}

{% example %}
automation: |
  alias: "Welcome home when alarm disarmed"
  triggers:
    - trigger: state
      entity_id: person.jane
      to: home
  conditions:
    - condition: alarm_control_panel.is_disarmed
      target:
        entity_id: alarm_control_panel.hallway
      options:
        behavior: any
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entryway
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room
      data:
        media_content_id: "media-source://radio/favorite"
        media_content_type: music
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
