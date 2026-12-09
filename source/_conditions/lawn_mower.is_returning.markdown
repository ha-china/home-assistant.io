---
title: "割草机正在返回"
condition: lawn_mower.is_returning
domain: lawn_mower
description: "测试一台或多台割草机是否正在返回充电座。"
---

当一台或多台目标割草机正在返回充电座时，**割草机正在返回**条件通过。
当自动化应仅在返回途中继续运行时使用它，例如保持小径灯亮起，或等待开始另一项庭院任务。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **割草机正在返回**。
5. 选择要检查的对象。在 **按目标** 下（参见[目标](#targets)），选择割草机使用的区域。你也可以选择楼层、设备、特定实体或标签。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置割草机必须保持返回状态多长时间条件才通过。保持为零则仅检查当前状态。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多台割草机时，控制结果的组合方式。选择 **任意** 表示只要有一台目标割草机正在返回即通过，或选择 **全部** 表示只有所有目标割草机都在返回时才通过。
For at least:
  description: 割草机必须保持返回状态多长时间条件才通过。保持为零则仅检查当前状态。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `lawn_mower.is_returning`。一个基本示例如下：

{% example %}
condition: |
  condition: lawn_mower.is_returning
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 当前正在返回充电座时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多台割草机时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    割草机必须保持返回状态多长时间条件才通过。
    接受时长值，例如 `00:01:00` 表示一分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="lawn mowers" %}
- 如果你希望条件仅在割草机已返回一小段时间后才通过，请使用 **至少持续**。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：割草机返回时保持小径灯亮起

如果充电座位于庭院较暗的区域，此自动化会在打开小径灯之前检查割草机是否正在返回。

- **触发器**：时间模式：每 5 分钟
- **条件**：割草机正在返回
  - **目标**：后院割草机
  - **至少持续**：00:00:30
- **条件**：太阳已落山
- **动作**：打开灯

{% details "保持小径照明的 YAML 示例" %}

{% example %}
automation: |
  alias: "Keep the path lit while the mower returns"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: lawn_mower.is_returning
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:00:30"
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garden_path
{% endexample %}

{% enddetails %}

### 自动化：等割草机在返程途中再锁侧门

如果你在割草期间使用大门，请仅在割草机正在返回且庭院工作接近完成时才锁门。

- **触发器**：时间：20:30
- **条件**：割草机正在返回
  - **目标**：后院割草机
  - **至少持续**：00:01:00
- **动作**：上锁

{% details "锁定侧门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the side gate when the mower returns"
  triggers:
    - trigger: time
      at: "20:30:00"
  conditions:
    - condition: lawn_mower.is_returning
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:01:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.side_gate
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
