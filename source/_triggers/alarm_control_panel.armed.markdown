---
title: "警报已布防"
trigger: alarm_control_panel.armed
domain: alarm_control_panel
description: "当一个或多个警报布防时触发，无论布防模式如何。"
related_triggers:
  - alarm_control_panel.armed_away
  - alarm_control_panel.armed_home
  - alarm_control_panel.armed_night
  - alarm_control_panel.armed_vacation
---

**警报已布防**（Alarm armed）触发器在警报控制面板{% term entity %}布防后触发，无论布防模式如何。它涵盖离家、在家、夜间、度假以及您的警报支持的任何其他布防状态。当您希望单个自动化在房屋被布防的瞬间做出响应时使用它，例如关闭所有灯光、锁定前门，或向手机发送警报已设置的快速确认。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **Alarm armed**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制当目标为多个警报面板时触发器的行为。
7. 在 **For at least** 下，设置警报必须保持布防多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个警报面板时，控制触发器何时触发。选择 **Each** 表示每次任何目标面板布防时都触发，**First** 表示仅当组中第一个面板布防时触发，或 **All** 表示仅在所有目标面板都布防后才触发。
  required: false
  default: Each
For at least:
  description: 警报必须保持布防多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `alarm_control_panel.armed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.armed
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 转换到任何布防状态时都会触发。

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
    状态在触发前必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 良好实践

- 触发器仅在警报面板从已知的有效状态转换时触发。如果警报面板从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 此触发器响应_任何_布防模式。如果您只想对特定模式做出反应，请改用[离家布防](/home-assistant/triggers/alarm_control_panel.armed_away/)、[在家布防](/home-assistant/triggers/alarm_control_panel.armed_home/)、[夜间布防](/home-assistant/triggers/alarm_control_panel.armed_night/)或[度假布防](/home-assistant/triggers/alarm_control_panel.armed_vacation/)。
- 将此触发器与通知动作配对，以便无论使用何种模式，只要有人布防警报，就确认警报已设置。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：警报布防时锁定前门并关闭客厅灯光

当有人以任何模式布防警报时，房屋进入锁定状态。前门上锁，客厅灯光关闭，您会收到一切已安全的快速确认。

- **触发器**：警报已布防
  - **目标**：家庭警报面板
  - **触发时机**：Each
  - **至少持续**：00:00:00
- **动作**：锁定锁
  - **目标**：前门
- **动作**：关闭灯
  - **目标**：客厅灯光

{% details "YAML example for locking down on arm" %}

{% example %}
automation: |
  alias: "Lock down when alarm is armed"
  triggers:
    - trigger: alarm_control_panel.armed
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
    - action: light.turn_off
      target:
        area_id: living_room
{% endexample %}

{% enddetails %}

### 自动化：任何警报布防时发送确认通知

您想知道警报已设置，尤其是当家中其他人布防时。此自动化会在家中任何警报面板布防的瞬间向您的手机发送快速通知。

- **触发器**：警报已布防
  - **目标**：所有警报面板（按标签）
  - **触发时机**：Each
  - **至少持续**：00:00:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for arm confirmation notification" %}

{% example %}
automation: |
  alias: "Confirm alarm armed"
  triggers:
    - trigger: alarm_control_panel.armed
      target:
        label_id: alarm_panels
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The alarm has been armed."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
