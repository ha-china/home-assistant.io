---
title: "大门已关闭"
trigger: gate.closed
domain: gate
description: "当一扇或多扇大门关闭时触发。"
related_triggers:
  - gate.opened
---

**大门已关闭**（Gate closed）触发器在目标大门变为关闭状态时触发。当你希望自动化（automation）等到入口重新安全后才运行时，可以使用它。

此触发器适用于重新关闭灯光、确认大门已完成关闭，或启动只应在大门关上之后才执行的例程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **大门已关闭**。
5. 选择要监控的对象。在 **按目标**（By target）下（参见[目标](#targets)），选择大门所在的区域（area），例如车道或庭院。你也可以选择楼层、设备、特定实体（entity）或标签（label）。
6. 在 **触发条件**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**（Each）、**第一个**（First）或 **全部**（All）。
7. 在 **至少持续**（For at least）下，输入大门必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多扇大门时，控制触发器何时触发。选择 **每个**（Each）表示任意一扇目标大门关闭时都触发，**第一个**（First）表示仅在第一扇目标大门关闭时触发，或 **全部**（All）表示仅在所有目标大门都关闭后触发。
  required: false
For at least:
  description: 大门必须保持关闭多长时间后触发器才触发。设为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `gate.closed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: gate.closed
  target:
    entity_id: cover.driveway_gate
{% endexample %}

当 `cover.driveway_gate` 关闭时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多扇大门时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    大门必须保持关闭多长时间后触发器才触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="motorized gate" example="cover.driveway_gate" %}

{% include triggers/behavior.md %}

## 良好实践

- 使用设备类别为大门（gate）的盖板（cover）实体。
- 如果大门从 **不可用**（Unavailable）或 **未知**（Unknown）状态恢复，该恢复不算作大门关闭。
- **至少持续** 选项只有在大门在你设置的整个时间段内保持关闭时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：大门关闭 2 分钟后关闭车道灯光

如果你的车道灯光在大门打开时亮起，此自动化会在大门保持关闭 2 分钟后将其关闭。这样你有足够的时间停车并走进屋内。

- **触发器**：大门已关闭
   - **目标**：车道大门
   - **至少持续**：00:02:00
- **动作**：关闭灯光

{% details "大门关闭后关闭车道灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off driveway lights after the gate closes"
  triggers:
    - trigger: gate.closed
      target:
        entity_id: cover.driveway_gate
      options:
        for: "00:02:00"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.driveway
{% endexample %}

{% enddetails %}

### 自动化：庭院大门关闭后锁上侧门

如果你通常从庭院大门进出，可能希望侧门只在大门重新关上后才上锁。此自动化会等待大门关闭，然后锁上门。

- **触发器**：大门已关闭
   - **目标**：庭院大门
- **动作**：上锁

{% details "大门关闭后锁上侧门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the side door after the courtyard gate closes"
  triggers:
    - trigger: gate.closed
      target:
        entity_id: cover.courtyard_gate
  actions:
    - action: lock.lock
      target:
        entity_id: lock.side_door
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
