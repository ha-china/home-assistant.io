---
title: "窗户已关闭"
condition: window.is_closed
domain: window
description: "测试一个或多个窗户是否已关闭。"
related_conditions:
  - window.is_open
---

当目标窗户当前处于关闭状态时，**窗户已关闭**条件通过。当你想在锁门、布防警报、重新开启供暖之前确保房屋已关好，或者只在窗户已保持关闭一段时间后才继续执行时，可以使用此条件。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择窗户所在的区域，例如卧室或厨房。你也可以选择楼层、设备、特定实体或标签。
5. 在该目标显示的条件中，选择**窗户已关闭**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制针对多个窗户时检查的行为方式。
7. 在**至少持续**下，设置窗户必须已关闭多长时间条件才通过。保持为零则立即通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当针对多个窗户时，控制结果的组合方式。选择**任意**表示只要至少一个目标窗户关闭即通过，或选择**全部**表示只有所有目标窗户都关闭才通过。
  required: true
For at least:
  description: 窗户必须已关闭多长时间条件才通过。设置为零则立即通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `window.is_closed`。一个基本示例如下：

{% example %}
condition: |
  condition: window.is_closed
  target:
    entity_id: binary_sensor.bedroom_window
{% endexample %}

当 `binary_sensor.bedroom_window` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个窗户时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    窗户必须已关闭多长时间条件才通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="window sensor or motorized window" example="binary_sensor.living_room_window" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是具有窗户设备类别的二进制传感器或卷帘（cover）。
{% include conditions/unavailable_targets.md entities="windows" %}
- 要检查相反的状态，请使用[窗户已打开](/home-assistant/conditions/window.is_open/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当楼下所有窗户都已关闭时，在夜间锁上前门

在夜间锁门之前，你可以检查楼下的每个窗户是否已经关好。

- **触发器**：时间：23:00
- **条件**：窗户已关闭
- **目标**：楼下窗户标签
- **条件通过条件**：全部
- **动作**：锁定锁
  - **目标**：前门锁

{% details "YAML example for locking up after all windows are closed" %}

{% example %}
automation: |
  alias: "Lock the front door when all downstairs windows are closed"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: window.is_closed
      target:
        label_id: downstairs_windows
      options:
        behavior: all
        for: "00:00:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

### 自动化：仅当窗户已关闭 15 分钟后，才重新启动卧室空调

如果你使用电动卧室窗户来自然降温，你可能只想在窗户关闭一段时间后才重新开启卧室空调。

- **触发器**：时间模式
  - **分钟**：`/15`
- **条件**：窗户已关闭
  - **目标**：卧室天窗卷帘
  - **至少持续**：00:15:00
- **动作**：开启恒温器
  - **目标**：卧室空调

{% details "YAML example for restarting the bedroom air conditioner after the window stays closed" %}

{% example %}
automation: |
  alias: "Restart bedroom air conditioner after the window stays closed"
  triggers:
    - trigger: time_pattern
      minutes: "/15"
  conditions:
    - condition: window.is_closed
      target:
        entity_id: cover.bedroom_roof_window
      options:
        for: "00:15:00"
  actions:
    - action: climate.turn_on
      target:
        entity_id: climate.bedroom
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
