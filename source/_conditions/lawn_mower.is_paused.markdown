---
title: "割草机已暂停"
condition: lawn_mower.is_paused
domain: lawn_mower
description: "测试一台或多台割草机是否已暂停。"
---

当一台或多台目标割草机处于暂停状态时，**割草机已暂停**条件通过。
当自动化应仅在割草机停在院子里时才继续执行时，可以使用此条件，例如发送提醒、在重新启动前等待，或暂缓另一项任务直到你决定下一步怎么做。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**割草机已暂停**。
5. 选择要检查的对象。在**按目标**下（参见[目标](#targets)），选择你的割草机所在的区域。你也可以选择楼层、设备、特定实体（entity）或标签。
6. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
7. 在**至少持续**下，设置割草机必须保持暂停多长时间条件才通过。保持为零则仅检查当前状态。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多台割草机时，控制结果的组合方式。选择**任意**表示只要有一台目标割草机暂停即通过，或选择**全部**表示只有所有目标割草机都暂停才通过。
For at least:
  description: 割草机必须保持暂停多长时间条件才通过。保持为零则仅检查当前状态。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `lawn_mower.is_paused`。一个基本示例如下：

{% example %}
condition: |
  condition: lawn_mower.is_paused
  target:
    entity_id: lawn_mower.backyard
{% endexample %}

当 `lawn_mower.backyard` 当前处于暂停状态时，此条件通过。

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
    割草机必须保持暂停多长时间条件才通过。接受时长值，例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="lawn mowers" %}
- 如果你希望条件仅在暂停较长时间后才通过，请使用**至少持续**。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：割草机仍处于暂停时发送提醒

如果你因短暂中断而暂停了割草机，此自动化可以提醒你稍后恢复或让割草机返回充电座。

- **触发器**：时间模式：每 30 分钟
- **条件**：割草机已暂停
  - **目标**：后院割草机
  - **至少持续**：00:10:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "割草机暂停提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Remind me that the mower is paused"
  triggers:
    - trigger: time_pattern
      minutes: "/30"
  conditions:
    - condition: lawn_mower.is_paused
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:10:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower is still paused."
{% endexample %}

{% enddetails %}

### 自动化：割草机暂停期间保持大门自动化关闭

如果割草机暂停在院子里，你可能希望阻止另一项户外自动化运行，直到路径再次畅通。

- **触发器**：时间模式：每 10 分钟
- **条件**：割草机已暂停
  - **目标**：后院割草机
  - **至少持续**：00:05:00
- **动作**：关闭自动化

{% details "暂停另一项户外自动化的 YAML 示例" %}

{% example %}
automation: |
  alias: "Hold the gate routine while the mower is paused"
  triggers:
    - trigger: time_pattern
      minutes: "/10"
  conditions:
    - condition: lawn_mower.is_paused
      target:
        entity_id: lawn_mower.backyard
      options:
        for: "00:05:00"
  actions:
    - action: automation.turn_off
      target:
        entity_id: automation.open_back_gate_for_delivery
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
