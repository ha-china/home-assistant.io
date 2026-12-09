---
title: "报警控制器夜间布防"
trigger: alarm_control_panel.armed_night
domain: alarm_control_panel
description: "当一个或多个报警控制器进入夜间布防状态时触发。"
related_triggers:
  - alarm_control_panel.armed
  - alarm_control_panel.disarmed
---

**报警控制器夜间布防**触发器在报警控制器面板{% term entity %}切换到夜间布防状态后触发。夜间模式专为睡眠时段设计，保持周界传感器和选定的内部地理区域（zone）处于激活状态，同时允许在卧室和浴室内的活动。使用此触发器来启动睡前流程：关闭楼下的灯、调低恒温器温度，并发送晚安确认，让您安心入睡，知道家中安全无虞。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择报警面板所在的区域（area）（如走廊或玄关）。您也可以选择楼层、设备、特定实体（entity）或标签。
5. 从该目标显示的触发器中，选择**报警控制器夜间布防**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**首个**或**全部**，以控制当目标为多个报警面板时触发器的行为。
7. 在**至少持续**下，设置报警必须保持夜间布防状态多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个报警面板时，控制触发器何时触发。选择**每个**表示任一目标面板进入夜间布防时都触发，**首个**表示仅当组中第一个面板进入夜间布防时触发，**全部**表示仅在所有目标面板都进入夜间布防后触发。
  required: false
  default: Each
For at least:
  description: 报警必须保持夜间布防状态多长时间后触发器才触发。设置为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `alarm_control_panel.armed_night`。一个基本示例如下：

{% example %}
trigger: |
  trigger: alarm_control_panel.armed_night
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

每当 `alarm_control_panel.home_alarm` 切换到夜间布防状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个报警面板时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    触发前状态必须保持的时长。接受时长字符串，如 `00:05:00` 表示五分钟。所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 触发器仅在报警面板从已知的有效状态切换时触发。如果报警面板从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 夜间模式非常适合睡眠时段。如果您需要在白天仍活动时仅保护周界，[报警控制器在家布防](/home-assistant/triggers/alarm_control_panel.armed_home/)通常更合适。
- 要在早上报警撤防时做出反应，请使用[报警控制器撤防](/home-assistant/triggers/alarm_control_panel.disarmed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：报警夜间布防时启动睡前流程

当您在夜间模式下布防报警时，房屋会为睡眠做准备。楼下的灯关闭，恒温器调低到舒适的睡眠温度。

- **触发器**：报警控制器夜间布防
  - **目标**：家庭报警面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：关闭灯
  - **目标**：楼下的灯
- **动作**：设置恒温器目标温度
  - **目标温度**：`18`

{% details "睡前流程的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedtime routine on night arm"
  triggers:
    - trigger: alarm_control_panel.armed_night
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_off
      target:
        area_id: downstairs
    - action: climate.set_temperature
      target:
        entity_id: climate.thermostat
      data:
        temperature: 18
{% endexample %}

{% enddetails %}

### 自动化：夜间模式激活时打开走廊夜灯

昏暗的走廊灯让半夜去浴室更安全。当报警切换到夜间模式时，柔和的光线照亮道路，不会打扰任何人。

- **触发器**：报警控制器夜间布防
  - **目标**：家庭报警面板
  - **触发条件**：每个
  - **至少持续**：00:00:00
- **动作**：打开灯
  - **目标**：走廊的灯
  - **亮度**：`5` %

{% details "走廊夜灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Hallway night light on night arm"
  triggers:
    - trigger: alarm_control_panel.armed_night
      target:
        entity_id: alarm_control_panel.home_alarm
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 5
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
