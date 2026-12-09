---
title: "窗户处于打开状态"
condition: window.is_open
domain: window
description: "测试一个或多个窗户是否处于打开状态。"
related_conditions:
  - window.is_closed
---

当目标窗户当前处于打开状态时，**窗户处于打开状态**条件通过。当你希望自动化（automation）仅在有新鲜空气进入时继续执行，或者想在窗户仍开着的情况下离家前提醒某人时，可以使用此条件。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择窗户所在的区域（area），例如卧室或厨房。你也可以选择楼层、设备、特定实体（entity）或标签。
5. 在该目标显示的条件中，选择 **窗户处于打开状态**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制目标为多个窗户时检查的行为。
7. 在 **至少持续** 下，设置窗户必须已打开多长时间条件才通过。保持为零则立即通过。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个窗户时，控制结果的组合方式。选择 **任意** 表示至少有一个目标窗户打开即通过，或选择 **全部** 表示仅当所有目标窗户都打开时才通过。
  required: true
For at least:
  description: 窗户必须已打开多长时间条件才通过。设置为零则立即通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `window.is_open`。一个基本示例如下：

{% example %}
condition: |
  condition: window.is_open
  target:
    entity_id: binary_sensor.kitchen_window
{% endexample %}

当 `binary_sensor.kitchen_window` 当前处于打开状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个窗户时，控制结果的组合方式。接受 `all` 或 `any`。
  required: true
  type: string
  default: any
for:
  description: >
    窗户必须已打开多长时间条件才通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="window sensor or motorized window" example="binary_sensor.living_room_window" %}

{% include conditions/behavior.md %}

## 了解更多

- 目标必须是带有窗户设备类别的二进制传感器或窗帘（cover）。
{% include conditions/unavailable_targets.md entities="windows" %}
- 要检查相反的状态，请使用[窗户处于关闭状态](/home-assistant/conditions/window.is_closed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：就寝时如果楼下任何窗户仍打开则获取提醒

就寝时，提醒可以帮助你在锁门过夜前注意到打开的窗户。

- **触发器**：时间：22:30
- **条件**：窗户处于打开状态
  - **目标**：楼下窗户标签
  - **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a bedtime open-window reminder" %}

{% example %}
automation: |
  alias: "Remind me if a downstairs window is open at bedtime"
  triggers:
    - trigger: time
      at: "22:30:00"
  conditions:
    - condition: window.is_open
      target:
        label_id: downstairs_windows
      options:
        behavior: any
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Window still open"
        message: "At least one downstairs window is still open."
{% endexample %}

{% enddetails %}

### 自动化：如果屋顶窗户已打开 10 分钟则关闭暖气

如果电动屋顶窗户已打开一段时间，关闭暖气有助于避免浪费能源。

- **触发器**：时间模式
  - **分钟**：`/10`
- **条件**：窗户处于打开状态
  - **目标**：卧室屋顶窗户窗帘
  - **至少持续**：00:10:00
- **动作**：关闭恒温器
  - **目标**：卧室恒温器

{% details "YAML example for turning off heating when a roof window stays open" %}

{% example %}
automation: |
  alias: "Turn off heating if the roof window stays open"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  conditions:
    - condition: window.is_open
      target:
        entity_id: cover.bedroom_roof_window
      options:
        for: "00:10:00"
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.bedroom
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
