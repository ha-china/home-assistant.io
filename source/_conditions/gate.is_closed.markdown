---
title: "门已关闭"
condition: gate.is_closed
domain: gate
description: "测试一扇或多扇门是否已关闭。"
related_conditions:
  - gate.is_open
---

当一扇或多扇目标门当前处于关闭状态时，**门已关闭**条件通过。当自动化应仅在门关闭后才继续时，可使用此条件。

此条件适用于安全检查以及仅应在出入口已受保护时才运行的例行流程，例如给住宅布防或启动灌溉。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中，搜索并选择 **门已关闭**。
5. 选择要检查的内容。在 **按目标**（参见[目标](#targets)）下，选择您的门所在的区域，例如您的车道或庭院。您也可以选择楼层、设备、特定实体或标签。
6. 在 **通过条件**（参见[行为](#behavior-with-multiple-targets)）下，选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，输入条件通过前门必须保持关闭的时间长度。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
通过条件:
  description: 当以多扇门为目标时，控制结果如何组合。选择 **任意** 表示至少一扇目标门关闭时通过，或选择 **全部** 表示仅当每扇目标门都关闭时才通过。
至少持续:
  description: 条件通过前门必须保持关闭的时间长度。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `gate.is_closed`。一个基本示例如下：

{% example %}
condition: |
  condition: gate.is_closed
  target:
    entity_id: cover.driveway_gate
{% endexample %}

当 `cover.driveway_gate` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多扇门为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    条件通过前门必须保持关闭的时间长度。有关所有可接受格式的列表，请参阅[自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="motorized gate" example="cover.driveway_gate" %}

{% include conditions/behavior.md %}

## 注意事项

- 目标必须是具有门设备类别的 cover 实体。
{% include conditions/unavailable_targets.md entities="gates" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在每扇门都关闭时于夜间给住宅布防

在就寝时，此自动化仅在车道门和庭院门都关闭时才给住宅布防。这样可以避免在出入口仍然开放时给住宅布防。

- **触发器**：时间
- **条件**：门已关闭
   - **目标**：车道门和庭院门
   - **通过条件**：全部
- **动作**：离家布防报警
  - **目标**：家庭报警器

{% details "YAML example for arming only after all gates are closed" %}

{% example %}
automation: |
  alias: "Arm the house only when all gates are closed"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: gate.is_closed
      target:
        entity_id:
          - cover.driveway_gate
          - cover.courtyard_gate
      options:
        behavior: all
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

### 自动化：仅在侧门已关闭 5 分钟后启动灌溉

如果早上经常有人从侧门经过，此自动化会等到门保持关闭 5 分钟后才打开灌溉。这有助于避免喷到仍在使用通道的人。

- **触发器**：时间
- **条件**：门已关闭
   - **目标**：侧门
   - **至少持续**：00:05:00
- **动作**：打开开关
  - **目标**：花园灌溉

{% details "YAML example for waiting to start irrigation" %}

{% example %}
automation: |
  alias: "Start irrigation only after the side gate is closed"
  triggers:
    - trigger: time
      at: "06:00:00"
  conditions:
    - condition: gate.is_closed
      target:
        entity_id: cover.side_gate
      options:
        behavior: any
        for: "00:05:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.garden_irrigation
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
