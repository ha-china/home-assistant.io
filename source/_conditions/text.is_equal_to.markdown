---
title: "文本等于"
condition: text.is_equal_to
domain: text
description: "测试一个或多个文本实体是否等于指定值。"
---

当文本（text）{% term entity %}持有特定值时，**文本等于**条件通过。它同时适用于[文本](/home-assistant/integrations/text/)实体和[文本辅助元素](/home-assistant/integrations/input_text/)。可用它根据存储的备注对自动化进行分支，仅在设备报告已知状态字符串时继续，或检查代码辅助元素是否与预期值匹配。

{% include conditions/ui_header.md %}

要在自动化中使用**文本等于**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**And if**部分，选择**添加条件**。
4. 选择要检查的内容。在**By target**下（参见[目标](#targets)），选择要检查的文本实体或文本辅助元素。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的条件中，选择**文本等于**。
6. 在**Value**下，输入实体必须匹配的文本。
7. 在**Condition passes if**下（参见[行为](#behavior-with-multiple-targets)），选择**Any**或**All**。
8. 在**For at least**下，设置实体必须已持有该值的时长。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Value:
  description: 条件通过时实体必须匹配的文本。比较是精确且区分大小写的。
  required: true
Condition passes if:
  description: 当目标为多个文本实体时，控制是**Any**（任一）目标实体必须匹配该值，还是**All**（全部）目标实体必须匹配。
  required: false
For at least:
  description: 条件通过时实体必须已持有该值的时长。默认为零（无最短时长要求）。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `text.is_equal_to`。一个基本示例如下：

{% example %}
condition: |
  condition: text.is_equal_to
  target:
    entity_id: input_text.house_mode
  options:
    value: "away"
{% endexample %}

当 `input_text.house_mode` 被设置为 `away` 时，此条件通过。

### YAML 中的选项

{% options_yaml %}
value:
  description: 条件通过时实体必须匹配的文本。比较是精确且区分大小写的。
  required: true
  type: string
behavior:
  description: 当目标为多个文本实体时，控制是 `any` 还是 `all` 目标实体必须匹配该值。
  required: false
  type: string
  default: any
for:
  description: 条件通过时实体必须已持有该值的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="text entity or text helper" example="text.welcome_message" %}

{% include conditions/behavior.md %}

## 了解更多

- 比较是精确且区分大小写的：`Away` 和 `away` 不相等。
{% include conditions/unavailable_targets.md entities="text entities" %}
- 若要在文本值发生变化时做出反应，而不是测试当前值，请使用[文本已更改](/home-assistant/triggers/text.changed/)触发器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在房屋模式设置为离开时运行告别例程

当你离开家时，此自动化会先检查**house mode**辅助元素是否设置为 `away`，然后才关闭灯光并锁门。

- **触发器**：状态已更改：人员离开家
- **条件**：文本等于
  - **目标**：House mode
  - **值**：`away`
- **动作**：关闭灯
  - **目标**：客厅灯
- **动作**：上锁
  - **目标**：前门

{% details "YAML example for an away-mode goodbye routine" %}

{% example %}
automation: |
  alias: "Goodbye routine when house mode is away"
  triggers:
    - trigger: state
      entity_id: person.me
      from: "home"
  conditions:
    - condition: text.is_equal_to
      target:
        entity_id: input_text.house_mode
      options:
        value: "away"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.living_room
    - action: lock.lock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
