---
title: "Arm alarm away"
action: alarm_control_panel.alarm_arm_away
domain: alarm_control_panel
description: "Arm an alarm control panel in away mode. Optionally provide a code if your alarm panel requires one."
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_home
---
**离家布防**动作会以离家模式布防您的警报控制面板。要出门上班？当您离开时，您的警报会自动全面锁定，在无人在家时保护所有地理位置区域。

此动作适用于 Home Assistant 中任何支持离家模式的警报控制面板 {% term entity %}。如果警报已处于离家布防状态，则调用该动作不会执行任何操作。

{% include actions/ui_header.md %}

要从自动化或脚本中以离家模式布防警报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建**以新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在**则执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择**离家布防**。
7. _可选_：如果您的警报面板需要代码，请输入**代码**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: The code to arm the alarm. Not every alarm panel requires a code for arming.
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，可通过 `alarm_control_panel.alarm_arm_away` 来引用此动作。一个基本示例如下：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_away
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这会以离家模式布防 `alarm_control_panel.home_alarm`，且无需代码。

如果您的警报面板需要代码，请将其包含在 `data` 部分中：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_away
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    The code to arm the alarm. Not every alarm panel requires a code for arming.
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- **离家布防**动作适用于 Home Assistant 中任何支持离家模式的警报控制面板 {% term entity %}。
- 离家模式通常会激活所有传感器和地理位置区域，包括室内移动传感器。请在无人在家时使用此模式。
- 是否需要代码取决于您的警报面板及其配置。
- 返回家中时如需撤防警报，请使用[撤防警报](/actions/alarm_control_panel.alarm_disarm/)。若要在留在家中的情况下布防，请使用[在家布防](/actions/alarm_control_panel.alarm_arm_home/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：使用代码以离家模式布防警报

使用 PIN 码以离家模式布防家庭警报。适合在出门前作为仪表盘磁贴上的快速动作使用。

- **动作**：离家布防
  - **目标**：家庭警报
  - **代码**：`1234`

{% details "YAML example for arming away with a code" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_away
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：所有人离开时布防警报

当最后一个人走出门时，以离家模式布防警报。这是一种确保您绝不会忘记设置警报的简单方法。

- **触发器**：地理位置区域占用已清空
  - **地理位置区域**：Home(`zone.home`)
- **动作**：离家布防
  - **目标**：家庭警报
  - **代码**：`1234`

{% details "YAML example for arming when everyone leaves" %}

{% example %}
automation: |
  alias: "Arm alarm when everyone leaves"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：每个工作日在设定时间离家布防

如果您每天在同一时间出门上班，可以在工作日早上 8:30 自动布防警报。

- **触发器**：时间：08:30
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **条件**：未检测到地理位置区域占用
  - **地理位置区域**：Home
- **动作**：离家布防
  - **目标**：家庭警报
  - **代码**：`1234`

{% details "YAML example for a scheduled workday arm" %}

{% example %}
automation: |
  alias: "Arm alarm on workday mornings"
  triggers:
    - trigger: time
      at: "08:30:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
