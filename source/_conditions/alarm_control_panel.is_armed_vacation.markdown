---
title: "Alarm is armed vacation"
condition: alarm_control_panel.is_armed_vacation
domain: alarm_control_panel
description: "Tests if one or more alarms are armed in vacation mode."
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_disarmed
---
当有一个或多个警报控制面板 {% term entities %} 以度假模式布防时，**警报已布防度假**条件即通过。使用它可以跳过你外出时毫无意义的日常流程，例如阻止早晨唤醒自动化在空房子里打开灯光和暖气。你也可以反过来使用它：仅在警报处于度假模式时运行度假专用的自动化（例如随机开关灯光以模拟家中有人）。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择你的警报面板所在的区域（例如走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择**警报已布防度假**。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当目标为多个警报面板时检查的行为方式。
7. 在**至少持续**下，设置警报必须已处于此状态多长时间条件才能通过。保持为零则立即通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
条件通过条件：
  description: 当目标为多个警报面板时，控制结果的组合方式。选择**任意**，则只要至少一个目标警报已布防度假即通过；选择**全部**，则仅当所有目标警报都已布防度假时才通过。
至少持续：
  description: 警报必须已处于度假模式布防状态多长时间，条件才通过。设置为零则立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件称为 `alarm_control_panel.is_armed_vacation`。一个基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_armed_vacation
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前以度假模式布防时，此条件通过。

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
    警报必须已处于度假模式布防状态多长时间，条件才通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有接受格式的列表，请参阅[自动化和脚本中的时长](/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 温馨提示

{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 如果你想检查警报是否以任意模式布防（而不仅是度假模式），请使用[警报已布防](/conditions/alarm_control_panel.is_armed/)。
- 要检查相反的状态，请使用[警报已撤防](/conditions/alarm_control_panel.is_disarmed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：度假期间在晚上切换一盏灯

每天晚上，切换客厅灯的开或关，让房子看起来有人居住，但仅在警报以度假模式布防时执行。当你在家时，灯则遵循你的日常作息。

别忘了将它与一个用于关闭灯的自动化搭配使用，否则度假归来时你将面对高额的电费账单！

- **触发器**：时间
  - **时间**：08:30:00 PM
- **条件**：警报已布防度假
  - **目标**：走廊警报面板
- **动作**：切换灯

{% details "YAML example for an evening lamp toggle on vacation" %}

{% example %}
automation: |
  alias: "Simulate occupancy when on vacation"
  triggers:
    - trigger: time
      at: "20:30:00"
  conditions:
    - condition: alarm_control_panel.is_armed_vacation
      target:
        entity_id: alarm_control_panel.hallway
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room_lamp
{% endexample %}

{% enddetails %}

### 自动化：度假期间跳过早晨流程

你的早晨流程会打开灯光、启动咖啡机并调高暖气。在空房子里，这些都没有意义。添加一个"未布防度假"检查，让该流程只在你真正在家时运行。

- **触发器**：时间：工作日 06:30
- **条件**：非
  - **条件**：警报已布防度假
    - **目标**：家庭警报
- **动作**：运行早晨流程脚本

{% details "YAML example for skipping the morning routine on vacation" %}

{% example %}
automation: |
  alias: "Skip morning routine on vacation"
  triggers:
    - trigger: time
      at: "06:30:00"
  conditions:
    - condition: not
      conditions:
        - condition: alarm_control_panel.is_armed_vacation
          target:
            entity_id: alarm_control_panel.home_alarm
          options:
            behavior: any
  actions:
    - action: script.morning_routine
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
