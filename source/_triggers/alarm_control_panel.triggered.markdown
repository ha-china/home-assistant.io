---
title: "Alarm triggered"
trigger: alarm_control_panel.triggered
domain: alarm_control_panel
description: "Triggers when one or more alarms become triggered."
related_triggers:
  - alarm_control_panel.disarmed
  - alarm_control_panel.armed
---
**警报已触发**触发器会在警报控制面板 {% term entity %} 进入已触发状态的瞬间触发。该状态意味着有情况触发了警报，无论是门被打开、窗户被打破，还是受保护区域内检测到移动。使用此触发器可立即采取行动：让所有灯光闪烁红色、鸣响警笛、向每位家庭成员发送紧急通知，或让安防摄像头开始录制。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分中，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**警报已触发**。
6. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制当目标为多个警报面板时触发器的行为方式。
7. 在**至少持续**下，设置警报必须保持已触发状态多长时间后触发器才会触发。将其保持为零可立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
触发时机:
  description: 当目标为多个警报面板时，控制触发器何时触发。选择**每个**，则任何目标面板每次触发时都会触发；选择**首个**，仅当组中的第一个面板触发时触发；或选择**全部**，仅在所有目标面板都触发后才触发。
  required: false
  default: Each
至少持续:
  description: 警报必须保持已触发状态多长时间后触发器才会触发。设置为零可立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器称为 `alarm_control_panel.triggered`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.triggered
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 进入已触发状态时都会触发。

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
    触发前状态必须保持的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 温馨提示

- 该触发器仅在警报面板从已知的有效状态发生转换时才会触发。如果警报面板从不可用(`unavailable`)或未知状态(`unknown`)恢复，触发器不会因该恢复而触发。
- 为了最大程度的安全，请将**至少持续**时长保持为零，使自动化无延迟地触发。警报响起时，每一秒都至关重要。
- 若要在警报触发事件后警报被撤防时做出响应，请使用[警报已撤防](/triggers/alarm_control_panel.disarmed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：警报触发时闪烁灯光并发送紧急通知

警报刚刚响起。家中的每盏灯都会闪烁红光，您的手机会收到一条能穿透静音模式的紧急通知。无论您是在楼上睡觉还是外出上班，都会立即知道有情况触发了警报。

- **触发器**：警报已触发
  - **目标**：家庭警报面板
  - **触发时机**：每个
  - **至少持续**：00:00:00
- **动作**：打开灯
  - **目标**：所有灯（按标签）
  - **颜色名称**：红色
  - **闪烁**：长
- **动作**：发送通知消息
  - **目标**：我的设备(`notify.my_device`)

{% details "YAML example for alarm triggered alert" %}

{% example %}
automation: |
  alias: "Alert on alarm trigger"
  triggers:
    - trigger: alarm_control_panel.triggered
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        label_id: all_lights
      data:
        color_name: red
        flash: long
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Alarm triggered!"
        message: >
          Your home alarm has been triggered.
          Check your cameras immediately.
{% endexample %}

{% enddetails %}

### 自动化：鸣响警笛并开始录制摄像头

当警报触发时，启动警笛并让所有安防摄像头开始录制。警笛可以威慑入侵者，摄像头录像则为您提供所发生事件的证据。

- **触发器**：警报已触发
  - **目标**：家庭警报面板
  - **触发时机**：每个
  - **至少持续**：00:00:00
- **动作**：打开警笛
  - **目标**：家庭警报警笛
- **动作**：打开开关
  - **目标**：安防摄像头（按标签）

{% details "YAML example for siren and camera recording" %}

{% example %}
automation: |
  alias: "Siren and cameras on alarm trigger"
  triggers:
    - trigger: alarm_control_panel.triggered
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: siren.turn_on
      target:
        entity_id: siren.home_alarm
    - action: switch.turn_on
      target:
        label_id: security_cameras
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
