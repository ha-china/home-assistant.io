---
title: "警报已设为离家布防"
condition: alarm_control_panel.is_armed_away
domain: alarm_control_panel
description: "检查一个或多个警报是否处于离家模式布防状态。"
related_conditions:
  - alarm_control_panel.is_armed
  - alarm_control_panel.is_disarmed
---

当有一个或多个警报控制面板{% term entities %}处于离家模式布防状态时，**警报已设为离家布防**条件通过。可以用它来阻止在空无一人的房屋中毫无意义的自动化，例如跳过温控器日程、暂缓回家照明，或暂停扫地机器人。反过来，也可以用它来_启用_仅在离家时运行的自动化，例如在无人在家时将暖气调低到节能温度以节省能源。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分中，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择你的警报面板所在的区域（例如你的走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **警报已设为离家布防**。
6. 在 **条件通过如果** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**，以控制当以多个警报面板为目标时检查的行为方式。
7. 在 **持续至少** 下，设置警报必须处于此状态多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个警报面板为目标时，控制结果如何组合。选择 **任意** 表示只要至少有一个目标警报处于离家布防状态即通过，选择 **全部** 表示仅当所有目标警报都处于离家布防状态时才通过。
For at least:
  description: 警报必须处于离家模式布防状态多长时间后条件才通过。设置为零即可立即通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `alarm_control_panel.is_armed_away`。一个基本示例如下：

{% example %}
condition: |
  condition: alarm_control_panel.is_armed_away
  target:
    entity_id: alarm_control_panel.hallway
{% endexample %}

当走廊警报面板当前处于离家模式布防状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个警报面板为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    警报必须处于离家模式布防状态多长时间后条件才通过。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

{% include conditions/unavailable_targets.md entities="alarm panels" %}
- 如果你想检查警报是否处于任意模式的布防状态（而不仅是离家模式），请使用[警报已布防](/home-assistant/conditions/alarm_control_panel.is_armed/)。
- 要检查相反的状态，请使用[警报已撤防](/home-assistant/conditions/alarm_control_panel.is_disarmed/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：检测到漏水且无人在家时调低温控器

当漏水传感器检测到漏水时，将温控器调低以防止进一步损坏，但仅在警报处于离家模式布防状态时执行。如果有人在家，应由他们自行处理。

- **触发器**：状态变化
  - **实体**：漏水传感器
  - **变为**：开启
- **条件**：警报已设为离家布防
- **目标**：走廊警报面板
- **条件通过如果**：任意
- **动作**：设置温控器目标温度
  - **目标**：温控器
  - **温度**：`15`

{% details "离家时因漏水调低温控器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower thermostat on leak when away"
  triggers:
    - trigger: state
      entity_id: binary_sensor.basement_water_leak
      to: "on"
  conditions:
    - condition: alarm_control_panel.is_armed_away
      target:
        entity_id: alarm_control_panel.hallway
      options:
        behavior: any
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.thermostat
      data:
        temperature: 15
{% endexample %}

{% enddetails %}

### 自动化：无人在家时跳过温控器日程

你的温控器通常全天遵循舒适日程。当警报处于离家布防状态时，没有必要对空无一人的房屋进行加热或制冷。此自动化在应用日程温度之前检查离家状态，在有人回家之前节省能源。

- **触发器**：时间：07:00（早晨日程）
- **条件**：非
  - **条件**：警报已设为离家布防
    - **目标**：家庭警报
- **动作**：设置温控器目标温度
  - **目标温度**：`21`°C

{% details "离家时跳过温控器日程的 YAML 示例" %}

{% example %}
automation: |
  alias: "Skip heating schedule when away"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: not
      conditions:
        - condition: alarm_control_panel.is_armed_away
          target:
            entity_id: alarm_control_panel.home_alarm
          options:
            behavior: any
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room
      data:
        temperature: 21
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
