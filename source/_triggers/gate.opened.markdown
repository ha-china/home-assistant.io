---
title: "大门已打开"
trigger: gate.opened
domain: gate
description: "当一扇或多扇大门打开时触发。"
related_triggers:
  - gate.closed
---

**大门已打开**触发器在目标大门变为打开状态时触发。当你希望 Home Assistant 在车道、庭院或社区大门一打开就做出反应时，可以使用它。

此触发器适用于回家照明、安全通知，以及应在大门一打开让你进入房产时就立即开始的日常流程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**大门已打开**。
5. 选择你要监控的对象。在**按目标**下（参见[目标](#targets)），选择大门所在的区域，例如你的车道或庭院。你也可以选择楼层、设备、特定实体（entity）或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，输入大门必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多扇大门时，控制触发器何时触发。选择**每个**表示任一目标大门打开时都触发，**第一个**表示仅在第一扇目标大门打开时触发，**全部**表示仅在所有目标大门都打开后触发。
  required: false
For at least:
  description: 大门必须保持打开多长时间后触发器才会触发。设为零则立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `gate.opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: gate.opened
  target:
    entity_id: cover.driveway_gate
{% endexample %}

当 `cover.driveway_gate` 打开时触发。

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
    大门必须保持打开多长时间后触发器才会触发。
    接受时长值，例如 `00:00:10` 表示 10 秒。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="motorized gate" example="cover.driveway_gate" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用设备类别为大门（gate）的实体（entity）。
- 如果大门从**不可用**或**未知**状态恢复，该恢复不算作大门打开。
- **至少持续**选项只有在大门在你设置的整个时间段内保持打开时才会触发自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：天黑后大门打开时打开车道灯

如果你在日落后回家，此自动化会在大门一打开时就打开车道灯。这样能在你需要的地方提供照明，又不会让灯整晚都亮着。

- **触发器**：大门已打开
   - **目标**：车道大门
- **动作**：打开灯

{% details "天黑后大门打开时打开车道灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on driveway lights when the gate opens after dark"
  triggers:
    - trigger: gate.opened
      target:
        entity_id: cover.driveway_gate
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.driveway
{% endexample %}

{% enddetails %}

### 自动化：你不在家时大门打开则通知你

如果所有人都离开家后大门打开，此自动化会立即发送通知。它可以帮助你发现意外的访客，或有人忘记锁好的大门。

- **触发器**：大门已打开
  - **目标**：车道大门
  - **至少持续**：00:00:10
- **动作**：发送通知消息
  - **目标**：移动应用

{% details "不在家时大门打开警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the gate opens while I am away"
  triggers:
    - trigger: gate.opened
      target:
        entity_id: cover.driveway_gate
      options:
        for: "00:00:10"
  conditions:
    - condition: state
      entity_id: person.frenck
      state: "not_home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_mobile_app
      data:
        title: "Gate opened"
        message: "The driveway gate opened while you were away."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
