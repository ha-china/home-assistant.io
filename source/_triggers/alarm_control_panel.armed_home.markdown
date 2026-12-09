---
title: "警报在家布防"
trigger: alarm_control_panel.armed_home
domain: alarm_control_panel
description: "当一个或多个警报进入在家布防模式时触发。"
related_triggers:
  - alarm_control_panel.armed
  - alarm_control_panel.disarmed
---

**警报在家布防**（Alarm armed home）触发器在警报控制面板{% term entity %}切换到在家布防状态后触发。在家模式通常会激活周界传感器（门窗），同时保持室内移动传感器不活动，因此您可以在室内自由活动。使用此触发器来运行当您在家但希望外部得到保护时应启动的自动化，例如锁上外门、调暗门廊灯，或发送周界已受保护的确认信息。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **Alarm armed home**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制当目标为多个警报面板时触发器的行为。
7. 在 **For at least** 下，设置警报必须保持在家布防状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个警报面板时，控制触发器何时触发。选择 **Each** 表示每次任何目标面板进入在家布防时都触发，**First** 表示仅当组中第一个面板进入在家布防时触发，或 **All** 表示仅在所有目标面板都进入在家布防后才触发。
  required: false
  default: Each
For at least:
  description: 警报必须保持在家布防状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `alarm_control_panel.armed_home`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.armed_home
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 切换到在家布防状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个警报面板时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发前状态必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在警报面板从已知的有效状态切换时触发。如果警报面板从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 在家模式保护周界同时允许室内活动。如果您希望所有传感器都激活的全面保护，请改用[警报离家布防](/home-assistant/triggers/alarm_control_panel.armed_away/)。
- 要在警报从在家模式撤防时做出反应，请使用[警报撤防](/home-assistant/triggers/alarm_control_panel.disarmed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：在家布防时锁上外门

当您在晚上将警报设为在家布防时，确保每扇外门自动锁上。您安心过夜，知道周界是安全的。

- **触发器**：警报在家布防
  - **目标**：家庭警报面板
  - **触发条件**：Each
  - **至少持续**：00:00:00
- **动作**：锁定锁
  - **目标**：所有外门

{% details "在家布防时锁门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock doors when armed home"
  triggers:
    - trigger: alarm_control_panel.armed_home
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: lock.lock
      target:
        label_id: exterior_doors
{% endexample %}

{% enddetails %}

### 自动化：周界布防时调暗门廊灯

当您将警报设为在家布防时，将门廊灯调暗至柔和的光亮。它保持足够的亮度照亮走道，同时表明房子在晚上已经锁好。

- **触发器**：警报在家布防
  - **目标**：家庭警报面板
  - **触发条件**：Each
  - **至少持续**：00:00:00
- **动作**：打开灯
  - **目标**：门廊灯
  - **亮度**：`20` %

{% details "调暗门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim porch lights on home arm"
  triggers:
    - trigger: alarm_control_panel.armed_home
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
      data:
        brightness_pct: 20
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
