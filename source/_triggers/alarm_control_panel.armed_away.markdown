---
title: "警报离家布防"
trigger: alarm_control_panel.armed_away
domain: alarm_control_panel
description: "当一个或多个警报切换为离家布防模式时触发。"
related_triggers:
  - alarm_control_panel.armed
  - alarm_control_panel.disarmed
---

**警报离家布防**（Alarm armed away）触发器在警报控制面板{% term entity %}切换为离家布防状态后触发。离家模式通常是所有人离开家时设置的全防护模式。使用此触发器来自动执行只应在家完全无人时发生的任务，例如关闭 HVAC 以节省能源、关闭车库门，或启动安防摄像头录制计划。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择警报面板所在的区域（例如走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**警报离家布防**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制多个警报面板作为目标时触发器的行为。
7. 在**至少持续**下，设置警报必须保持离家布防状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当多个警报面板作为目标时，控制触发器何时触发。选择**每个**表示任一目标面板离家布防时都触发，**首个**表示仅当组中第一个面板离家布防时触发，或**全部**表示仅在所有目标面板都离家布防后触发。
  required: false
  default: Each
For at least:
  description: 警报必须保持离家布防状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `alarm_control_panel.armed_away`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.armed_away
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 切换为离家布防状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当多个警报面板作为目标时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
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
- 离家模式通常意味着所有传感器都处于活动状态，包括室内移动传感器。如果你在家时只需要周界防护，请改用[警报在家布防](/home-assistant/triggers/alarm_control_panel.armed_home/)。
- 要在离家布防后警报被撤防时做出反应，请使用[警报撤防](/home-assistant/triggers/alarm_control_panel.disarmed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：离家布防时关闭 HVAC 并关闭车库

当警报以离家模式布防时，家中无人。通过关闭气候系统节省能源，并确保车库门已关闭。

- **触发器**：警报离家布防
  - **目标**：家庭警报面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：关闭恒温器
- **动作**：关闭遮罩
  - **目标**：车库门

{% details "离家布防时节能的 YAML 示例" %}

{% example %}
automation: |
  alias: "Save energy when armed away"
  triggers:
    - trigger: alarm_control_panel.armed_away
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.thermostat
    - action: cover.close_cover
      target:
        entity_id: cover.garage_door
{% endexample %}

{% enddetails %}

### 自动化：所有人离开时启动安防摄像头录制

当警报切换为离家模式时，在所有安防摄像头上开始录制，以便记录房屋无人期间发生的一切。

- **触发器**：警报离家布防
- **目标**：家庭警报面板
- **触发条件**：每个
- **至少持续**：00:00:00
- **动作**：打开开关
  - **目标**：安防摄像头（按标签）

{% details "离家布防时摄像头录制的 YAML 示例" %}

{% example %}
automation: |
  alias: "Record cameras when armed away"
  triggers:
    - trigger: alarm_control_panel.armed_away
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: switch.turn_on
      target:
        label_id: security_cameras
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
